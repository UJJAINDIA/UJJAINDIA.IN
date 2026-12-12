// One-time setup: creates .env with your admin login. Usage: npm run setup
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { createInterface } from "node:readline";
import bcrypt from "bcryptjs";

const tty = Boolean(process.stdin.isTTY);
const rl = createInterface({ input: process.stdin, output: tty ? process.stdout : undefined, terminal: tty });
const queue = [], waiters = [];
rl.on("line", (l) => (waiters.length ? waiters.shift()(l.trim()) : queue.push(l.trim())));
rl.on("close", () => { while (waiters.length) waiters.shift()(""); });
const nextLine = () => new Promise((r) => (queue.length ? r(queue.shift()) : waiters.push(r)));
const ask = (q) => { process.stdout.write(q); return nextLine().then((a) => { if (!tty) process.stdout.write("\n"); return a; }); };

/** Reads a password without showing it on screen (falls back to a plain line when input is piped). */
function askHidden(q) {
  if (!tty) return ask(q);
  return new Promise((resolve) => {
    process.stdout.write(q);
    rl.pause();
    const stdin = process.stdin;
    let pw = "";
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding("utf8");
    const onData = (chunk) => {
      for (const ch of chunk) {
        if (ch === "\r" || ch === "\n") { stdin.setRawMode(false); stdin.removeListener("data", onData); process.stdout.write("\n"); rl.resume(); return resolve(pw); }
        if (ch === "\u0003") process.exit(1);
        if (ch === "\u007f" || ch === "\b") pw = pw.slice(0, -1); else pw += ch;
      }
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
  if (pw.length < 10) {
    if (!tty && !queue.length) { console.error("A password of at least 10 characters is required."); process.exit(1); }
    console.log("  Too short, try again.");
  }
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
