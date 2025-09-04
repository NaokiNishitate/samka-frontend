"use client"

import Image from "next/image"
import { useCart } from "@/lib/cart"
import { Button } from "@/components/ui/button"

export function ProductDetail({ product }: { product: any }) {
    const { addItem } = useCart()

    return (
        <div className="grid md:grid-cols-2 gap-8">
            <Image
                src={product.image}
                alt={product.name}
                width={500}
                height={500}
                className="rounded-lg shadow"
            />
            <div>
                <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                <p className="text-lg text-gray-700 mb-6">{product.description}</p>
                <p className="text-2xl font-bold text-gold-500 mb-6">
                    ${product.price.toFixed(2)}
                </p>
                <Button onClick={() => addItem(product)}>Agregar al Carrito</Button>
            </div>
        </div>
    )
}
