import { z } from "zod";

export const loginDtoSchema = z.object({
    email: z.email("Correo inválido"),
    password: z.string().min(1, "La contraseña es obligatoria"),
});

export const validateLoginDto = (payload) => loginDtoSchema.safeParse(payload);