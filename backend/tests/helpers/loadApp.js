// Sustituye backend/config/db.js por la base en memoria y después carga la app.
// Se usa import dinámico porque el reemplazo debe registrarse ANTES de importar app.js.
import { jest } from "@jest/globals";
import * as testDb from "./testDb.js";

export async function loadApp() {
    jest.unstable_mockModule("../../config/db.js", () => ({
        db: testDb.db,
        sql: () => {
            throw new Error("Las pruebas no deben usar la conexión real a Neon");
        },
    }));
    await testDb.migrate();
    const { app } = await import("../../app.js");
    return app;
}
