"use client"

import { useCart } from "@/lib/cart"

export function CartSummary() {
    const { items } = useCart()

    const subtotal = items.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    )

    return (
        <div className="border p-4 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Resumen de Compra</h2>
            <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
                <span>Envío</span>
                <span>Gratis</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
            </div>
        </div>
    )
}
