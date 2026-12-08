import type { Metadata } from "next";
import Link from "next/link";
import { Droplet, Wrench, Paintbrush, Sparkles, ArrowRight } from "lucide-react";
import { servicios } from "@/data/servicios";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
    title: "Servicios",
    description:
        "Servicios del Taller y Lubricentro Alfaro en Apopa: cambio de aceite, reparación de escape y radiador, enderezado y pintura, y carwash.",
    alternates: { canonical: "/servicios/" },
};

const iconos = {
    Droplet,
    Wrench,
    Paintbrush,
    Sparkles,
} as const;

export default function ServiciosPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero cotizar un servicio en Taller Alfaro"
    )}`;

    return (
        <Container className="py-12 sm:py-16">
            <div className="max-w-3xl">
                <h1 className="text-3xl font-bold sm:text-4xl">Nuestros servicios</h1>
                <p className="mt-3 text-lg text-muted">
                    Cuatro áreas para cuidar tu vehículo en un solo lugar, en{" "}
                    {negocio.direccion.ciudad}.
                </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {servicios.map((s) => {
                    const Icono = iconos[s.icono as keyof typeof iconos] ?? Wrench;
                    return (
                        <article
                            key={s.slug}
                            className="flex flex-col rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-lg"
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                                    <Icono className="h-6 w-6" />
                                </span>
                                <h2 className="text-xl font-semibold">{s.nombre}</h2>
                            </div>
                            <p className="mt-4 flex-1 text-muted">{s.descripcion}</p>
                            {s.notaPrecio && (
                                <p className="mt-3 text-sm font-medium text-brand-700">
                                    {s.notaPrecio}
                                </p>
                            )}
                            <Link
                                href={`/servicios/${s.slug}/`}
                                className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700"
                            >
                                Ver detalle <ArrowRight className="h-4 w-4" />
                            </Link>
                        </article>
                    );
                })}
            </div>

            <div className="mt-12 rounded-xl bg-ink p-8 text-center text-white">
                <h2 className="text-2xl font-bold">¿No sabes cuál necesitas?</h2>
                <p className="mt-2 text-slate-300">
                    Escríbenos por WhatsApp y te asesoramos sin compromiso.
                </p>
                <Button
                    href={whatsappUrl}
                    externo
                    variante="whatsapp"
                    tamano="lg"
                    className="mt-6"
                >
                    Cotiza por WhatsApp
                </Button>
            </div>
        </Container>
    );
}