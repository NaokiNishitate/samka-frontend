"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";

const testimonials = [
    {
        name: "Ana Pérez",
        text: "Excelente calidad de productos y servicio rápido. ¡Recomendado!",
    },
    {
        name: "Carlos Gómez",
        text: "Una experiencia de compra muy sencilla y segura.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-16 px-6">
            <SectionTitle title="Testimonios" subtitle="Lo que dicen nuestros clientes" />
            <div className="grid gap-8 md:grid-cols-2 mt-8">
                {testimonials.map((t, i) => (
                    <motion.div
                        key={i}
                        className="p-6 bg-white rounded-2xl shadow-md"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.3 }}
                    >
                        <p className="text-gray-700 mb-4">“{t.text}”</p>
                        <h4 className="font-bold text-gray-900">{t.name}</h4>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
