// Usage: npm run admin:hash -- "your strong password"
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
const pw = process.argv[2];
if (!pw || pw.length < 10) {
  console.error("Give a password of at least 10 characters: npm run admin:hash -- \"your password\"");
  process.exit(1);
}
console.log("ADMIN_PASSWORD_HASH=" + Buffer.from(bcrypt.hashSync(pw, 12)).toString("base64"));
console.log("ADMIN_SESSION_SECRET=" + randomBytes(32).toString("hex"));
console.log("\nPaste both lines into .env.local (or your host's environment settings).");
