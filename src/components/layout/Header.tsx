"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { getWhatsappUrl } from "@/lib/contacto";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

const enlaces = [
  { href: "/servicios/", label: "Servicios" },
  { href: "/galeria/", label: "Galería" },
  { href: "/nosotros/", label: "Nosotros" },
  { href: "/contacto/", label: "Contacto" },
];

export function Header() {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = getWhatsappUrl();

  const esActivo = (href: string) =>
    pathname === href || pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        {/* Logo / nombre */}
        <Link
          href="/"
          aria-label="Ir al inicio de Taller Alfaro"
          onClick={() => setAbierto(false)}
        >
          <Logo variante="claro" />
        </Link>

        {/* Navegación desktop */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Principal">
          {enlaces.map((e) => {
            const activo = esActivo(e.href);
            return (
              <Link
                key={e.href}
                href={e.href}
                aria-current={activo ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  activo
                    ? "font-semibold text-brand-600 underline decoration-brand-600 decoration-2 underline-offset-8"
                    : "text-ink hover:text-brand-600"
                }`}
              >
                {e.label}
              </Link>
            );
          })}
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
          className="rounded-lg p-2 text-ink hover:bg-slate-100 md:hidden"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
        >
          {abierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Menú móvil */}
      {abierto && (
        <nav className="border-t border-slate-200 bg-paper md:hidden" aria-label="Menú móvil">
          <Container className="flex flex-col gap-1 py-4">
            {enlaces.map((e) => {
              const activo = esActivo(e.href);
              return (
                <Link
                  key={e.href}
                  href={e.href}
                  aria-current={activo ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                    activo
                      ? "bg-brand-50 font-semibold text-brand-800"
                      : "text-ink hover:bg-slate-50 hover:text-brand-600"
                  }`}
                  onClick={() => setAbierto(false)}
                >
                  {e.label}
                </Link>
              );
            })}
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
