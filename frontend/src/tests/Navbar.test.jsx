// Barra de navegación: cambia según haya sesión o no
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useAuthStore } from "../store/useAuthStore";
import { iniciarSesionComo, renderConRouter } from "./utils";

describe("Navbar", () => {
    test("sin sesión muestra el enlace Iniciar sesión", () => {
        renderConRouter(<Navbar />);
        expect(screen.getByRole("link", { name: /iniciar sesión/i })).toHaveAttribute("href", "/login");
        expect(screen.queryByRole("button", { name: /salir/i })).not.toBeInTheDocument();
    });

    test("con sesión muestra el correo, el rol y el botón Salir", () => {
        iniciarSesionComo("admin");
        renderConRouter(<Navbar />);

        expect(screen.getByText("admin@test.com")).toBeInTheDocument();
        expect(screen.getByText("admin")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /salir/i })).toBeInTheDocument();
        expect(screen.queryByRole("link", { name: /iniciar sesión/i })).not.toBeInTheDocument();
    });

    test("Salir cierra la sesión y vuelve a mostrar Iniciar sesión", async () => {
        iniciarSesionComo("viewer");
        axios.post.mockResolvedValue({ data: { success: true } });
        renderConRouter(<Navbar />);

        await userEvent.click(screen.getByRole("button", { name: /salir/i }));

        expect(axios.post).toHaveBeenCalledWith("/api/auth/logout", {}, { withCredentials: true });
        expect(useAuthStore.getState().user).toBeNull();
        expect(await screen.findByRole("link", { name: /iniciar sesión/i })).toBeInTheDocument();
    });
});
