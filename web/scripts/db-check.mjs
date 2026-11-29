// Direct check of the Neon database (no secrets printed). Run: node --env-file=.env.local scripts/db-check.mjs [email]
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) { console.error("DATABASE_URL not set"); process.exit(1); }
const sql = neon(process.env.DATABASE_URL);
const tables = await sql.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name");
console.log("host:", new URL(process.env.DATABASE_URL).host.replace(/^[^.]+/, "***"));
console.log("tables:", tables.map((t) => t.table_name).join(", "));
const email = process.argv[2];
if (email) {
  const u = await sql.query("SELECT id FROM users WHERE email = $1", [email]);
  const id = u[0]?.id ?? null;
  const count = async (t) => (id ? Number((await sql.query(`SELECT COUNT(*) AS n FROM ${t} WHERE user_id = $1`, [id]))[0].n) : 0);
  console.log(`user ${email}:`, id ? "present" : "absent", "| profiles:", await count("birth_profiles"), "| sessions:", await count("sessions"));
}
