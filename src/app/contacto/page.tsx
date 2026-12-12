import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { getMailUrl, getTelUrl, getWhatsappUrl } from "@/lib/contacto";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta al ${negocio.nombre} en ${negocio.direccion.ciudad}: dirección, teléfono, WhatsApp, horario y cómo llegar.`,
  alternates: { canonical: "/contacto/" },
};

export default function ContactoPage() {
  const whatsappUrl = getWhatsappUrl();
  const telUrl = getTelUrl();
  const mailUrl = getMailUrl();

  return (
    <>
      <PageHero
        titulo={
          <>
            <span className="text-brand-400">Contáctanos</span>
          </>
        }
        subtitulo={`Estamos en ${negocio.direccion.ciudad}. Escríbenos, llámanos o visítanos.`}
        imagenFondo="/images/servicios/reparacion-de-escape.jpg"
      />

      <section className="bg-surface py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Tarjetas de contacto */}
            <AnimateOnScroll direction="right">
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <MapPin className="h-6 w-6 flex-shrink-0 text-brand-500" />
                  <div>
                    <h2 className="font-semibold text-ink">Dirección</h2>
                    <p className="mt-1 text-muted">
                      {negocio.direccion.calle}, {negocio.direccion.ciudad}
                    </p>
                    <a
                      href={negocio.mapa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:text-brand-800"
                    >
                      Abrir ubicación exacta en Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <Phone className="h-6 w-6 flex-shrink-0 text-brand-500" />
                  <div>
                    <h2 className="font-semibold text-ink">Teléfono</h2>
                    <a
                      href={telUrl}
                      className="mt-1 block text-muted hover:text-brand-700"
                    >
                      {negocio.telefono}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <MessageCircle className="h-6 w-6 flex-shrink-0 text-brand-500" />
                  <div>
                    <h2 className="font-semibold text-ink">WhatsApp</h2>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-muted hover:text-brand-700"
                    >
                      Escribir por WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <Mail className="h-6 w-6 flex-shrink-0 text-brand-500" />
                  <div>
                    <h2 className="font-semibold text-ink">Correo</h2>
                    <a
                      href={mailUrl}
                      className="mt-1 block break-all text-muted hover:text-brand-700"
                    >
                      {negocio.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <Clock className="h-6 w-6 flex-shrink-0 text-brand-500" />
                  <div>
                    <h2 className="font-semibold text-ink">Horario</h2>
                    <ul className="mt-1 space-y-1 text-muted">
                      {negocio.horario.map((h) => (
                        <li key={h.dias}>
                          <span className="font-medium text-ink">
                            {h.dias}:
                          </span>{" "}
                          {h.desde} – {h.hasta}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Mapa */}
            <AnimateOnScroll direction="left" delay={0.15}>
              <div className="flex h-full flex-col rounded-xl bg-white p-3 shadow-sm">
                <iframe
                  src="https://www.google.com/maps?q=Carretera+Troncal+del+Norte+Km+12+Apopa+El+Salvador&output=embed"
                  width="100%"
                  height="100%"
                  className="min-h-[450px] w-full flex-1 rounded-lg border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación aproximada del taller en Carretera Troncal del Norte, Apopa"
                />
                <div className="mt-3 flex flex-col items-center justify-between gap-3 rounded-lg bg-surface px-4 py-3 sm:flex-row">
                  <p className="text-sm text-muted">
                    ¿Vienes en camino? Abre el pin exacto del taller.
                  </p>
                  <Button
                    href={negocio.mapa}
                    externo
                    variante="primary"
                    tamano="sm"
                  >
                    <MapPin className="h-4 w-4" />
                    Cómo llegar
                  </Button>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>
    </>
  );
}
