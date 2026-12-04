import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { users } from "../db/schema.js";
import {
    validateLoginDto,
    validateRegisterDto
} from "../dto/authDto.js";
// Hash real generado al arrancar. Sirve para que la respuesta tarde lo mismo
// si el correo no existe, y así no se puede adivinar qué correos están registrados
const DUMMY_HASH = bcrypt.hashSync("contraseña-ficticia", 10);

const baseCookieOptions = () => ({
    httpOnly: true,                                
    secure: process.env.NODE_ENV === "production", 
    sameSite: "strict",                            
    path: "/",
});

export const login = async (req, res) => {
    const parsed = validateLoginDto(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: parsed.error.issues[0].message,
        });
    }

    const { email, password } = parsed.data;

    try {
        const [user] = await db.select().from(users).where(eq(users.email, email));

        // Siempre se compara, exista o no el usuario
        const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);

        if (!user || !valid) {
            return res.status(401).json({
                success: false,
                message: "Credenciales inválidas",
            });
        }

        const token = jwt.sign(
            { sub: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            ...baseCookieOptions(),
            maxAge: 60 * 60 * 1000,
        });

        res.status(200).json({
            success: true,
            data: { id: user.id, email: user.email, role: user.role },
        });
    } catch (error) {
        console.log("Error en login", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const logout = (req, res) => {
    res.clearCookie("token", baseCookieOptions());
    res.status(200).json({ success: true });
};

export const me = async (req, res) => {
    try {
        const [user] = await db
            .select({ id: users.id, email: users.email, role: users.role })
            .from(users)
            .where(eq(users.id, req.user.id));

        if (!user) {
            return res.status(401).json({ success: false, message: "Authentication required" });
        }

        res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.log("Error en me", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
// Registro de nuevos usuarios
export const register = async (req, res) => {
    const parsed = validateRegisterDto(req.body);

    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: parsed.error.issues[0].message,
        });
    }

    const { email, password } = parsed.data;

    try {
        const passwordHash = await bcrypt.hash(password, 10);

        const [created] = await db
            .insert(users)
            .values({
                email,
                passwordHash,
                role: "viewer",
            })
            .onConflictDoNothing({
                target: users.email,
            })
            .returning({
                id: users.id,
                email: users.email,
                role: users.role,
            });

        if (!created) {
            return res.status(409).json({
                success: false,
                message: "El correo ya está registrado",
            });
        }

        return res.status(201).json({
            success: true,
            message: "Cuenta creada correctamente",
            data: created,
        });

    } catch (error) {
        console.log("Error en registro", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};