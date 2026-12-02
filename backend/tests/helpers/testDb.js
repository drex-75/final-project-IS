// Base de datos PostgreSQL EN MEMORIA (PGlite) para las pruebas.
// Usa la misma migración de Drizzle que Neon, así que las tablas son idénticas,
// pero nunca toca la base real.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as schema from "../../db/schema.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS = path.join(__dirname, "..", "..", "db", "migrations");

export const client = new PGlite();
export const db = drizzle(client, { schema });

// Crea las tablas ejecutando los archivos .sql de backend/db/migrations
export async function migrate() {
    const files = readdirSync(MIGRATIONS).filter((f) => f.endsWith(".sql")).sort();
    for (const file of files) {
        const content = readFileSync(path.join(MIGRATIONS, file), "utf8");
        for (const statement of content.split("--> statement-breakpoint")) {
            if (statement.trim()) await client.exec(statement);
        }
    }
}

// Deja la base con datos conocidos antes de cada prueba
export const PASSWORD = "Password123";

export async function resetDb() {
    await client.exec("TRUNCATE products, users RESTART IDENTITY");
    const hash = await bcrypt.hash(PASSWORD, 10);
    await client.query(
        "INSERT INTO users (email, password_hash, role) VALUES ($1, $2, 'admin'), ($3, $2, 'viewer')",
        ["admin@test.com", hash, "viewer@test.com"]
    );
    await client.exec(`
        INSERT INTO products (name, image, price) VALUES
        ('Audífonos', 'https://ejemplo.com/audifonos.png', 899.00),
        ('Teclado',   'https://ejemplo.com/teclado.png',   105.00)
    `);
}

export async function countProducts() {
    const { rows } = await client.query("SELECT COUNT(*)::int AS total FROM products");
    return rows[0].total;
}

// Cookies listas para mandar en las peticiones (id 1 = admin, id 2 = viewer)
const firmar = (payload, opciones = { expiresIn: "1h" }) =>
    `token=${jwt.sign(payload, process.env.JWT_SECRET, opciones)}`;

export const cookieAdmin = () => firmar({ sub: 1, role: "admin" });
export const cookieViewer = () => firmar({ sub: 2, role: "viewer" });
export const cookieVencida = () => firmar({ sub: 1, role: "admin" }, { expiresIn: -10 });
export const cookieFalsa = () =>
    `token=${jwt.sign({ sub: 1, role: "admin" }, "otro-secreto", { expiresIn: "1h" })}`;
