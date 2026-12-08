"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const enlaces = [
    { href: "/servicios/", label: "Servicios" },
    { href: "/galeria/", label: "Galería" },
    { href: "/nosotros/", label: "Nosotros" },
    { href: "/contacto/", label: "Contacto" },
];

export function Header() {
    const [abierto, setAbierto] = useState(false);

    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero cotizar un servicio en Taller Alfaro"
    )}`;

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-paper/95 backdrop-blur">
            <Container className="flex h-16 items-center justify-between">
                {/* Logo / nombre */}
                <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setAbierto(false)}
                >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-lg font-bold text-ink">
                        A
                    </span>
                    <span className="text-lg font-bold leading-tight text-ink">
                        {negocio.nombreCorto}
                    </span>
                </Link>

                {/* Navegación desktop */}
                <nav className="hidden items-center gap-6 md:flex">
                    {enlaces.map((e) => (
                        <Link
                            key={e.href}
                            href={e.href}
                            className="text-sm font-medium text-ink hover:text-brand-600"
                        >
                            {e.label}
                        </Link>
                    ))}
                    <Button
                        href={whatsappUrl}
                        externo
                        variante="whatsapp"
                        tamano="sm"
                    >
                        <Phone className="h-4 w-4" />
                        WhatsApp
                    </Button>
                </nav>

                {/* Botón menú móvil */}
                <button
                    type="button"
                    className="md:hidden"
                    onClick={() => setAbierto(!abierto)}
                    aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
                    aria-expanded={abierto}
                >
                    {abierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </Container>

            {/* Menú móvil */}
            {abierto && (
                <nav className="border-t border-slate-200 bg-paper md:hidden">
                    <Container className="flex flex-col gap-2 py-4">
                        {enlaces.map((e) => (
                            <Link
                                key={e.href}
                                href={e.href}
                                className="py-2 text-base font-medium text-ink hover:text-brand-600"
                                onClick={() => setAbierto(false)}
                            >
                                {e.label}
                            </Link>
                        ))}
                        <Button
                            href={whatsappUrl}
                            externo
                            variante="whatsapp"
                            tamano="md"
                            className="mt-2"
                        >
                            <Phone className="h-4 w-4" />
                            Escribir por WhatsApp
                        </Button>
                    </Container>
                </nav>
            )}
        </header>
    );
}