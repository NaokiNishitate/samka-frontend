import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "application/json" },
});

// Interceptores
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const fetchProducts = async () => {
    const { data } = await api.get("/products");
    return data;
};

export const fetchProductById = async (id: string) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
};

export const addToCart = async (productId: string, quantity: number) => {
    const { data } = await api.post("/cart/add", { productId, quantity });
    return data;
};

export const checkout = async () => {
    const { data } = await api.post("/cart/checkout");
    return data;
};
