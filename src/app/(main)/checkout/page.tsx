'use client'

import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import { OrderSummary } from '@/components/checkout/OrderSummary'
import { useCart } from '@/lib/cart'
import { redirect } from 'next/navigation'

export default function CheckoutPage() {
    const { items } = useCart()

    if (items.length === 0) {
        redirect('/cart')
    }

    return (
        <div className="container py-8">
            <h1 className="text-3xl font-serif font-bold mb-8">Finalizar Compra</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <CheckoutForm />
                </div>

                <div>
                    <OrderSummary />
                </div>
            </div>
        </div>
    )
}
