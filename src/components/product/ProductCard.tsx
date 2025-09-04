"use client"

import Link from "next/link"
import Image from "next/image"
import "@/components/product-card.css"

export function ProductCard({ product }: { product: any }) {
    return (
        <div className="product-card">
            <div className="product-image">
                <Image src={product.image} alt={product.name} fill />
                <button className="wishlist-btn">♡</button>
            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">${product.price.toFixed(2)}</p>
                <Link href={`/products/${product.id}`} className="add-to-cart">
                    Ver Detalle
                </Link>
            </div>
        </div>
    )
}
