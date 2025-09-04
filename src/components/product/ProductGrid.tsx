import { ProductCard } from "./ProductCard"

export function ProductGrid({ products, className = "" }: { products: any[], className?: string }) {
    return (
        <div className={`products-grid ${className}`}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}
