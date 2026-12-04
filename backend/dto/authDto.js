import { z } from "zod";

export const loginDtoSchema = z.object({
    email: z.email("Correo inválido"),
    password: z.string().min(1, "La contraseña es obligatoria"),
});

export const validateLoginDto = (payload) =>
    loginDtoSchema.safeParse(payload);

// Validación del registro de usuarios
export const registerDtoSchema = z.object({
    email: z.string()
        .trim()
        .max(255, "El correo es demasiado largo")
        .pipe(z.email("Correo inválido")),

    password: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres")
        .max(72, "La contraseña no puede superar 72 caracteres")
        .refine(
            (password) => Buffer.byteLength(password, "utf8") <= 72,
            "La contraseña no puede superar 72 bytes"
        ),
}).strict();

export const validateRegisterDto = (payload) =>
    registerDtoSchema.safeParse(payload);