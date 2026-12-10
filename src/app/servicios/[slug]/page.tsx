import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { servicios, getServicio } from "@/data/servicios";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function generateStaticParams() {
    return servicios.map((s) => ({ slug: s.slug }));
}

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
                    { "@type": "ListItem", position: 1, name: "Inicio", item: negocio.url },
                    { "@type": "ListItem", position: 2, name: "Servicios", item: `${negocio.url}/servicios/` },
                    { "@type": "ListItem", position: 3, name: servicio.nombre, item: `${negocio.url}/servicios/${slug}/` },
                ],
            },
        ],
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Hero */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative">
                    {/* Breadcrumbs */}
                    <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1 text-sm text-slate-400">
                        <Link href="/" className="hover:text-brand-400 transition-colors">Inicio</Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/servicios/" className="hover:text-brand-400 transition-colors">Servicios</Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-white">{servicio.nombreCorto}</span>
                    </nav>

                    <AnimateOnScroll>
                        <h1 className="mt-6 font-display text-4xl font-extrabold sm:text-5xl">
                            {servicio.nombre}
                        </h1>
                        <p className="mt-4 max-w-2xl text-lg text-slate-300">
                            {servicio.descripcion}
                        </p>
                        {servicio.notaPrecio && (
                            <p className="mt-6 inline-block rounded-lg bg-brand-400/20 px-4 py-2 font-semibold text-brand-300 backdrop-blur border border-brand-400/30">
                                {servicio.notaPrecio}
                            </p>
                        )}
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* Qué incluye */}
            <section className="bg-surface py-20">
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <AnimateOnScroll>
                            <h2 className="font-display text-2xl font-bold">¿Qué incluye este servicio?</h2>
                        </AnimateOnScroll>
                        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                            {servicio.incluye.map((item, i) => (
                                <AnimateOnScroll key={item} delay={i * 0.1}>
                                    <li className="flex h-full items-start gap-3 rounded-xl bg-white p-5 shadow-sm">
                                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" />
                                        <span className="text-ink">{item}</span>
                                    </li>
                                </AnimateOnScroll>
                            ))}
                        </ul>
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
                        <h2 className="font-display text-3xl font-extrabold text-ink">
                            ¿Te interesa este servicio?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-ink/80">
                            Escríbenos por WhatsApp y te cotizamos sin compromiso.
                        </p>
                        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                            <Button href={whatsappUrl} externo variante="secondary" tamano="lg" className="!bg-ink !text-white !border-ink hover:!bg-white hover:!text-ink">
                                <MessageCircle className="h-5 w-5" />
                                Cotiza por WhatsApp
                            </Button>
                            <Button href={`tel:${negocio.telefono.replace(/\s/g, "")}`} externo variante="secondary" tamano="lg" className="!border-ink !text-ink hover:!bg-ink hover:!text-white">
                                <Phone className="h-5 w-5" />
                                Llamar {negocio.telefono}
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* Otros servicios */}
            <section className="py-20">
                <Container>
                    <div className="mx-auto max-w-4xl">
                        <h2 className="font-display text-2xl font-bold">Otros servicios</h2>
                        <div className="mt-6 grid gap-4 sm:grid-cols-3">
                            {servicios
                                .filter((s) => s.slug !== slug)
                                .map((s) => (
                                    <Link
                                        key={s.slug}
                                        href={`/servicios/${s.slug}/`}
                                        className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-500 hover:shadow-md"
                                    >
                                        <span className="font-semibold text-ink group-hover:text-brand-600">{s.nombreCorto}</span>
                                        <ArrowRight className="h-4 w-4 text-brand-500 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                ))}
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}