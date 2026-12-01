import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

const BASE_URL = "";

const getErrorMessage = (error, fallback) => error.response?.data?.message || fallback;

const handleAuthError = (error) => {
    if (error.response?.status === 401) useAuthStore.getState().clearUser();
};

export const useProductStore = create((set, get) => ({
    products: [],
    loading: false,
    error: null,
    currentProduct: null,

    formData: {
        name: "",
        price: "",
        image: "",
    },

    setFormData: (formData) => set({ formData }),
    resetForm: () => set({ formData: { name: "", price: "", image: "" } }),

    addProduct: async (e) => {
        e.preventDefault();
        set({ loading: true });

        try {
            const { formData } = get();
            await axios.post(`${BASE_URL}/api/products`, formData, { withCredentials: true });
            await get().fetchProducts();
            get().resetForm();
            toast.success("Producto agregado correctamente");
            document.getElementById("add_product_modal").close();
        } catch (error) {
            handleAuthError(error);
            toast.error(getErrorMessage(error, "No se pudo agregar el producto"));
        } finally {
            set({ loading: false });
        }
    },

    fetchProducts: async () => {
        set({ loading: true });
        try {
            const response = await axios.get(`${BASE_URL}/api/products`, { withCredentials: true });
            set({ products: response.data.data, error: null });
        } catch (error) {
            handleAuthError(error);
            set({ error: getErrorMessage(error, "No se pudo cargar el catálogo"), products: [] });
        } finally {
            set({ loading: false });
        }
    },

    fetchProduct: async (id) => {
        set({ loading: true });
        try {
            const response = await axios.get(`${BASE_URL}/api/products/${id}`, { withCredentials: true });
            set({
                currentProduct: response.data.data,
                formData: response.data.data,
                error: null,
            });
        } catch (error) {
            handleAuthError(error);
            set({ error: getErrorMessage(error, "No se pudo cargar el producto"), currentProduct: null });
        } finally {
            set({ loading: false });
        }
    },

    updateProduct: async (id) => {
        set({ loading: true });
        try {
            const { formData } = get();
            const response = await axios.put(`${BASE_URL}/api/products/${id}`, formData, { withCredentials: true });
            set({ currentProduct: response.data.data });
            toast.success("Producto actualizado correctamente");
        } catch (error) {
            handleAuthError(error);
            toast.error(getErrorMessage(error, "No se pudo actualizar el producto"));
        } finally {
            set({ loading: false });
        }
    },

    deleteProduct: async (id) => {
        set({ loading: true });
        try {
            await axios.delete(`${BASE_URL}/api/products/${id}`, { withCredentials: true });
            set((prev) => ({ products: prev.products.filter((product) => product.id !== id) }));
            toast.success("Producto eliminado correctamente");
        } catch (error) {
            handleAuthError(error);
            toast.error(getErrorMessage(error, "No se pudo eliminar el producto"));
        } finally {
            set({ loading: false });
        }
    },
}));
