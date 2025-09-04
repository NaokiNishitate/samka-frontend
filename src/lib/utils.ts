import { CartItem } from "@/types/cart";

export function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ");
}

export const cartTotal = (items: CartItem[]) =>
    items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
