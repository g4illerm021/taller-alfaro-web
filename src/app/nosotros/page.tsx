import type { Metadata } from "next";
import { MapPin, Wrench, Users, Clock } from "lucide-react";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
    title: "Nosotros",
    description: `Conoce ${negocio.nombre}, tu taller mecánico y lubricentro en ${negocio.direccion.ciudad}. Cuatro servicios en un solo lugar.`,
    alternates: { canonical: "/nosotros/" },
};

const valores = [
    {
        icono: Wrench,
        titulo: "Todo en un solo lugar",
        texto:
            "Aceite, escape, enderezado y pintura, y carwash. No tienes que ir a cuatro talleres distintos.",
    },
    {
        icono: Users,
        titulo: "Atención directa",
        texto:
            "Te atendemos por orden de llegada. En enderezado y pintura, dos trabajadores atienden tu vehículo a la vez.",
    },
    {
        icono: Clock,
        titulo: "Abierto los domingos",
        texto:
            "Lunes a sábado de 8:00 AM a 5:30 PM y domingos de 8:00 AM a 12:00 PM.",
    },
    {
        icono: MapPin,
        titulo: "En Apopa",
        texto:
            "Ubicados sobre la Troncal del Norte, en Apopa. Fáciles de encontrar y con acceso rápido.",
    },
];

export default function NosotrosPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero conocer más sobre el taller"
    )}`;

    return (
        <Container className="py-12 sm:py-16">
            <div className="max-w-3xl">
                <h1 className="text-3xl font-bold sm:text-4xl">
                    Sobre {negocio.nombreCorto}
                </h1>
                <p className="mt-3 text-lg text-muted">
                    Somos un taller mecánico y lubricentro en {negocio.direccion.ciudad}.
                    Ofrecemos cuatro servicios para cuidar tu vehículo en un solo lugar.
                </p>
            </div>

            {/* Valores / diferenciales */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
                {valores.map((v) => {
                    const Icono = v.icono;
                    return (
                        <div
                            key={v.titulo}
                            className="rounded-xl border border-slate-200 p-6"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                                <Icono className="h-6 w-6" />
                            </span>
                            <h2 className="mt-4 text-lg font-semibold">{v.titulo}</h2>
                            <p className="mt-2 text-muted">{v.texto}</p>
                        </div>
                    );
                })}
            </div>

            {/* Servicios */}
            <div className="mt-16">
                <h2 className="text-2xl font-bold">Lo que hacemos</h2>
                <p className="mt-2 text-muted">
                    Cuatro áreas para mantener tu vehículo en buen estado.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {servicios.map((s) => (
                        <li
                            key={s.slug}
                            className="flex items-start gap-3 rounded-lg border border-slate-200 p-4"
                        >
                            <span className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />
                            <div>
                                <p className="font-semibold">{s.nombre}</p>
                                <p className="text-sm text-muted">{s.descripcion}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA */}
            <div className="mt-16 rounded-xl bg-ink p-8 text-center text-white">
                <h2 className="text-2xl font-bold">Ven a visitarnos</h2>
                <p className="mt-2 text-slate-300">
                    {negocio.direccion.calle}, {negocio.direccion.ciudad}. {negocio.horarioTexto}
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <Button href={whatsappUrl} externo variante="whatsapp" tamano="lg">
                        Escríbenos por WhatsApp
                    </Button>
                    <Button
                        href={negocio.mapa}
                        externo
                        variante="secondary"
                        tamano="lg"
                        className="!border-white !text-white hover:!bg-white hover:!text-ink"
                    >
                        Cómo llegar
                    </Button>
                </div>
            </div>
        </Container>
    );
}