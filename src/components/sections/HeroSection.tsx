"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
    return (
        <section className="relative bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20 px-6">
            <div className="max-w-7xl mx-auto text-center">
                <motion.h1
                    className="text-5xl font-bold mb-6"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Descubre lo mejor en productos exclusivos
                </motion.h1>
                <p className="text-lg mb-8">
                    Compra con confianza y estilo en nuestra tienda online.
                </p>
                <Button size="lg" variant="secondary">
                    Explorar ahora
                </Button>
            </div>
        </section>
    );
}
