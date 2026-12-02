// PRUEBAS UNITARIAS: validación de datos con Zod (sin servidor ni base de datos)
import { validateProductDto } from "../../dto/productDto.js";
import { validateLoginDto } from "../../dto/authDto.js";

describe("productDto", () => {
    const valido = { name: "Café", price: 10, image: "https://ejemplo.com/cafe.png" };

    test("acepta un producto válido", () => {
        expect(validateProductDto(valido).success).toBe(true);
    });

    test("convierte el precio de texto a número", () => {
        const r = validateProductDto({ ...valido, price: "25.5" });
        expect(r.data.price).toBe(25.5);
    });

    test("quita espacios al nombre", () => {
        const r = validateProductDto({ ...valido, name: "  Café  " });
        expect(r.data.name).toBe("Café");
    });

    test.each([
        ["nombre vacío", { name: "" }],
        ["precio negativo", { price: -5 }],
        ["precio en cero", { price: 0 }],
        ["imagen que no es URL", { image: "cafe.png" }],
    ])("rechaza %s", (_caso, cambio) => {
        expect(validateProductDto({ ...valido, ...cambio }).success).toBe(false);
    });

    test("rechaza si falta un campo", () => {
        expect(validateProductDto({ name: "Café", price: 10 }).success).toBe(false);
    });
});

describe("authDto (login)", () => {
    test("acepta correo y contraseña válidos", () => {
        expect(validateLoginDto({ email: "admin@test.com", password: "x" }).success).toBe(true);
    });

    test("rechaza un correo mal formado", () => {
        expect(validateLoginDto({ email: "admin", password: "x" }).success).toBe(false);
    });

    test("rechaza una contraseña vacía", () => {
        expect(validateLoginDto({ email: "admin@test.com", password: "" }).success).toBe(false);
    });

    test("rechaza un cuerpo vacío", () => {
        expect(validateLoginDto({}).success).toBe(false);
    });
});
