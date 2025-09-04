import { create } from "zustand";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";

interface CartState {
    isOpen: boolean;
    items: CartItem[];
    openCart: () => void;
    closeCart: () => void;
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
    isOpen: false,
    items: [],
    openCart: () => set({ isOpen: true }),
    closeCart: () => set({ isOpen: false }),
    addItem: (product, quantity = 1) => {
        const items = get().items;
        const existing = items.find((item) => item.product.id === product.id);

        if (existing) {
            set({
                items: items.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                ),
            });
        } else {
            set({ items: [...items, { product, quantity }] });
        }
    },
    removeItem: (id) => set({ items: get().items.filter((item) => item.product.id !== id) }),
    updateQuantity: (id, quantity) =>
        set({
            items: get().items.map((item) =>
                item.product.id === id ? { ...item, quantity } : item
            ),
        }),
    clearCart: () => set({ items: [] }),
}));
