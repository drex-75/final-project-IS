import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { aj } from "./lib/arcjet.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_DIST = path.join(__dirname, "..", "frontend", "dist");

export const app = express();

// Render coloca la app detrás de un proxy. Esto permite que Arcjet vea la IP real del cliente
app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,
    })
);
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {
                "img-src": ["'self'", "data:", "https:"],
            },
        },
    }));

if (process.env.NODE_ENV !== "test") {
    app.use(morgan("dev"));
}

// Archivos del frontend compilado. Va ANTES de Arcjet para que cada imagen o script
// no consuma el límite de peticiones
if (process.env.NODE_ENV === "production") {
    app.use(express.static(FRONTEND_DIST));
}

if (process.env.NODE_ENV !== "test") {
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

app.get("/api", (req, res) => {
    res.status(200).json({
        message: "API is running",
        products: "/api/products",
        auth: "/api/auth",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// Cualquier ruta que no sea de la API devuelve index.html, para que React Router
// funcione al recargar páginas como /product/3
if (process.env.NODE_ENV === "production") {
    app.get("/{*splat}", (req, res) => {
        if (req.path.startsWith("/api")) {
            return res.status(404).json({ success: false, message: "Not found" });
        }
        res.sendFile(path.join(FRONTEND_DIST, "index.html"));
    });
}