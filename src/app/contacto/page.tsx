import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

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
        <Container className="py-12 sm:py-16">
            <div className="max-w-3xl">
                <h1 className="text-3xl font-bold sm:text-4xl">Contacto</h1>
                <p className="mt-3 text-lg text-muted">
                    Estamos en {negocio.direccion.ciudad}. Escríbenos, llámanos o visítanos.
                </p>
            </div>

            <div className="mt-10 grid gap-10 lg:grid-cols-2">
                <div className="space-y-6">
                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                        <MapPin className="h-6 w-6 flex-shrink-0 text-brand-600" />
                        <div>
                            <h2 className="font-semibold">Dirección</h2>
                            <p className="mt-1 text-muted">
                                {negocio.direccion.calle}, {negocio.direccion.ciudad}
                            </p>
                            <a
                                href={negocio.mapa}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
                            >
                                Cómo llegar →
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                        <Phone className="h-6 w-6 flex-shrink-0 text-brand-600" />
                        <div>
                            <h2 className="font-semibold">Teléfono</h2>
                            <a
                                href={telUrl}
                                className="mt-1 block text-muted hover:text-brand-600"
                            >
                                {negocio.telefono}
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                        <MessageCircle className="h-6 w-6 flex-shrink-0 text-brand-600" />
                        <div>
                            <h2 className="font-semibold">WhatsApp</h2>
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 block text-muted hover:text-brand-600"
                            >
                                Escribir por WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                        <Mail className="h-6 w-6 flex-shrink-0 text-brand-600" />
                        <div>
                            <h2 className="font-semibold">Correo</h2>
                            <a
                                href={mailUrl}
                                className="mt-1 block break-all text-muted hover:text-brand-600"
                            >
                                {negocio.email}
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-4 rounded-xl border border-slate-200 p-5">
                        <Clock className="h-6 w-6 flex-shrink-0 text-brand-600" />
                        <div>
                            <h2 className="font-semibold">Horario</h2>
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

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Button href={whatsappUrl} externo variante="whatsapp" tamano="md">
                            <MessageCircle className="h-5 w-5" />
                            WhatsApp
                        </Button>
                        <Button href={telUrl} externo variante="secondary" tamano="md">
                            <Phone className="h-5 w-5" />
                            Llamar
                        </Button>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-semibold">Cómo llegar</h2>
                    <p className="mt-1 text-sm text-muted">
                        Abre el mapa en tu celular para llegar más rápido.
                    </p>
                    <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                        <iframe
                            src="https://www.google.com/maps?q=Apopa,+El+Salvador&output=embed"
                            width="100%"
                            height="450"
                            style={{ border: 0 }}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación del taller"
                        ></iframe>
                    </div>
                    <a
                        href={negocio.mapa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
                    >
                        Abrir en Google Maps →
                    </a>
                </div>
            </div>
        </Container>
    );
}