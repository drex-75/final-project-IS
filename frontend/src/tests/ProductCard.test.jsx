// Tarjeta de producto: los botones de editar/eliminar dependen del rol
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { iniciarSesionComo, productos, renderConRouter } from "./utils";

const mostrarTarjeta = () => renderConRouter(<ProductCard product={productos[0]} />);

describe("ProductCard", () => {
    test("muestra nombre, imagen y precio con dos decimales", () => {
        mostrarTarjeta();
        expect(screen.getByText("Audífonos")).toBeInTheDocument();
        expect(screen.getByRole("img", { name: "Audífonos" })).toHaveAttribute("src", productos[0].image);
        expect(screen.getByText("$899.00")).toBeInTheDocument();
    });

    test.each([
        ["visitante", null],
        ["viewer", "viewer"],
    ])("como %s NO aparecen editar ni eliminar", (_nombre, rol) => {
        iniciarSesionComo(rol);
        mostrarTarjeta();

        expect(screen.queryByRole("link")).not.toBeInTheDocument();
        expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    test("como admin aparecen editar (enlace al producto) y eliminar", () => {
        iniciarSesionComo("admin");
        mostrarTarjeta();

        expect(screen.getByRole("link")).toHaveAttribute("href", "/product/1");
        expect(screen.getByRole("button")).toBeInTheDocument();
    });

    test("como admin, el botón eliminar llama a DELETE /api/products/1", async () => {
        iniciarSesionComo("admin");
        axios.delete.mockResolvedValue({ data: { success: true } });
        mostrarTarjeta();

        await userEvent.click(screen.getByRole("button"));

        expect(axios.delete).toHaveBeenCalledWith("/api/products/1", { withCredentials: true });
    });
});
