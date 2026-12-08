import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, ChevronRight } from "lucide-react";
import { servicios, getServicio } from "@/data/servicios";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

/**
 * Genera las rutas estáticas para los 4 servicios.
 * Requerido con output: 'export'.
 */
export function generateStaticParams() {
    return servicios.map((s) => ({ slug: s.slug }));
}

/**
 * Metadata única por servicio (SEO).
 */
export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const servicio = getServicio(slug);

    if (!servicio) {
        return { title: "Servicio no encontrado" };
    }

    return {
        title: servicio.metaTitle,
        description: servicio.metaDescription,
        alternates: { canonical: `/servicios/${slug}/` },
        openGraph: {
            title: servicio.metaTitle,
            description: servicio.metaDescription,
            url: `/servicios/${slug}/`,
        },
    };
}

export default async function ServicioPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const servicio = getServicio(slug);

    if (!servicio) {
        notFound();
    }

    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        `Hola, quiero cotizar ${servicio.nombre} en Taller Alfaro`
    )}`;

    // JSON-LD de Service + BreadcrumbList
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: servicio.nombre,
                description: servicio.descripcion,
                provider: {
                    "@type": "AutoRepair",
                    name: negocio.nombre,
                    url: negocio.url,
                    telephone: negocio.telefono,
                },
                areaServed: negocio.areaServicio,
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: "Inicio",
                        item: negocio.url,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: "Servicios",
                        item: `${negocio.url}/servicios/`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: servicio.nombre,
                        item: `${negocio.url}/servicios/${slug}/`,
                    },
                ],
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <Container className="py-8 sm:py-12">
                {/* Breadcrumbs */}
                <nav
                    aria-label="Migas de pan"
                    className="flex flex-wrap items-center gap-1 text-sm text-muted"
                >
                    <Link href="/" className="hover:text-brand-600">
                        Inicio
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <Link href="/servicios/" className="hover:text-brand-600">
                        Servicios
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="text-ink">{servicio.nombreCorto}</span>
                </nav>

                {/* Encabezado */}
                <div className="mt-6 max-w-3xl">
                    <h1 className="text-3xl font-bold sm:text-4xl">{servicio.nombre}</h1>
                    <p className="mt-3 text-lg text-muted">{servicio.descripcion}</p>
                    {servicio.notaPrecio && (
                        <p className="mt-4 inline-block rounded-lg bg-brand-100 px-4 py-2 font-semibold text-brand-800">
                            {servicio.notaPrecio}
                        </p>
                    )}
                </div>

                {/* Qué incluye */}
                <section className="mt-10">
                    <h2 className="text-2xl font-semibold">¿Qué incluye?</h2>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {servicio.incluye.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* CTA */}
                <section className="mt-12 rounded-xl bg-ink p-8 text-center text-white">
                    <h2 className="text-2xl font-bold">¿Te interesa este servicio?</h2>
                    <p className="mt-2 text-slate-300">
                        Escríbenos por WhatsApp y te cotizamos sin compromiso.
                    </p>
                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                        <Button
                            href={whatsappUrl}
                            externo
                            variante="whatsapp"
                            tamano="lg"
                        >
                            Cotiza por WhatsApp
                        </Button>
                        <Button
                            href={`tel:${negocio.telefono.replace(/\s/g, "")}`}
                            externo
                            variante="secondary"
                            tamano="lg"
                            className="!border-white !text-white hover:!bg-white hover:!text-ink"
                        >
                            Llamar {negocio.telefono}
                        </Button>
                    </div>
                </section>

                {/* Enlaces a otros servicios */}
                <section className="mt-12">
                    <h2 className="text-xl font-semibold">Otros servicios</h2>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {servicios
                            .filter((s) => s.slug !== slug)
                            .map((s) => (
                                <Link
                                    key={s.slug}
                                    href={`/servicios/${s.slug}/`}
                                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 hover:border-brand-500 hover:shadow"
                                >
                                    <span className="font-medium">{s.nombreCorto}</span>
                                    <ArrowRight className="h-4 w-4 text-brand-600" />
                                </Link>
                            ))}
                    </div>
                </section>
            </Container>
        </>
    );
}