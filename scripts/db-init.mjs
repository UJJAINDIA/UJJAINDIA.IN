// Creates tables and starter categories. Usage: npm run db:init  (reads DATABASE_URL from .env)
import { readFileSync, existsSync } from "node:fs";
import postgres from "postgres";
if (existsSync(".env")) for (const line of readFileSync(".env", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
const url = process.env.DATABASE_URL;
if (!url) { console.error("DATABASE_URL is not set. Run npm run setup or edit .env first."); process.exit(1); }
const sql = postgres(url, { ssl: process.env.DATABASE_SSL === "false" ? false : "require", max: 1 });
await sql.unsafe(readFileSync("database/schema.sql", "utf8"));
await sql.unsafe(readFileSync("database/seed.sql", "utf8"));
const [c] = await sql`SELECT count(*)::int n FROM categories`;
console.log(`Database ready. ${c.n} categories.`);
await sql.end();
