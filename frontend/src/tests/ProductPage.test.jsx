// Página de un producto: Save Changes y Delete Product solo para admin
import { screen } from "@testing-library/react";
import axios from "axios";
import ProductPage from "../pages/ProductPage";
import { iniciarSesionComo, productos, renderConRouter } from "./utils";

const abrirProducto = () =>
    renderConRouter(<ProductPage />, { ruta: "/product/1", patron: "/product/:id" });

describe("ProductPage", () => {
    beforeEach(() => {
        axios.get.mockResolvedValue({ data: { data: productos[0] } });
    });

    test("pide el producto de la URL al backend", async () => {
        abrirProducto();
        expect(await screen.findByDisplayValue("Audífonos")).toBeInTheDocument();
        expect(axios.get).toHaveBeenCalledWith("/api/products/1", { withCredentials: true });
    });

    test.each([
        ["visitante", null],
        ["viewer", "viewer"],
    ])("como %s NO aparecen Save Changes ni Delete Product", async (_nombre, rol) => {
        iniciarSesionComo(rol);
        abrirProducto();
        await screen.findByDisplayValue("Audífonos");

        expect(screen.queryByRole("button", { name: /save changes/i })).not.toBeInTheDocument();
        expect(screen.queryByRole("button", { name: /delete product/i })).not.toBeInTheDocument();
        expect(screen.getByText(/inicia sesión como administrador/i)).toBeInTheDocument();
    });

    test("como admin aparecen Save Changes y Delete Product", async () => {
        iniciarSesionComo("admin");
        abrirProducto();

        expect(await screen.findByRole("button", { name: /save changes/i })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /delete product/i })).toBeInTheDocument();
    });
});
