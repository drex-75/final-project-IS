import "dotenv/config"; // siempre primero: carga .env antes de leer process.env
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { aj } from "./lib/arcjet.js";

export const app = express();

// 1. Parseo del cuerpo JSON
app.use(express.json());

// 2. Lectura de cookies (req.cookies). Debe ir antes de las rutas
app.use(cookieParser());

// 3. CORS con credenciales: el navegador necesita esto para enviar la cookie
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,
    })
);

// 4. Cabeceras de seguridad
app.use(helmet());

// 5. Logs y Arcjet: se desactivan en pruebas para no gastar cuota ni generar ruido
if (process.env.NODE_ENV !== "test") {
    app.use(morgan("dev"));

    app.use(async (req, res, next) => {
        try {
            const decision = await aj.protect(req, { requested: 1 });

            if (decision.isDenied()) {
                if (decision.reason.isRateLimit()) {
                    res.status(429).json({ error: "Too Many Requests" });
                } else if (decision.reason.isBot()) {
                    res.status(403).json({ error: "Bot access denied" });
                } else {
                    res.status(403).json({ error: "Forbidden" });
                }
                return;
            }

            if (decision.results.some((r) => r.reason.isBot() && r.reason.isSpoofed())) {
                res.status(403).json({ error: "Spoofed bot detected" });
                return;
            }

            next();
        } catch (error) {
            console.log("Arcjet error", error);
            next(error);
        }
    });
}

// 6. Rutas
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API is running",
        products: "/api/products",
        auth: "/api/auth",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);