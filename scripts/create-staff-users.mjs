// One-off staff account provisioning. Run from the repo root:
//   node scripts/create-staff-users.mjs
// Requires SUPABASE_SERVICE_ROLE_KEY in .env.local. Server-only secret: never expose it.
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

try {
  process.loadEnvFile(".env.local");
} catch {
  // .env.local is optional when the variables are already exported.
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Add SUPABASE_SERVICE_ROLE_KEY to .env.local (Supabase dashboard -> Project Settings -> API -> service_role).",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

// profiles.role check constraint: user | researcher | editor | admin.
// The platform's highest role is "admin", so the Super Admin designation maps to it.
const USERS = [
  {
    email: "superadmin@staff.govbenefitguide.test",
    display_name: "Super Admin (Platform)",
    role: "admin",
    designation: "Super Admin",
  },
  {
    email: "editor1@staff.govbenefitguide.test",
    display_name: "Editor 1 - Benefits",
    role: "editor",
    designation: "Editor",
  },
  {
    email: "editor2@staff.govbenefitguide.test",
    display_name: "Editor 2 - Benefits",
    role: "editor",
    designation: "Editor",
  },
  {
    email: "editor3@staff.govbenefitguide.test",
    display_name: "Editor 3 - Benefits",
    role: "editor",
    designation: "Editor",
  },
];

async function findUserByEmail(email) {
  for (let page = 1; ; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const match = data.users.find((u) => u.email?.toLowerCase() === email);
    if (match) return match;
    if (data.users.length < 200) return null;
  }
}

const results = [];

for (const user of USERS) {
  const password = `Staff-${randomBytes(9).toString("base64url")}`;
  let authUser = null;
  let created = false;

  const { data, error } = await supabase.auth.admin.createUser({
    email: user.email,
    password,
    email_confirm: true,
    user_metadata: { display_name: user.display_name },
  });

  if (error) {
    if (!/already|exists/i.test(error.message)) {
      throw new Error(`${user.email}: ${error.message}`);
    }
    authUser = await findUserByEmail(user.email);
    if (!authUser) throw new Error(`${user.email}: reported as existing but not found`);
  } else {
    authUser = data.user;
    created = true;
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .upsert(
      { id: authUser.id, display_name: user.display_name, role: user.role },
      { onConflict: "id" },
    );
  if (profileError) throw new Error(`${user.email} profile: ${profileError.message}`);

  results.push({
    email: user.email,
    designation: user.designation,
    role: user.role,
    id: authUser.id,
    created: created ? "yes" : "existing",
    password: created ? password : "(unchanged)",
  });
}

const { data: profiles, error: verifyError } = await supabase
  .from("profiles")
  .select("id, display_name, role")
  .in(
    "id",
    results.map((r) => r.id),
  );
if (verifyError) throw verifyError;

console.table(results);
console.table(profiles);
