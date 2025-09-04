"use client"

import Image from "next/image"
import { useCart } from "@/lib/cart"
import { X } from "lucide-react"

export function CartItem({ item }: { item: any }) {
    const { removeItem } = useCart()

    return (
        <div className="flex items-center justify-between border-b py-4">
            <div className="flex items-center gap-4">
                <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded"
                />
                <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <span className="font-semibold text-gold-500">
                    ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700"
                >
                    <X />
                </button>
            </div>
        </div>
    )
}
