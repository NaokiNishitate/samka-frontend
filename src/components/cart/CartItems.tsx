"use client"

import { useCart } from "@/lib/cart"
import { CartItem } from "./CartItem"

export function CartItems() {
    const { items } = useCart()

    return (
        <div>
            {items.map((item) => (
                <CartItem key={item.id} item={item} />
            ))}
        </div>
    )
}
