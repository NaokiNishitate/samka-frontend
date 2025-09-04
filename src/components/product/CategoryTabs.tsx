"use client"

import Link from "next/link"

const categories = [
    { name: "Todos", href: "/products" },
    { name: "Anillos", href: "/products?category=anillos" },
    { name: "Collares", href: "/products?category=collares" },
    { name: "Pulseras", href: "/products?category=pulseras" },
]

export function CategoryTabs({ currentCategory }: { currentCategory?: string }) {
    return (
        <div className="flex gap-6 border-b pb-2">
            {categories.map((cat) => {
                const isActive = currentCategory === cat.name.toLowerCase()
                return (
                    <Link
                        key={cat.name}
                        href={cat.href}
                        className={`pb-1 ${
                            isActive ? "border-b-2 border-gold-500 text-gold-500" : "text-gray-600"
                        }`}
                    >
                        {cat.name}
                    </Link>
                )
            })}
        </div>
    )
}
