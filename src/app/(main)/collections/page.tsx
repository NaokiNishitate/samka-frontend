import { CollectionsGrid } from '@/components/sections/CollectionsGrid'
import { SectionTitle } from '@/components/ui/SectionTitle'

const collections = [
    {
        name: 'Anillos',
        description: 'Diseños únicos para cada ocasión',
        image: '/images/rings-collection.jpg',
        href: '/products?category=anillos'
    },
    // ... otras colecciones
]

export default function CollectionsPage() {
    return (
        <div className="container py-8">
            <SectionTitle
                title="Nuestras Colecciones"
                subtitle="Descubre nuestras líneas exclusivas"
            />

            <CollectionsGrid collections={collections} className="mt-12" />
        </div>
    )
}
