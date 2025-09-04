import { ProductGrid } from '@/components/product/ProductGrid'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { fetchProducts } from '@/lib/api'
import { CategoryTabs } from '@/components/product/CategoryTabs'

export default async function ProductsPage({
    searchParams,
}: {
    searchParams?: { category?: string; search?: string }
}) {
    const products = await fetchProducts({
        category: searchParams?.category,
        search: searchParams?.search
    })

    return (
        <div className="container py-8">
            <SectionTitle
                title="Nuestra Colección"
                subtitle="Descubre nuestras piezas únicas"
            />

            <CategoryTabs currentCategory={searchParams?.category} />

            <ProductGrid products={products} className="mt-8" />
        </div>
    )
}
