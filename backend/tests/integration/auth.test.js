// PRUEBAS DE INTEGRACIÓN: login, sesión y logout con peticiones HTTP reales (Supertest)
// contra la app completa, usando una base PostgreSQL en memoria.
import request from "supertest";
import { loadApp } from "../helpers/loadApp.js";
import { client, resetDb, PASSWORD, cookieVencida, cookieFalsa } from "../helpers/testDb.js";

let app;
beforeAll(async () => {
    app = await loadApp();
});
beforeEach(resetDb);
afterAll(() => client.close());

const login = (email, password) =>
    request(app).post("/api/auth/login").send({ email, password });

describe("POST /api/auth/login", () => {
    test("credenciales correctas: 200, datos del usuario y cookie segura", async () => {
        const res = await login("admin@test.com", PASSWORD);

        expect(res.status).toBe(200);
        expect(res.body.data).toEqual({ id: 1, email: "admin@test.com", role: "admin" });

        const cookie = res.headers["set-cookie"][0];
        expect(cookie).toMatch(/^token=/);
        expect(cookie).toMatch(/HttpOnly/);
        expect(cookie).toMatch(/SameSite=Strict/);
    });

    test("la respuesta nunca incluye el hash de la contraseña", async () => {
        const res = await login("admin@test.com", PASSWORD);
        expect(JSON.stringify(res.body)).not.toMatch(/password|\$2[ab]\$/i);
    });

    test("contraseña incorrecta y correo inexistente dan el MISMO 401 (anti-enumeración)", async () => {
        const malaPassword = await login("admin@test.com", "incorrecta");
        const noExiste = await login("nadie@test.com", "incorrecta");

        expect(malaPassword.status).toBe(401);
        expect(noExiste.status).toBe(401);
        expect(malaPassword.body).toEqual(noExiste.body);
        expect(malaPassword.body.message).toBe("Credenciales inválidas");
        expect(malaPassword.headers["set-cookie"]).toBeUndefined();
    });

    test("correo mal formado: 400", async () => {
        const res = await login("no-es-correo", PASSWORD);
        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
    });

    test("contraseña vacía: 400", async () => {
        const res = await login("admin@test.com", "");
        expect(res.status).toBe(400);
    });
});

describe("GET /api/auth/me", () => {
    test("sin cookie: 401", async () => {
        const res = await request(app).get("/api/auth/me");
        expect(res.status).toBe(401);
    });

    test("con token vencido: 401", async () => {
        const res = await request(app).get("/api/auth/me").set("Cookie", cookieVencida());
        expect(res.status).toBe(401);
    });

    test("con token falsificado: 401", async () => {
        const res = await request(app).get("/api/auth/me").set("Cookie", cookieFalsa());
        expect(res.status).toBe(401);
    });
});

describe("Sesión completa (como en el navegador)", () => {
    test("login -> /me -> crear producto -> logout -> /me da 401", async () => {
        const agente = request.agent(app); // guarda la cookie entre peticiones

        await agente.post("/api/auth/login").send({ email: "admin@test.com", password: PASSWORD }).expect(200);

        const me = await agente.get("/api/auth/me").expect(200);
        expect(me.body.data.role).toBe("admin");

        await agente
            .post("/api/products")
            .send({ name: "Café", price: 10, image: "https://ejemplo.com/cafe.png" })
            .expect(201);

        await agente.post("/api/auth/logout").expect(200);
        await agente.get("/api/auth/me").expect(401);
    });

    test("un viewer puede iniciar sesión y consultar /me con su rol", async () => {
        const agente = request.agent(app);
        await agente.post("/api/auth/login").send({ email: "viewer@test.com", password: PASSWORD }).expect(200);

        const me = await agente.get("/api/auth/me").expect(200);
        expect(me.body.data).toEqual({ id: 2, email: "viewer@test.com", role: "viewer" });
    });
});
