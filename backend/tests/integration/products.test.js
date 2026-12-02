// PRUEBAS DE INTEGRACIÓN: catálogo de productos y matriz de permisos (INV01, sección 2)
import request from "supertest";
import { loadApp } from "../helpers/loadApp.js";
import { client, resetDb, countProducts, cookieAdmin, cookieViewer } from "../helpers/testDb.js";

let app;
beforeAll(async () => {
    app = await loadApp();
});
beforeEach(resetDb);
afterAll(() => client.close());

const nuevo = { name: "Café", price: 10, image: "https://ejemplo.com/cafe.png" };

describe("Lectura pública (sin sesión)", () => {
    test("GET /api/products devuelve el catálogo", async () => {
        const res = await request(app).get("/api/products");
        expect(res.status).toBe(200);
        expect(res.body.data).toHaveLength(2);
    });

    test("GET /api/products/:id devuelve un producto", async () => {
        const res = await request(app).get("/api/products/1");
        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe("Audífonos");
    });

    test("GET a un id inexistente: 404", async () => {
        const res = await request(app).get("/api/products/999");
        expect(res.status).toBe(404);
    });

    test("GET con un id que no es número: 400", async () => {
        const res = await request(app).get("/api/products/abc");
        expect(res.status).toBe(400);
    });
});

describe("Escritura como administrador", () => {
    test("POST crea un producto: 201 y queda guardado", async () => {
        const res = await request(app).post("/api/products").set("Cookie", cookieAdmin()).send(nuevo);

        expect(res.status).toBe(201);
        expect(res.body.data).toMatchObject({ id: 3, name: "Café" });
        expect(await countProducts()).toBe(3);
    });

    test("POST con datos inválidos: 400 y no guarda nada", async () => {
        const res = await request(app)
            .post("/api/products")
            .set("Cookie", cookieAdmin())
            .send({ name: "", price: -1, image: "no-url" });

        expect(res.status).toBe(400);
        expect(await countProducts()).toBe(2);
    });

    test("PUT actualiza un producto: 200", async () => {
        const res = await request(app)
            .put("/api/products/1")
            .set("Cookie", cookieAdmin())
            .send({ ...nuevo, name: "Audífonos Pro" });

        expect(res.status).toBe(200);
        expect(res.body.data.name).toBe("Audífonos Pro");
    });

    test("PUT a un id inexistente: 404", async () => {
        const res = await request(app).put("/api/products/999").set("Cookie", cookieAdmin()).send(nuevo);
        expect(res.status).toBe(404);
    });

    test("DELETE elimina un producto: 200", async () => {
        const res = await request(app).delete("/api/products/1").set("Cookie", cookieAdmin());

        expect(res.status).toBe(200);
        expect(await countProducts()).toBe(1);
    });

    test("DELETE a un id inexistente: 404", async () => {
        const res = await request(app).delete("/api/products/999").set("Cookie", cookieAdmin());
        expect(res.status).toBe(404);
    });
});

describe("Matriz de permisos", () => {
    const escrituras = [
        ["post", "/api/products"],
        ["put", "/api/products/1"],
        ["delete", "/api/products/1"],
    ];

    test.each(escrituras)("%s %s sin sesión: 401 y el catálogo no cambia", async (metodo, ruta) => {
        const res = await request(app)[metodo](ruta).send(nuevo);

        expect(res.status).toBe(401);
        expect(res.body.message).toBe("Authentication required");
        expect(await countProducts()).toBe(2);
    });

    test.each(escrituras)("%s %s con rol viewer: 403 y el catálogo no cambia", async (metodo, ruta) => {
        const res = await request(app)[metodo](ruta).set("Cookie", cookieViewer()).send(nuevo);

        expect(res.status).toBe(403);
        expect(res.body.message).toBe("Insufficient permissions");
        expect(await countProducts()).toBe(2);

        const original = await request(app).get("/api/products/1");
        expect(original.body.data.name).toBe("Audífonos");
    });
});
