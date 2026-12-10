import Link from "next/link";
import { ArrowRight, Wrench, Droplet, Paintbrush, Sparkles, MapPin, Clock, MessageCircle, Phone, Check } from "lucide-react";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Counter } from "@/components/ui/Counter";
import { TestimoniosCarrusel } from "@/components/sections/TestimoniosCarrusel";

const iconos = {
  Droplet,
  Wrench,
  Paintbrush,
  Sparkles,
} as const;

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
    "Hola, quiero cotizar un servicio en Taller Alfaro"
  )}`;
  const telUrl = `tel:${negocio.telefono.replace(/\s/g, "")}`;
  const mapsUrl = negocio.mapa;

  return (
    <main>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-ink text-white">
        {/* Patrón de fondo */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
        </div>

        <Container className="relative py-20 sm:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <AnimateOnScroll delay={0}>
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-400/20 px-4 py-1.5 text-sm font-medium text-brand-300">
                  <span className="h-2 w-2 rounded-full bg-brand-400 animate-pulse" />
                  Abierto los domingos
                </span>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.1}>
                <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                  Tu taller de confianza en{" "}
                  <span className="text-brand-400">Apopa</span>
                </h1>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.2}>
                <p className="mt-4 text-lg text-slate-300 sm:text-xl">
                  Cambio de aceite, escape, enderezado y pintura, y carwash.
                  Cuatro servicios en un solo lugar.
                </p>
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.3}>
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
              </AnimateOnScroll>

              <AnimateOnScroll delay={0.4}>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
                  <span className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-400" />
                    {negocio.horarioTexto}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-400" />
                    {negocio.direccion.calle}, {negocio.direccion.ciudad}
                  </span>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Stats flotantes */}
            <AnimateOnScroll delay={0.2} direction="left">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { end: 4, suffix: "", label: "Servicios" },
                  { end: 2, suffix: " pers.", label: "Por vehículo" },
                  { end: 6, suffix: " días", label: "A la semana" },
                  { end: 100, suffix: "%", label: "Atención directa" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                  >
                    <p className="font-display text-3xl font-extrabold text-brand-400">
                      <Counter end={s.end} suffix={s.suffix} />
                    </p>
                    <p className="mt-1 text-sm text-slate-300">{s.label}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* ============ SERVICIOS ============ */}
      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-2xl">
              <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-500">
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

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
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
                    <h3 className="mt-6 font-display text-xl font-bold">
                      {s.nombre}
                    </h3>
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

      {/* ============ POR QUÉ ELEGIRNOS ============ */}
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll direction="right">
              <div>
                <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-500">
                  ¿Por qué elegirnos?
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                  Atención directa, sin intermediarios
                </h2>
                <p className="mt-4 text-muted">
                  Te atendemos por orden de llegada. En enderezado y pintura,
                  dos trabajadores atienden tu vehículo a la vez para terminar más rápido.
                </p>
                <ul className="mt-8 space-y-3">
                  {[
                    "Mano de obra gratis en cambio de aceite (si compras el aceite aquí)",
                    "Atendemos los domingos de 8:00 AM a 12:00 PM",
                    "Ubicados sobre la Troncal del Norte, en Apopa",
                    "Cotización sin compromiso por WhatsApp",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-400">
                        <Check className="h-3 w-3 text-ink" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="left" delay={0.2}>
              <div className="rounded-2xl bg-ink p-8 text-white">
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
      <section className="relative overflow-hidden bg-brand-400 py-20 sm:py-28">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#0a0a0a_25%,#0a0a0a_50%,transparent_50%,transparent_75%,#0a0a0a_75%)] bg-[length:40px_40px]" />
        </div>
        <Container className="relative text-center">
          <AnimateOnScroll>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
              ¿Listo para cuidar tu vehículo?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-ink/80">
              Escríbenos por WhatsApp y te cotizamos sin compromiso.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href={whatsappUrl}
                externo
                variante="secondary"
                tamano="lg"
                className="!bg-ink !text-white !border-ink hover:!bg-white hover:!text-ink"
              >
                <MessageCircle className="h-5 w-5" />
                Cotiza por WhatsApp
              </Button>
              <Button
                href={telUrl}
                externo
                variante="secondary"
                tamano="lg"
                className="!border-ink !text-ink hover:!bg-ink hover:!text-white"
              >
                <Phone className="h-5 w-5" />
                Llamar {negocio.telefono}
              </Button>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </main>
  );
}