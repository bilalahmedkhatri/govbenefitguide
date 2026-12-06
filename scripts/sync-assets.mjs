import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

process.loadEnvFile(".env.local");

const { B2_KEY_ID, B2_APP_KEY, B2_BUCKET } = process.env;
if (!B2_KEY_ID || !B2_APP_KEY || !B2_BUCKET) {
  throw new Error("B2_KEY_ID / B2_APP_KEY / B2_BUCKET missing in .env.local");
}

// Bucket layout mirrors /public, because NEXT_PUBLIC_ASSET_BASE_URL swaps the prefix.
const ROOTS = ["public/flags", "public/programs"];

const CONTENT_TYPES = {
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

const auth = await (async () => {
  const res = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
    headers: {
      authorization: `Basic ${Buffer.from(`${B2_KEY_ID}:${B2_APP_KEY}`).toString("base64")}`,
    },
  });
  if (!res.ok) throw new Error(`authorize failed: ${res.status} ${await res.text()}`);
  return res.json();
})();

const apiUrl = auth.apiInfo.storageApi.apiUrl;
const bucketId = auth.apiInfo.storageApi.bucketId;

async function call(method, endpoint, body) {
  const res = await fetch(`${apiUrl}/b2api/v3/${endpoint}`, {
    method,
    headers: { authorization: auth.authorizationToken, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${endpoint}: ${res.status} ${JSON.stringify(json)}`);
  return json;
}

// Everything already in the bucket, so repeat runs only upload what is new.
const remote = new Map();
let startFileName;
for (;;) {
  const page = await call(
    "GET",
    `b2_list_file_names?bucketId=${bucketId}&maxFileCount=1000${startFileName ? `&startFileName=${encodeURIComponent(startFileName)}` : ""}`,
  );
  for (const file of page.files ?? []) remote.set(file.fileName, file.contentLength);
  if (!page.nextFileName) break;
  startFileName = page.nextFileName;
}

const local = [];
for (const root of ROOTS) {
  if (!fs.existsSync(root)) continue;
  for (const file of fs.readdirSync(root)) {
    const full = path.join(root, file);
    if (!fs.statSync(full).isFile() || file === ".gitkeep") continue;
    local.push({ key: path.basename(root) + "/" + file, full });
  }
}

const uploadUrl = await call("POST", "b2_get_upload_url", { bucketId });
let uploaded = 0;
for (const { key, full } of local) {
  const body = fs.readFileSync(full);
  if (remote.get(key) === body.length) continue;
  const res = await fetch(uploadUrl.uploadUrl, {
    method: "POST",
    headers: {
      authorization: uploadUrl.authorizationToken,
      "x-bz-file-name": key.split("/").map(encodeURIComponent).join("/"),
      "x-bz-content-sha1": crypto.createHash("sha1").update(body).digest("hex"),
      "content-type": CONTENT_TYPES[path.extname(full).toLowerCase()] ?? "b2/x-auto",
    },
    body,
  });
  if (!res.ok) throw new Error(`upload ${key}: ${res.status} ${await res.text()}`);
  uploaded += 1;
  console.log(`uploaded ${key} (${Math.round(body.length / 1024)}KB)`);
}

console.log(`done: ${uploaded} uploaded, ${local.length - uploaded} already current`);
