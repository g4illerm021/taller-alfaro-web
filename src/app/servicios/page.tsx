import type { Metadata } from "next";
import Link from "next/link";
import { Droplet, Wrench, Paintbrush, Sparkles, ArrowRight } from "lucide-react";
import { servicios } from "@/data/servicios";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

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
        <main>
            {/* Hero de Servicios */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                            Nuestros <span className="text-brand-400">Servicios</span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                            Cuatro áreas para cuidar tu vehículo en un solo lugar, en {negocio.direccion.ciudad}.
                        </p>
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* Tarjetas de servicios */}
            <section className="bg-surface py-20 sm:py-28">
                <Container>
                    <div className="grid gap-6 sm:grid-cols-2">
                        {servicios.map((s, i) => {
                            const Icono = iconos[s.icono as keyof typeof iconos] ?? Wrench;
                            return (
                                <AnimateOnScroll key={s.slug} delay={i * 0.1}>
                                    <Link
                                        href={`/servicios/${s.slug}/`}
                                        className="group block h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="flex items-start justify-between">
                                            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-100 text-brand-600 transition-colors group-hover:bg-brand-400 group-hover:text-ink">
                                                <Icono className="h-7 w-7" />
                                            </span>
                                            <ArrowRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-500" />
                                        </div>
                                        <h2 className="mt-6 font-display text-xl font-bold">
                                            {s.nombre}
                                        </h2>
                                        <p className="mt-2 text-muted">{s.descripcion}</p>
                                        {s.notaPrecio && (
                                            <p className="mt-4 inline-block rounded-lg bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
                                                {s.notaPrecio}
                                            </p>
                                        )}
                                    </Link>
                                </AnimateOnScroll>
                            );
                        })}
                    </div>
                </Container>
            </section>

            {/* CTA final */}
            <section className="relative overflow-hidden bg-brand-400 py-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#0a0a0a_25%,#0a0a0a_50%,transparent_50%,transparent_75%,#0a0a0a_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h2 className="font-display text-3xl font-extrabold text-ink">
                            ¿No sabes cuál necesitas?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-ink/80">
                            Escríbenos por WhatsApp y te asesoramos sin compromiso.
                        </p>
                        <Button
                            href={whatsappUrl}
                            externo
                            variante="secondary"
                            tamano="lg"
                            className="mt-6 !bg-ink !text-white !border-ink hover:!bg-white hover:!text-ink"
                        >
                            Cotiza por WhatsApp
                        </Button>
                    </AnimateOnScroll>
                </Container>
            </section>
        </main>
    );
}