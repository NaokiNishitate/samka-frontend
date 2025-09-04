import Link from "next/link"

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p className="mb-4">
                    &copy; {new Date().getFullYear()} Joyas Elegance. Todos los derechos reservados.
                </p>
                <nav className="flex gap-6 justify-center">
                    <Link href="/about">Sobre Nosotros</Link>
                    <Link href="/contact">Contacto</Link>
                    <Link href="/privacy">Política de Privacidad</Link>
                </nav>
            </div>
        </footer>
    )
}
