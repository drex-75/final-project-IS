import express from "express";

import {
    login,
    logout,
    me,
    register
} from "../controllers/authController.js";

import {
    authenticateToken
} from "../middleware/authenticateToken.js";

const router = express.Router();

// Rutas públicas
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Ruta protegida
router.get("/me", authenticateToken, me);

export default router;