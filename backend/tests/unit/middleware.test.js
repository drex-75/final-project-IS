// PRUEBAS UNITARIAS: middlewares de identidad y rol, con req/res simulados
import { jest } from "@jest/globals";
import jwt from "jsonwebtoken";
import { authenticateToken } from "../../middleware/authenticateToken.js";
import { authorizeRole } from "../../middleware/authorizeRole.js";

// Respuesta falsa de Express que recuerda el estado y el JSON enviados
const crearRes = () => {
    const res = {};
    res.status = jest.fn(() => res);
    res.json = jest.fn(() => res);
    return res;
};

const SECRETO = process.env.JWT_SECRET;

describe("authenticateToken", () => {
    test("sin cookie: 401 y no continúa", () => {
        const res = crearRes();
        const next = jest.fn();
        authenticateToken({ cookies: {} }, res, next);

        expect(res.status).toHaveBeenCalledWith(401);
        expect(next).not.toHaveBeenCalled();
    });

    test("token válido: guarda id y rol en req.user y continúa", () => {
        const token = jwt.sign({ sub: 7, role: "admin" }, SECRETO);
        const req = { cookies: { token } };
        const next = jest.fn();
        authenticateToken(req, crearRes(), next);

        expect(req.user).toEqual({ id: 7, role: "admin" });
        expect(next).toHaveBeenCalled();
    });

    test("token vencido: 401", () => {
        const token = jwt.sign({ sub: 7, role: "admin" }, SECRETO, { expiresIn: -10 });
        const res = crearRes();
        authenticateToken({ cookies: { token } }, res, jest.fn());
        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("token firmado con otro secreto (falsificado): 401", () => {
        const token = jwt.sign({ sub: 7, role: "admin" }, "secreto-falso");
        const res = crearRes();
        authenticateToken({ cookies: { token } }, res, jest.fn());
        expect(res.status).toHaveBeenCalledWith(401);
    });

    test("token sin firma (alg: none): 401", () => {
        const token = jwt.sign({ sub: 7, role: "admin" }, null, { algorithm: "none" });
        const res = crearRes();
        authenticateToken({ cookies: { token } }, res, jest.fn());
        expect(res.status).toHaveBeenCalledWith(401);
    });
});

describe("authorizeRole", () => {
    test("rol permitido: continúa", () => {
        const next = jest.fn();
        authorizeRole("admin")({ user: { role: "admin" } }, crearRes(), next);
        expect(next).toHaveBeenCalled();
    });

    test("rol viewer: 403 Insufficient permissions", () => {
        const res = crearRes();
        const next = jest.fn();
        authorizeRole("admin")({ user: { role: "viewer" } }, res, next);

        expect(res.status).toHaveBeenCalledWith(403);
        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({ message: "Insufficient permissions" })
        );
        expect(next).not.toHaveBeenCalled();
    });

    test("sin usuario: 403", () => {
        const res = crearRes();
        authorizeRole("admin")({}, res, jest.fn());
        expect(res.status).toHaveBeenCalledWith(403);
    });
});
