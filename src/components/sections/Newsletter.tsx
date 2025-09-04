'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { vlida } from '@/lib/utils'

export default function Newsletter() {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [status, setStatus] = useState<null | 'ok' | 'error'>(null)

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setStatus(null)

        if (!validateEmail(email)) {
            setStatus('error')
            return
        }

        try {
            setIsLoading(true)
            // Aquí podrías llamar a tu API cuando la tengas (ej: /api/newsletter)
            // await api.post('/newsletter', { email })
            await new Promise((r) => setTimeout(r, 800)) // feedback rápido
            setStatus('ok')
            setEmail('')
        } catch {
            setStatus('error')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <section className="py-16 bg-beige-50">
            <div className="container px-4 max-w-3xl mx-auto">
                <SectionTitle
                    title="Suscríbete a nuestro boletín"
                    subtitle="Recibe novedades, lanzamientos y ofertas exclusivas"
                />

                <form onSubmit={onSubmit} className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto]">
                    <Input
                        type="email"
                        placeholder="tu@email.com"
                        aria-label="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Button type="submit" className="bg-gold-500 hover:bg-gold-600" isLoading={isLoading}>
                        Suscribirme
                    </Button>
                </form>

                {status === 'ok' && (
                    <p className="mt-3 text-sm text-green-600">
                        ¡Listo! Te hemos suscrito. Puedes darte de baja cuando quieras.
                    </p>
                )}
                {status === 'error' && (
                    <p className="mt-3 text-sm text-red-600">
                        Revisa tu email e inténtalo nuevamente.
                    </p>
                )}

                <p className="mt-6 text-xs text-gray-500">
                    Al suscribirte aceptas recibir comunicaciones de Samka. Respetamos tu privacidad.
                </p>
            </div>
        </section>
    )
}
