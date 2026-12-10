import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
    title: "Contacto",
    description: `Contacta al ${negocio.nombre} en ${negocio.direccion.ciudad}: dirección, teléfono, WhatsApp, horario y cómo llegar.`,
    alternates: { canonical: "/contacto/" },
};

export default function ContactoPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero cotizar un servicio en Taller Alfaro"
    )}`;
    const telUrl = `tel:${negocio.telefono.replace(/\s/g, "")}`;
    const mailUrl = `mailto:${negocio.email}`;

    return (
        <main>
            {/* Hero de Contacto */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                            Contáctanos
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                            Estamos en {negocio.direccion.ciudad}. Escríbenos, llámanos o visítanos.
                        </p>
                    </AnimateOnScroll>
                </Container>
            </section>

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
                                            className="mt-2 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700"
                                        >
                                            Cómo llegar →
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                                    <Phone className="h-6 w-6 flex-shrink-0 text-brand-500" />
                                    <div>
                                        <h2 className="font-semibold text-ink">Teléfono</h2>
                                        <a href={telUrl} className="mt-1 block text-muted hover:text-brand-600">
                                            {negocio.telefono}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                                    <MessageCircle className="h-6 w-6 flex-shrink-0 text-brand-500" />
                                    <div>
                                        <h2 className="font-semibold text-ink">WhatsApp</h2>
                                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-muted hover:text-brand-600">
                                            Escribir por WhatsApp
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 rounded-xl bg-white p-6 shadow-sm">
                                    <Mail className="h-6 w-6 flex-shrink-0 text-brand-500" />
                                    <div>
                                        <h2 className="font-semibold text-ink">Correo</h2>
                                        <a href={mailUrl} className="mt-1 block break-all text-muted hover:text-brand-600">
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
                                                    <span className="font-medium text-ink">{h.dias}:</span>{" "}
                                                    {h.desde} – {h.hasta}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </AnimateOnScroll>

                        {/* Mapa */}
                        <AnimateOnScroll direction="left" delay={0.2}>
                            <div className="h-full rounded-xl bg-white p-2 shadow-sm">
                                <iframe
                                    src="https://www.google.com/maps?q=Apopa,+El+Salvador&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: "500px", borderRadius: "0.5rem" }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Ubicación del taller"
                                ></iframe>
                            </div>
                        </AnimateOnScroll>
                    </div>
                </Container>
            </section>
        </main>
    );
}