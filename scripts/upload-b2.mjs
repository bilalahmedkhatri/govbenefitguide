// Uploads a local image folder to Backblaze B2 (native API, no dependencies).
// Usage: node --env-file=.env.local scripts/upload-b2.mjs public/programs programs
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const CONTENT_TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

const [dir, prefix = ""] = process.argv.slice(2);
if (!dir) throw new Error("Usage: upload-b2.mjs <localDir> [prefix]");

const { B2_KEY_ID, B2_APP_KEY, B2_BUCKET } = process.env;
if (!B2_KEY_ID || !B2_APP_KEY || !B2_BUCKET) {
  throw new Error("B2_KEY_ID, B2_APP_KEY and B2_BUCKET must be set");
}

const auth = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
  headers: {
    Authorization: `Basic ${Buffer.from(`${B2_KEY_ID}:${B2_APP_KEY}`).toString("base64")}`,
  },
}).then((res) => res.json());
if (auth.status) throw new Error(`authorize failed: ${auth.code} ${auth.message}`);

const { apiUrl, downloadUrl } = auth.apiInfo.storageApi;
const authHeader = { Authorization: auth.authorizationToken };

let bucketId = auth.apiInfo.storageApi.bucketId;
if (!bucketId) {
  const list = await fetch(`${apiUrl}/b2api/v3/b2_list_buckets`, {
    method: "POST",
    headers: authHeader,
    body: JSON.stringify({ accountId: auth.accountId, bucketName: B2_BUCKET }),
  }).then((res) => res.json());
  bucketId = list.buckets?.find((bucket) => bucket.bucketName === B2_BUCKET)?.bucketId;
}
if (!bucketId) throw new Error(`bucket ${B2_BUCKET} not found`);

const files = (await readdir(dir)).filter((file) => CONTENT_TYPES[path.extname(file).toLowerCase()]);
let failed = 0;

// B2 drops connections and occasionally returns 5xx; bodies are Buffers, so a retry is safe.
async function send(url, options, attempts = 5) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const res = await fetch(url, options);
      if (res.status < 500 || attempt >= attempts) return res;
    } catch (error) {
      if (attempt >= attempts) throw error;
    }
    await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
  }
}

for (const file of files) {
  const body = await readFile(path.join(dir, file));
  const upload = await send(`${apiUrl}/b2api/v3/b2_get_upload_url`, {
    method: "POST",
    headers: authHeader,
    body: JSON.stringify({ bucketId }),
  }).then((res) => res.json());

  const name = [prefix, file].filter(Boolean).join("/");
  const res = await send(upload.uploadUrl, {
    method: "POST",
    headers: {
      Authorization: upload.authorizationToken,
      "Content-Type": CONTENT_TYPES[path.extname(file).toLowerCase()],
      "Content-Length": String(body.length),
      "X-Bz-File-Name": name.split("/").map(encodeURIComponent).join("/"),
      "X-Bz-Content-Sha1": createHash("sha1").update(body).digest("hex"),
    },
    body,
  });
  const result = await res.json();
  if (!res.ok) {
    failed += 1;
    console.error(`FAIL ${name}: ${result.code} ${result.message}`);
  } else {
    console.log(`ok ${name} (${body.length} bytes) ${downloadUrl}/file/${B2_BUCKET}/${name}`);
  }
}

console.log(`\n${files.length - failed}/${files.length} uploaded to ${B2_BUCKET}`);
if (failed) process.exitCode = 1;
