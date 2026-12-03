import axios from "axios";
import { create } from "zustand";
import toast from "react-hot-toast";

const BASE_URL = "";

export const useAuthStore = create((set) => ({
    user: null,
    isCheckingAuth: false,
    loading: false,
    error: null,

    checkAuth: async () => {
        set({ isCheckingAuth: true });
        try {
            const response = await axios.get(`${BASE_URL}/api/auth/me`, { withCredentials: true });
            set({ user: response.data.data, error: null });
        } catch {
            set({ user: null });
        } finally {
            set({ isCheckingAuth: false });
        }
    },

    register: async ({ email, password }) => {
        set({ loading: true, error: null });

        try {
            await axios.post(
                `${BASE_URL}/api/auth/register`,
                { email, password },
                { withCredentials: true }
            );

            toast.success("Cuenta creada correctamente");
            return true;

        } catch (error) {
            const message =
                error.response?.data?.message ||
                "No se pudo crear la cuenta";

            set({ error: message });
            toast.error(message);

            return false;

        } finally {
            set({ loading: false });
        }
    },
    login: async ({ email, password }) => {
        set({ loading: true, error: null });
        try {
            const response = await axios.post(
                `${BASE_URL}/api/auth/login`,
                { email, password },
                { withCredentials: true }
            );
            set({ user: response.data.data });
            toast.success("Sesión iniciada correctamente");
            return true;
        } catch (error) {
            const message = error.response?.data?.message || "No se pudo iniciar sesión";
            set({ error: message });
            toast.error(message);
            return false;
        } finally {
            set({ loading: false });
        }
    },

    logout: async () => {
        set({ loading: true });
        try {
            await axios.post(`${BASE_URL}/api/auth/logout`, {}, { withCredentials: true });
            set({ user: null });
            toast.success("Sesión cerrada correctamente");
        } catch {
            toast.error("No se pudo cerrar la sesión");
        } finally {
            set({ loading: false });
        }
    },

    clearUser: () => set({ user: null }),
}));
