"use client";

import { SectionTitle } from "@/components/ui/section-title";

const collections = [
    { name: "Moda", imageUrl: "/images/collection-fashion.jpg" },
    { name: "Electrónica", imageUrl: "/images/collection-tech.jpg" },
    { name: "Hogar", imageUrl: "/images/collection-home.jpg" },
];

export default function CollectionsGrid() {
    return (
        <section className="py-16 px-6 bg-gray-50">
            <SectionTitle title="Colecciones" subtitle="Explora por categoría" />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
                {collections.map((c) => (
                    <div
                        key={c.name}
                        className="relative h-64 rounded-2xl overflow-hidden shadow-md cursor-pointer group"
                    >
                        <img
                            src={c.imageUrl}
                            alt={c.name}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                            <h3 className="text-white text-2xl font-bold">{c.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
