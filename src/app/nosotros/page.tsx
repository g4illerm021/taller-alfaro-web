import type { Metadata } from "next";
import { MapPin, Wrench, Users, Clock, Check } from "lucide-react";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
    title: "Nosotros",
    description: `Conoce ${negocio.nombre}, tu taller mecánico y lubricentro en ${negocio.direccion.ciudad}. Cuatro servicios en un solo lugar.`,
    alternates: { canonical: "/nosotros/" },
};

const valores = [
    {
        icono: Wrench,
        titulo: "Todo en un solo lugar",
        texto: "Aceite, escape, enderezado y pintura, y carwash. No tienes que ir a cuatro talleres distintos.",
    },
    {
        icono: Users,
        titulo: "Atención directa",
        texto: "Te atendemos por orden de llegada. En enderezado y pintura, dos trabajadores atienden tu vehículo a la vez.",
    },
    {
        icono: Clock,
        titulo: "Abierto los domingos",
        texto: "Lunes a sábado de 8:00 AM a 5:30 PM y domingos de 8:00 AM a 12:00 PM.",
    },
    {
        icono: MapPin,
        titulo: "En Apopa",
        texto: "Ubicados sobre la Troncal del Norte, en Apopa. Fáciles de encontrar y con acceso rápido.",
    },
];

export default function NosotrosPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero conocer más sobre el taller"
    )}`;

    return (
        <main>
            {/* Hero */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                            Sobre <span className="text-brand-400">{negocio.nombreCorto}</span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                            Somos un taller mecánico y lubricentro en {negocio.direccion.ciudad}.
                            Ofrecemos cuatro servicios para cuidar tu vehículo en un solo lugar.
                        </p>
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* Valores */}
            <section className="bg-surface py-20 sm:py-28">
                <Container>
                    <div className="grid gap-6 sm:grid-cols-2">
                        {valores.map((v, i) => {
                            const Icono = v.icono;
                            return (
                                <AnimateOnScroll key={v.titulo} delay={i * 0.1}>
                                    <div className="h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                                            <Icono className="h-6 w-6" />
                                        </span>
                                        <h2 className="mt-6 font-display text-xl font-bold">{v.titulo}</h2>
                                        <p className="mt-2 text-muted">{v.texto}</p>
                                    </div>
                                </AnimateOnScroll>
                            );
                        })}
                    </div>
                </Container>
            </section>

            {/* Servicios */}
            <section className="py-20 sm:py-28">
                <Container>
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        <AnimateOnScroll direction="right">
                            <div>
                                <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-500">
                                    Lo que hacemos
                                </span>
                                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                                    Cuatro áreas para tu vehículo
                                </h2>
                                <p className="mt-4 text-muted">
                                    Contamos con el personal y las herramientas para mantener tu vehículo en óptimas condiciones.
                                </p>
                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <Button href={whatsappUrl} externo variante="primary" tamano="md">
                                        Cotizar por WhatsApp
                                    </Button>
                                </div>
                            </div>
                        </AnimateOnScroll>

                        <AnimateOnScroll direction="left" delay={0.2}>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {servicios.map((s) => (
                                    <li key={s.slug} className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 bg-white">
                                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-400">
                                            <Check className="h-3 w-3 text-ink" strokeWidth={3} />
                                        </span>
                                        <div>
                                            <p className="font-semibold text-ink">{s.nombreCorto}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </AnimateOnScroll>
                    </div>
                </Container>
            </section>

            {/* CTA */}
            <section className="relative overflow-hidden bg-brand-400 py-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#0a0a0a_25%,#0a0a0a_50%,transparent_50%,transparent_75%,#0a0a0a_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h2 className="font-display text-3xl font-extrabold text-ink">Ven a visitarnos</h2>
                        <p className="mx-auto mt-2 max-w-xl text-ink/80">
                            {negocio.direccion.calle}, {negocio.direccion.ciudad}. {negocio.horarioTexto}
                        </p>
                        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                            <Button href={whatsappUrl} externo variante="secondary" tamano="lg" className="!bg-ink !text-white !border-ink hover:!bg-white hover:!text-ink">
                                Escríbenos por WhatsApp
                            </Button>
                            <Button href={negocio.mapa} externo variante="secondary" tamano="lg" className="!border-ink !text-ink hover:!bg-ink hover:!text-white">
                                Cómo llegar
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </Container>
            </section>
        </main>
    );
}