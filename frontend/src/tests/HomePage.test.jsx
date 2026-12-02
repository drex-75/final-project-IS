// Página principal: catálogo público y botón "Add Product" solo para admin
import { screen } from "@testing-library/react";
import axios from "axios";
import HomePage from "../pages/HomePage";
import { iniciarSesionComo, productos, renderConRouter } from "./utils";

describe("HomePage", () => {
    beforeEach(() => {
        axios.get.mockResolvedValue({ data: { data: productos } });
    });

    test("carga y muestra el catálogo sin iniciar sesión", async () => {
        renderConRouter(<HomePage />);

        expect(await screen.findByText("Audífonos")).toBeInTheDocument();
        expect(screen.getByText("Teclado")).toBeInTheDocument();
        expect(axios.get).toHaveBeenCalledWith("/api/products", { withCredentials: true });
    });

    test("como visitante no aparece Add Product y se invita a iniciar sesión", async () => {
        renderConRouter(<HomePage />);
        await screen.findByText("Audífonos");

        expect(screen.queryByRole("button", { name: /add product/i })).not.toBeInTheDocument();
        expect(screen.getByText(/inicia sesión como administrador/i)).toBeInTheDocument();
    });

    test("como viewer no aparece Add Product", async () => {
        iniciarSesionComo("viewer");
        renderConRouter(<HomePage />);
        await screen.findByText("Audífonos");

        expect(screen.queryByRole("button", { name: /add product/i })).not.toBeInTheDocument();
    });

    test("como admin aparece Add Product", async () => {
        iniciarSesionComo("admin");
        renderConRouter(<HomePage />);

        expect(await screen.findByRole("button", { name: /add product/i })).toBeInTheDocument();
    });

    test("si no hay productos muestra el mensaje de catálogo vacío", async () => {
        axios.get.mockResolvedValue({ data: { data: [] } });
        renderConRouter(<HomePage />);

        expect(await screen.findByText("No products found")).toBeInTheDocument();
    });
});
