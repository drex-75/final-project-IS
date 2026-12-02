// Store de productos (Zustand): carga del catálogo y manejo de sesión vencida
import axios from "axios";
import toast from "react-hot-toast";
import { useProductStore } from "../store/useProductStore";
import { useAuthStore } from "../store/useAuthStore";
import { productos } from "./utils";

describe("useProductStore", () => {
    test("fetchProducts llena la lista de productos", async () => {
        axios.get.mockResolvedValue({ data: { data: productos } });

        await useProductStore.getState().fetchProducts();

        expect(useProductStore.getState().products).toEqual(productos);
        expect(useProductStore.getState().loading).toBe(false);
    });

    test("si el backend falla, guarda el error y deja la lista vacía", async () => {
        axios.get.mockRejectedValue({ response: { status: 500, data: { message: "Internal Server Error" } } });

        await useProductStore.getState().fetchProducts();

        expect(useProductStore.getState().products).toEqual([]);
        expect(useProductStore.getState().error).toBe("Internal Server Error");
    });

    test("deleteProduct quita el producto de la lista", async () => {
        useProductStore.setState({ products: productos });
        axios.delete.mockResolvedValue({ data: { success: true } });

        await useProductStore.getState().deleteProduct(1);

        expect(axios.delete).toHaveBeenCalledWith("/api/products/1", { withCredentials: true });
        expect(useProductStore.getState().products.map((p) => p.id)).toEqual([2]);
    });

    test("si una escritura responde 401 (sesión vencida), se cierra la sesión en el frontend", async () => {
        useAuthStore.setState({ user: { id: 1, email: "admin@test.com", role: "admin" } });
        useProductStore.setState({ products: productos });
        axios.delete.mockRejectedValue({ response: { status: 401, data: { message: "Authentication required" } } });

        await useProductStore.getState().deleteProduct(1);

        expect(useAuthStore.getState().user).toBeNull();
        expect(useProductStore.getState().products).toHaveLength(2);
        expect(toast.error).toHaveBeenCalledWith("Authentication required");
    });

    test("si una escritura responde 403 (viewer), muestra el error sin borrar nada", async () => {
        useProductStore.setState({ products: productos });
        axios.delete.mockRejectedValue({ response: { status: 403, data: { message: "Insufficient permissions" } } });

        await useProductStore.getState().deleteProduct(1);

        expect(useProductStore.getState().products).toHaveLength(2);
        expect(toast.error).toHaveBeenCalledWith("Insufficient permissions");
    });
});
