import { eq, desc } from "drizzle-orm";
import { db } from "../config/db.js";
import { products } from "../db/schema.js";
import { validateProductDto } from "../dto/productDto.js";

const parseId = (value) => {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
};

export const getProducts = async (req, res) => {
    try {
        const data = await db
            .select()
            .from(products)
            .orderBy(desc(products.createdAt));

        res.status(200).json({ success: true, data });
    } catch (error) {
        console.log("Error getProducts", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const getProduct = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ success: false, message: "ID inválido" });
    }

    try {
        const [product] = await db
            .select()
            .from(products)
            .where(eq(products.id, id));

        if (!product) {
            return res.status(404).json({ success: false, message: "Producto no encontrado" });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        console.log("Error getProduct", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const createProduct = async (req, res) => {
    const parsed = validateProductDto(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: parsed.error.issues[0].message,
            errors: parsed.error.issues,
        });
    }

    try {
        const [newProduct] = await db
            .insert(products)
            .values({ ...parsed.data, price: String(parsed.data.price) })
            .returning();

        res.status(201).json({ success: true, data: newProduct });
    } catch (error) {
        console.log("Error createProduct", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const updateProduct = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ success: false, message: "ID inválido" });
    }

    const parsed = validateProductDto(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            success: false,
            message: parsed.error.issues[0].message,
            errors: parsed.error.issues,
        });
    }

    try {
        const [updated] = await db
            .update(products)
            .set({ ...parsed.data, price: String(parsed.data.price) })
            .where(eq(products.id, id))
            .returning();

        if (!updated) {
            return res.status(404).json({ success: false, message: "Producto no encontrado" });
        }

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        console.log("Error updateProduct", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const deleteProduct = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ success: false, message: "ID inválido" });
    }

    try {
        const [deleted] = await db
            .delete(products)
            .where(eq(products.id, id))
            .returning();

        if (!deleted) {
            return res.status(404).json({ success: false, message: "Producto no encontrado" });
        }

        res.status(200).json({ success: true, data: deleted });
    } catch (error) {
        console.log("Error deleteProduct", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};