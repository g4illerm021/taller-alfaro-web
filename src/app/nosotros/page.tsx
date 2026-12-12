import type { Metadata } from "next";
import { MapPin, Wrench, Users, Clock, Check } from "lucide-react";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";
import { getWhatsappUrl } from "@/lib/contacto";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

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
      "Te atendemos por orden de llegada, con trato directo y transparente en cada servicio.",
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
  const whatsappUrl = getWhatsappUrl(
    "Hola, quiero conocer más sobre el taller"
  );

  return (
    <>
      <PageHero
        titulo={
          <>
            Sobre <span className="text-brand-400">{negocio.nombreCorto}</span>
          </>
        }
        subtitulo={`Somos un taller mecánico y lubricentro en ${negocio.direccion.ciudad}. Ofrecemos cuatro servicios para cuidar tu vehículo en un solo lugar.`}
        imagenFondo="/images/hero-taller.jpg"
      />

      {/* Valores */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {valores.map((v, i) => {
              const Icono = v.icono;
              return (
                <AnimateOnScroll key={v.titulo} delay={i * 0.08}>
                  <div className="h-full rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                      <Icono className="h-6 w-6" />
                    </span>
                    <h2 className="mt-6 font-display text-xl font-bold">
                      {v.titulo}
                    </h2>
                    <p className="mt-2 text-muted">{v.texto}</p>
                  </div>
                </AnimateOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Servicios + foto del taller */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll direction="right">
              <div>
                <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">
                  Lo que hacemos
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Cuatro áreas para tu vehículo
                </h2>
                <p className="mt-4 text-muted">
                  Contamos con el personal y las herramientas para mantener tu
                  vehículo en óptimas condiciones.
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {servicios.map((s) => (
                    <li
                      key={s.slug}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-600">
                        <Check className="h-3 w-3 text-white" strokeWidth={3} />
                      </span>
                      <span className="font-semibold text-ink">
                        {s.nombreCorto}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    href={whatsappUrl}
                    externo
                    variante="primary"
                    tamano="md"
                  >
                    Cotizar por WhatsApp
                  </Button>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="left" delay={0.15}>
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-taller.jpg"
                  alt="Área de trabajo en Taller y Lubricentro Alfaro"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      <CtaBanner
        titulo="Ven a visitarnos"
        subtitulo={`${negocio.direccion.calle}, ${negocio.direccion.ciudad}. ${negocio.horarioTexto}`}
        textoWhatsapp="Escríbenos por WhatsApp"
        accionSecundaria="mapa"
        compacto
      />
    </>
  );
}
