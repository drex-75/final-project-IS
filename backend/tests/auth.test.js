import request from "supertest";
import jwt from "jsonwebtoken";
import { app } from "../app.js";

const productoValido = {
    name: "Café",
    price: 10,
    image: "https://ejemplo.com/cafe.png",
};

describe("Protección de escrituras de productos", () => {
    test("POST sin sesión responde 401", async () => {
        const res = await request(app)
            .post("/api/products")
            .send(productoValido);

        expect(res.status).toBe(401);
        expect(res.body.message).toBe("Authentication required");
    });

    test("DELETE con token alterado responde 401", async () => {
        const res = await request(app)
            .delete("/api/products/1")
            .set("Cookie", "token=esto.no.es.valido");

        expect(res.status).toBe(401);
    });

    test("DELETE con rol viewer responde 403", async () => {
        const token = jwt.sign(
            { sub: 999, role: "viewer" },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const res = await request(app)
            .delete("/api/products/1")
            .set("Cookie", `token=${token}`);

        expect(res.status).toBe(403);
        expect(res.body.message).toBe("Insufficient permissions");
    });
});