'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useEffect } from 'react'
import { useCart } from '@/lib/cart'
import { CheckCircle } from 'lucide-react'

export default function OrderConfirmationPage({
    searchParams,
}: {
    searchParams: { orderId?: string }
}) {
    const { clearCart } = useCart()

    useEffect(() => {
        if (searchParams.orderId) {
            clearCart()
        }
    }, [searchParams.orderId, clearCart])

    return (
        <div className="container py-12 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-4">¡Orden Confirmada!</h1>
            <p className="text-lg mb-6">
                Gracias por tu compra. Tu pedido #{searchParams.orderId} ha sido procesado.
            </p>
            <div className="flex gap-4 justify-center">
                <Button asChild>
                    <Link href="/products">Seguir Comprando</Link>
                </Button>
                <Button variant="outline" asChild>
                    <Link href="/account/orders">Ver Mis Pedidos</Link>
                </Button>
            </div>
        </div>
    )
}
