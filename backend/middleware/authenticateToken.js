import jwt from "jsonwebtoken";

export const authenticateToken = (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({ success: false, message: "Authentication required" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"], // evita ataques con otros algoritmos
        });

        // Dejamos disponible el usuario para los siguientes middlewares y controladores
        req.user = { id: payload.sub, role: payload.role };
        next();
    } catch {
        // Token alterado, vencido o inválido
        return res.status(401).json({ success: false, message: "Authentication required" });
    }
};