"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart"
import "@/components/header.css"

export default function Header() {
    const { items } = useCart()
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <header className="header">
            <nav className="container nav">
                <Link href="/" className="logo">
                    Joyas Elegance
                </Link>

                <div className="nav-links">
                    <Link href="/products">Productos</Link>
                    <Link href="/collections">Colecciones</Link>
                    <Link href="/account/orders">Mis Pedidos</Link>
                </div>

                <Link href="/cart" className="cart-btn" aria-label="Carrito">
                    <ShoppingCart />
                    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                </Link>
            </nav>
        </header>
    )
}
