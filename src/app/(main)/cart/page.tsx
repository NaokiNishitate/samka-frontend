'use client'

import { CartItems } from '@/components/cart/CartItems'
import { CartSummary } from '@/components/cart/CartSummary'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useCart } from '@/lib/cart'

export default function CartPage() {
    const { items } = useCart()

    if (items.length === 0) {
        return (
            <div className="container py-12 text-center">
                <h1 className="text-2xl font-bold mb-4">Tu carrito está vacío</h1>
                <Button asChild>
                    <Link href="/products">Explorar Productos</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-serif font-bold mb-8">Tu Carrito</h1>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <CartItems />
                </div>

                <div className="md:col-span-1">
                    <CartSummary />
                    <Button className="w-full mt-4 bg-gold-500 hover:bg-gold-600">
                        Proceder al Pago
                    </Button>
                </div>
            </div>
        </div>
    )
}
