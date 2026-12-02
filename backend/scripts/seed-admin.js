import "dotenv/config";
import bcrypt from "bcryptjs";
import { db } from "../config/db.js";
import { users } from "../db/schema.js";

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Faltan ADMIN_EMAIL o ADMIN_PASSWORD en el .env");
    process.exit(1);
}

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

await db
    .insert(users)
    .values({ email: ADMIN_EMAIL, passwordHash, role: "admin" })
    .onConflictDoNothing({ target: users.email });

console.log(`Administrador listo: ${ADMIN_EMAIL}`);
process.exit(0);