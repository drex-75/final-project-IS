// Página de inicio de sesión: validaciones del formulario y respuesta del login
import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axios from "axios";
import LoginPage from "../pages/LoginPage";
import { renderConRouter } from "./utils";

const abrirLogin = () => renderConRouter(<LoginPage />, { ruta: "/login", patron: "/login" });

const llenar = async (email, password) => {
    const user = userEvent.setup();
    if (email) await user.type(screen.getByLabelText(/correo electrónico/i), email);
    if (password) await user.type(screen.getByLabelText(/contraseña/i), password);
    await user.click(screen.getByRole("button", { name: /entrar/i }));
};

describe("LoginPage", () => {
    test("muestra los campos de correo, contraseña y el botón Entrar", () => {
        abrirLogin();
        expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/contraseña/i)).toHaveAttribute("type", "password");
        expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
    });

    test("credenciales correctas: llama al login y redirige al catálogo", async () => {
        axios.post.mockResolvedValue({ data: { data: { id: 1, email: "admin@test.com", role: "admin" } } });
        abrirLogin();

        await llenar("admin@test.com", "Password123");

        expect(axios.post).toHaveBeenCalledWith(
            "/api/auth/login",
            { email: "admin@test.com", password: "Password123" },
            { withCredentials: true }
        );
        expect(await screen.findByText("Página de inicio")).toBeInTheDocument();
    });

    test("credenciales incorrectas: se queda en el login", async () => {
        axios.post.mockRejectedValue({ response: { status: 401, data: { message: "Credenciales inválidas" } } });
        abrirLogin();

        await llenar("admin@test.com", "mala");

        expect(axios.post).toHaveBeenCalled();
        expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
        expect(screen.queryByText("Página de inicio")).not.toBeInTheDocument();
    });

    // En estas dos se envía el formulario directamente para saltar la validación
    // nativa del navegador (required / type="email") y probar la del componente
    test("contraseña vacía: muestra un error y no llama al backend", async () => {
        abrirLogin();
        await userEvent.type(screen.getByLabelText(/correo electrónico/i), "admin@test.com");
        fireEvent.submit(screen.getByRole("button", { name: /entrar/i }).closest("form"));

        expect(await screen.findByText("La contraseña es obligatoria")).toBeInTheDocument();
        expect(axios.post).not.toHaveBeenCalled();
    });

    test("correo con formato inválido: muestra un error y no llama al backend", async () => {
        abrirLogin();
        await userEvent.type(screen.getByLabelText(/correo electrónico/i), "admin@");
        await userEvent.type(screen.getByLabelText(/contraseña/i), "Password123");
        fireEvent.submit(screen.getByRole("button", { name: /entrar/i }).closest("form"));

        expect(await screen.findByText("Ingresa un correo válido")).toBeInTheDocument();
        expect(axios.post).not.toHaveBeenCalled();
    });
});
