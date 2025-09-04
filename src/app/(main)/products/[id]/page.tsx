import { fetchProductById } from '@/lib/api'
import { ProductDetail } from '@/components/product/ProductDetail'
import { notFound } from 'next/navigation'

export default async function ProductDetailPage({
    params,
}: {
    params: { id: string }
}) {
    const product = await fetchProductById(params.id)

    if (!product) {
        notFound()
    }

    return (
        <div className="container py-8">
            <ProductDetail product={product} />

            <section className="mt-16">
                <h2 className="text-2xl font-serif font-bold mb-6">
                    Productos Relacionados
                </h2>
                {/* Componente de productos relacionados */}
            </section>
        </div>
    )
}
