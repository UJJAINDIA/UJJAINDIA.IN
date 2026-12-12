// One-time setup: creates .env with your admin login. Usage: npm run setup
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline";
import bcrypt from "bcryptjs";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, (a) => r(a.trim())));

function askHidden(q) {
  return new Promise((resolve) => {
    process.stdout.write(q);
    const stdin = process.stdin;
    if (!stdin.isTTY) return rl.question("", (a) => resolve(a.trim()));
    let pw = "";
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding("utf8");
    const onData = (ch) => {
      if (ch === "\r" || ch === "\n") { stdin.setRawMode(false); stdin.removeListener("data", onData); process.stdout.write("\n"); resolve(pw); }
      else if (ch === "\u0003") process.exit(1);
      else if (ch === "\u007f" || ch === "\b") pw = pw.slice(0, -1);
      else pw += ch;
    };
    stdin.on("data", onData);
  });
}

const file = existsSync(".env") ? ".env" : ".env.example";
let env = readFileSync(file, "utf8");
const get = (k) => (env.match(new RegExp(`^${k}=(.*)$`, "m")) || [])[1] || "";
const set = (k, v) => { env = new RegExp(`^${k}=`, "m").test(env) ? env.replace(new RegExp(`^${k}=.*$`, "m"), `${k}=${v}`) : env + `\n${k}=${v}\n`; };

console.log("\nUJJAINDIA website setup\n");
const email = (await ask(`Admin email [${get("ADMIN_EMAIL")}]: `)) || get("ADMIN_EMAIL");
let pw = "";
while (pw.length < 10) {
  pw = await askHidden("Admin password (at least 10 characters): ");
  if (pw.length < 10) console.log("  Too short, try again.");
}
const dbpw = get("POSTGRES_PASSWORD");
if (!dbpw || dbpw === "change-this-db-password") {
  const generated = randomBytes(18).toString("base64url");
  set("POSTGRES_PASSWORD", generated);
  set("DATABASE_URL", get("DATABASE_URL").replace("change-this-db-password", generated));
}
set("ADMIN_EMAIL", email);
set("ADMIN_PASSWORD_HASH", Buffer.from(bcrypt.hashSync(pw, 12)).toString("base64"));
if (!get("ADMIN_SESSION_SECRET")) set("ADMIN_SESSION_SECRET", randomBytes(32).toString("hex"));
writeFileSync(".env", env);
rl.close();
console.log("\nSaved .env. Next: docker compose up -d   (or: npm run build && npm start)\nThen open http://localhost:3000/admin and sign in.\n");
