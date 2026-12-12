import {
  MapPin,
  Clock,
  MessageCircle,
  Phone,
  Check,
} from "lucide-react";
import { negocio } from "@/data/negocio";
import { getTelUrl, getWhatsappUrl } from "@/lib/contacto";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Counter } from "@/components/ui/Counter";
import { ServiciosGrid } from "@/components/sections/ServiciosGrid";
import { TestimoniosCarrusel } from "@/components/sections/TestimoniosCarrusel";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default function HomePage() {
  const whatsappUrl = getWhatsappUrl();
  const telUrl = getTelUrl();
  const mapsUrl = negocio.mapa;

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-ink text-white">
        {/* Foto del taller de fondo con degradado oscuro para contraste */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-taller.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/55" />
        </div>

        <Container className="relative py-20 sm:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/20 px-4 py-1.5 text-sm font-medium text-brand-300 backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
                Abierto los domingos
              </span>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Tu taller de confianza en{" "}
                <span className="text-brand-400">Apopa</span>
              </h1>

              <p className="mt-4 max-w-xl text-lg text-slate-200 sm:text-xl">
                Cambio de aceite, escape, enderezado y pintura, y carwash.
                Cuatro servicios en un solo lugar.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={whatsappUrl}
                  externo
                  variante="primary"
                  tamano="lg"
                >
                  <MessageCircle className="h-5 w-5" />
                  Cotiza por WhatsApp
                </Button>
                <Button
                  href={telUrl}
                  externo
                  variante="secondary"
                  tamano="lg"
                  className="!border-white !text-white hover:!bg-white hover:!text-ink"
                >
                  <Phone className="h-5 w-5" />
                  Llamar ahora
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-400" />
                  {negocio.horarioTexto}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-400" />
                  {negocio.direccion.calle}, {negocio.direccion.ciudad}
                </span>
              </div>
            </div>

            {/* Métricas flotantes sobre el fondo fotográfico */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <div className="rounded-xl border border-white/15 bg-ink/70 p-6 backdrop-blur-md">
                <p className="font-display text-3xl font-extrabold text-brand-400">
                  <Counter end={4} />
                </p>
                <p className="mt-1 text-sm text-slate-200">Servicios</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-ink/70 p-6 backdrop-blur-md">
                <p className="font-display text-3xl font-extrabold text-brand-400">
                  <Counter end={7} suffix=" días" />
                </p>
                <p className="mt-1 text-sm text-slate-200">A la semana</p>
              </div>
              <div className="col-span-2 rounded-xl border border-white/15 bg-ink/70 p-6 backdrop-blur-md">
                <p className="font-display text-3xl font-extrabold text-brand-400">
                  <Counter end={100} suffix="%" />
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Atención directa por orden de llegada
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ SERVICIOS ============ */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-2xl">
              <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">
                Nuestros servicios
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                Todo lo que tu vehículo necesita
              </h2>
              <p className="mt-3 text-muted">
                Cuatro áreas atendidas por un equipo con experiencia.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="mt-12">
            <ServiciosGrid />
          </div>
        </Container>
      </section>

      {/* ============ POR QUÉ ELEGIRNOS ============ */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll direction="right">
              <div>
                <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-600">
                  ¿Por qué elegirnos?
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Atención directa, sin intermediarios
                </h2>
                <p className="mt-4 text-muted">
                  Te atendemos por orden de llegada, con trato personalizado y
                  cotización clara desde el primer momento.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    "Mano de obra gratis en cambio de aceite (si compras el aceite aquí)",
                    "Atendemos los domingos de 8:00 AM a 12:00 PM",
                    "Ubicados sobre la Troncal del Norte, en Apopa",
                    "Cotización sin compromiso por WhatsApp",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-600">
                        <Check className="h-3 w-3 text-white" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="left" delay={0.15}>
              <div className="rounded-2xl bg-ink p-8 text-white shadow-xl">
                <h3 className="font-display text-2xl font-bold">
                  Visítanos hoy mismo
                </h3>
                <p className="mt-2 text-slate-300">
                  {negocio.direccion.calle}, {negocio.direccion.ciudad}
                </p>
                <p className="mt-1 text-slate-300">{negocio.horarioTexto}</p>
                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    href={mapsUrl}
                    externo
                    variante="primary"
                    tamano="md"
                    className="w-full"
                  >
                    <MapPin className="h-5 w-5" />
                    Cómo llegar
                  </Button>
                  <Button
                    href={whatsappUrl}
                    externo
                    variante="secondary"
                    tamano="md"
                    className="w-full !border-white !text-white hover:!bg-white hover:!text-ink"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Escribir por WhatsApp
                  </Button>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* ============ TESTIMONIOS ============ */}
      <TestimoniosCarrusel />

      {/* ============ CTA FINAL ============ */}
      <CtaBanner
        titulo="¿Listo para cuidar tu vehículo?"
        subtitulo="Escríbenos por WhatsApp y te cotizamos sin compromiso."
      />
    </>
  );
}
