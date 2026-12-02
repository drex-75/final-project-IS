// Store de sesión (Zustand): login, logout y verificación con /me
import axios from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/useAuthStore";

const admin = { id: 1, email: "admin@test.com", role: "admin" };

describe("useAuthStore", () => {
    test("login correcto: guarda el usuario y avisa con un toast", async () => {
        axios.post.mockResolvedValue({ data: { success: true, data: admin } });

        const ok = await useAuthStore.getState().login({ email: admin.email, password: "x" });

        expect(ok).toBe(true);
        expect(useAuthStore.getState().user).toEqual(admin);
        expect(toast.success).toHaveBeenCalled();
    });

    test("login envía la cookie (withCredentials) a /api/auth/login", async () => {
        axios.post.mockResolvedValue({ data: { data: admin } });
        await useAuthStore.getState().login({ email: admin.email, password: "x" });

        expect(axios.post).toHaveBeenCalledWith(
            "/api/auth/login",
            { email: admin.email, password: "x" },
            { withCredentials: true }
        );
    });

    test("login incorrecto: no guarda usuario y muestra el mensaje del backend", async () => {
        axios.post.mockRejectedValue({
            response: { status: 401, data: { message: "Credenciales inválidas" } },
        });

        const ok = await useAuthStore.getState().login({ email: admin.email, password: "mala" });

        expect(ok).toBe(false);
        expect(useAuthStore.getState().user).toBeNull();
        expect(useAuthStore.getState().error).toBe("Credenciales inválidas");
        expect(toast.error).toHaveBeenCalledWith("Credenciales inválidas");
    });

    test("loading vuelve a false al terminar el login", async () => {
        axios.post.mockRejectedValue({});
        await useAuthStore.getState().login({ email: admin.email, password: "x" });
        expect(useAuthStore.getState().loading).toBe(false);
    });

    test("checkAuth con cookie válida recupera la sesión", async () => {
        axios.get.mockResolvedValue({ data: { data: admin } });
        await useAuthStore.getState().checkAuth();

        expect(axios.get).toHaveBeenCalledWith("/api/auth/me", { withCredentials: true });
        expect(useAuthStore.getState().user).toEqual(admin);
        expect(useAuthStore.getState().isCheckingAuth).toBe(false);
    });

    test("checkAuth sin sesión (401) deja el usuario en null", async () => {
        useAuthStore.setState({ user: admin });
        axios.get.mockRejectedValue({ response: { status: 401 } });

        await useAuthStore.getState().checkAuth();

        expect(useAuthStore.getState().user).toBeNull();
    });

    test("logout borra el usuario", async () => {
        useAuthStore.setState({ user: admin });
        axios.post.mockResolvedValue({ data: { success: true } });

        await useAuthStore.getState().logout();

        expect(axios.post).toHaveBeenCalledWith("/api/auth/logout", {}, { withCredentials: true });
        expect(useAuthStore.getState().user).toBeNull();
    });
});
