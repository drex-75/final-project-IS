// Se ejecuta antes de cada archivo de pruebas del frontend.
import "@testing-library/jest-dom/vitest"; // agrega toBeInTheDocument(), etc.
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";
import { useAuthStore } from "../store/useAuthStore";
import { useProductStore } from "../store/useProductStore";

// Axios simulado: ninguna prueba hace peticiones reales al backend
vi.mock("axios", () => ({
    default: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

// Notificaciones simuladas para poder comprobar qué mensaje se mostró
vi.mock("react-hot-toast", () => ({
    default: { success: vi.fn(), error: vi.fn() },
    Toaster: () => null,
}));

// Estado inicial de los stores, para reiniciarlo entre pruebas
const authInicial = useAuthStore.getState();
const productInicial = useProductStore.getState();

beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "log").mockImplementation(() => {}); // HomePage imprime los productos
    useAuthStore.setState(authInicial, true);
    useProductStore.setState(productInicial, true);
});

afterEach(() => cleanup());
