"use client"

import { ProductCard } from "../product/ProductCard";
import { SectionTitle } from "@/components/ui/section-title";

const products = [
    { id: "1", name: "Producto 1", price: 120, imageUrl: "/images/product1.jpg" },
    { id: "2", name: "Producto 2", price: 90, imageUrl: "/images/product2.jpg" },
];

export default function FeaturedProducts() {
    return (
        <section className="py-16 px-6">
            <SectionTitle title="Productos Destacados" subtitle="Nuestros favoritos para ti" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-8">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </section>
    );
}
