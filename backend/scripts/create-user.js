import "dotenv/config";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "../config/db.js";
import { users } from "../db/schema.js";

const [, , email, password, role = "viewer"] = process.argv;

if (!email || !password) {
    console.error("Uso: node backend/scripts/create-user.js <email> <password> [viewer|admin]");
    process.exit(1);
}

if (!z.email().safeParse(email).success) {
    console.error("El correo no tiene un formato válido");
    process.exit(1);
}

if (password.length < 8) {
    console.error("La contraseña debe tener al menos 8 caracteres");
    process.exit(1);
}

if (!["viewer", "admin"].includes(role)) {
    console.error("El rol debe ser 'viewer' o 'admin'");
    process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 10);

const [created] = await db
    .insert(users)
    .values({ email, passwordHash, role })
    .onConflictDoNothing({ target: users.email })
    .returning({ id: users.id, email: users.email, role: users.role });

if (!created) {
    console.log(`Ya existe un usuario con el correo ${email}. No se modificó nada.`);
} else {
    console.log("Usuario creado:", created);
}

process.exit(0);