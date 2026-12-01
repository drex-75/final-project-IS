import "dotenv/config";
import bcrypt from "bcryptjs";
import { sql } from "../config/db.js";

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Faltan ADMIN_EMAIL o ADMIN_PASSWORD en el .env");
    process.exit(1);
}

const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

await sql`
    INSERT INTO users (email, password_hash, role)
    VALUES (${ADMIN_EMAIL}, ${passwordHash}, 'admin')
    ON CONFLICT (email) DO NOTHING
`;

console.log(`Administrador listo: ${ADMIN_EMAIL}`);
process.exit(0);