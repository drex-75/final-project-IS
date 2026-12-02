// Utilidades compartidas por las pruebas del frontend
import { render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export const productos = [
    { id: 1, name: "Audífonos", price: "899.00", image: "https://ejemplo.com/a.png" },
    { id: 2, name: "Teclado", price: "105.00", image: "https://ejemplo.com/t.png" },
];

// Simula la sesión: null = visitante, "admin" o "viewer"
export const iniciarSesionComo = (rol) =>
    useAuthStore.setState({ user: rol ? { id: 1, email: `${rol}@test.com`, role: rol } : null });

// Renderiza un componente con React Router.
// - ruta: la URL inicial (por ejemplo "/product/1")
// - patron: la ruta donde vive el componente (por ejemplo "/product/:id")
// Si el componente redirige al inicio, se muestra el texto "Página de inicio".
export const renderConRouter = (ui, { ruta = "/", patron = "/" } = {}) =>
    render(
        <MemoryRouter initialEntries={[ruta]}>
            <Routes>
                <Route path={patron} element={ui} />
                {patron !== "/" && <Route path="/" element={<h1>Página de inicio</h1>} />}
            </Routes>
        </MemoryRouter>
    );
