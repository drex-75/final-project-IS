import express from "express";
import {
    createProduct,
    deleteProduct,
    getProduct,
    getProducts,
    updateProduct,
} from "../controllers/productController.js";
import { authenticateToken } from "../middleware/authenticateToken.js";
import { authorizeRole } from "../middleware/authorizeRole.js";

const router = express.Router();

// Públicas
router.get("/", getProducts);
router.get("/:id", getProduct);

// Solo administradores
router.post("/", authenticateToken, authorizeRole("admin"), createProduct);
router.put("/:id", authenticateToken, authorizeRole("admin"), updateProduct);
router.delete("/:id", authenticateToken, authorizeRole("admin"), deleteProduct);

export default router;