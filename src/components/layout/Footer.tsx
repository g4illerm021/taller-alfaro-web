import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";
import { Container } from "@/components/ui/Container";

const enlacesRapidos = [
    { href: "/servicios/", label: "Servicios" },
    { href: "/galeria/", label: "Galería" },
    { href: "/nosotros/", label: "Nosotros" },
    { href: "/contacto/", label: "Contacto" },
    { href: "/preguntas-frecuentes/", label: "Preguntas frecuentes" },
];

export function Footer() {
    const anio = new Date().getFullYear();
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero cotizar un servicio en Taller Alfaro"
    )}`;
    const telUrl = `tel:${negocio.telefono.replace(/\s/g, "")}`;
    const mailUrl = `mailto:${negocio.email}`;

    return (
        <footer className="mt-16 border-t border-slate-200 bg-ink text-slate-300">
            <Container className="py-12">
                <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                    {/* Columna 1: Marca */}
                    <div>
                        <Link href="/" className="flex items-center gap-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-lg font-bold text-ink">
                                A
                            </span>
                            <span className="text-lg font-bold text-white">
                                {negocio.nombreCorto}
                            </span>
                        </Link>
                        <p className="mt-4 text-sm leading-relaxed">
                            Taller mecánico y lubricentro en {negocio.direccion.ciudad}.
                            Cambio de aceite, escape, enderezado y pintura, y carwash.
                        </p>
                    </div>

                    {/* Columna 2: Enlaces rápidos */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Enlaces
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            {enlacesRapidos.map((e) => (
                                <li key={e.href}>
                                    <Link href={e.href} className="hover:text-brand-500">
                                        {e.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 3: Servicios */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Servicios
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            {servicios.map((s) => (
                                <li key={s.slug}>
                                    <Link
                                        href={`/servicios/${s.slug}/`}
                                        className="hover:text-brand-500"
                                    >
                                        {s.nombreCorto}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 4: Contacto */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Contacto
                        </h3>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                <span>
                                    {negocio.direccion.calle}, {negocio.direccion.ciudad}
                                </span>
                            </li>
                            <li className="flex items-start gap-2">
                                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                <a href={telUrl} className="hover:text-brand-500">
                                    {negocio.telefono}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MessageCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-brand-500"
                                >
                                    WhatsApp
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                <a href={mailUrl} className="hover:text-brand-500 break-all">
                                    {negocio.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
                                <span>{negocio.horarioTexto}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Redes sociales */}
                {negocio.redes.tiktok && (
                    <div className="mt-10 border-t border-slate-700 pt-6">
                        <p className="text-sm text-slate-400">Síguenos:</p>
                        <div className="mt-2 flex gap-3">
                            <a
                                href={negocio.redes.tiktok}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-brand-500 hover:text-brand-400"
                            >
                                TikTok
                            </a>
                        </div>
                    </div>
                )}
            </Container>

            {/* Barra inferior */}
            <div className="border-t border-slate-700">
                <Container className="flex flex-col items-center justify-between gap-2 py-4 text-xs text-slate-400 sm:flex-row">
                    <p>
                        © {anio} {negocio.nombre}. Todos los derechos reservados.
                    </p>
                    <p>Hecho en El Salvador</p>
                </Container>
            </div>
        </footer>
    );
}