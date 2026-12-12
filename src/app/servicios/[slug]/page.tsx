import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight, ChevronRight } from "lucide-react";
import {
    servicios,
    getServicio,
    preciosCarwash,
    politicaAceite,
} from "@/data/servicios";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { CtaBanner } from "@/components/sections/CtaBanner";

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
            images: [
                {
                    url: servicio.imagen,
                    alt: servicio.imagenAlt,
                },
            ],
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

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: servicio.nombre,
                description: servicio.descripcion,
                image: `${negocio.url}${servicio.imagen}`,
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

            {/* Hero del servicio con imagen */}
            <section className="relative overflow-hidden bg-ink py-16 text-white sm:py-24">
                <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden="true"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={servicio.imagen}
                        alt=""
                        className="h-full w-full scale-105 object-cover opacity-25 blur-sm"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/80 to-ink/95" />
                </div>
                <Container className="relative">
                    <nav
                        aria-label="Migas de pan"
                        className="flex flex-wrap items-center gap-1 text-sm text-slate-400"
                    >
                        <Link href="/" className="transition-colors hover:text-brand-400">
                            Inicio
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link
                            href="/servicios/"
                            className="transition-colors hover:text-brand-400"
                        >
                            Servicios
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-white">{servicio.nombreCorto}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-7">
                            <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                                {servicio.nombre}
                            </h1>
                            <p className="mt-4 max-w-2xl text-lg text-slate-300">
                                {servicio.descripcion}
                            </p>
                            {servicio.notaPrecio && (
                                <p className="mt-6 inline-block rounded-lg border border-brand-400/30 bg-brand-400/20 px-4 py-2 font-semibold text-brand-300 backdrop-blur">
                                    {servicio.notaPrecio}
                                </p>
                            )}
                        </div>

                        <div className="lg:col-span-5">
                            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={servicio.imagen}
                                    alt={servicio.imagenAlt}
                                    className="aspect-[4/3] w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Qué incluye */}
            <section className="bg-surface py-20">
                <Container>
                    <div className="mx-auto max-w-4xl space-y-12">
                        <div>
                            <AnimateOnScroll>
                                <h2 className="font-display text-2xl font-bold">
                                    ¿Qué incluye este servicio?
                                </h2>
                            </AnimateOnScroll>
                            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                                {servicio.incluye.map((item, i) => (
                                    <AnimateOnScroll key={item} delay={i * 0.08}>
                                        <li className="flex h-full items-start gap-3 rounded-xl bg-white p-5 shadow-sm">
                                            <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-500" />
                                            <span className="text-ink">{item}</span>
                                        </li>
                                    </AnimateOnScroll>
                                ))}
                            </ul>
                        </div>

                        {/* Tarifa detallada para Carwash */}
                        {slug === "carwash" && (
                            <AnimateOnScroll>
                                <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                                    <h2 className="font-display text-2xl font-bold text-ink">
                                        Tarifas de lavado y aspirado
                                    </h2>
                                    <p className="mt-1 text-sm text-muted">
                                        Precios fijos según el tipo de vehículo.
                                    </p>
                                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                        {preciosCarwash.map((item) => (
                                            <div
                                                key={item.vehiculo}
                                                className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface px-5 py-4"
                                            >
                                                <span className="font-semibold text-ink">
                                                    {item.vehiculo}
                                                </span>
                                                <span className="font-display text-xl font-extrabold text-brand-700">
                                                    ${item.precio.toFixed(2)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        )}

                        {/* Política detallada para Cambio de aceite */}
                        {slug === "cambio-de-aceite" && (
                            <AnimateOnScroll>
                                <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                                    <h2 className="font-display text-2xl font-bold text-ink">
                                        Opciones de mano de obra
                                    </h2>
                                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-xl border-2 border-brand-400 bg-brand-50 p-5">
                                            <span className="text-xs font-bold uppercase tracking-wider text-brand-800">
                                                Recomendado
                                            </span>
                                            <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                                                ${politicaAceite.manoDeObraSiCompraAceiteEnElLocal} mano
                                                de obra
                                            </p>
                                            <p className="mt-2 text-sm text-ink/80">
                                                Comprando el aceite directamente en nuestro lubricentro.
                                            </p>
                                        </div>
                                        <div className="rounded-xl border border-slate-200 bg-surface p-5">
                                            <span className="text-xs font-bold uppercase tracking-wider text-muted">
                                                Aceite propio
                                            </span>
                                            <p className="mt-1 font-display text-3xl font-extrabold text-ink">
                                                ${politicaAceite.manoDeObraSiTraeSuAceite} mano de obra
                                            </p>
                                            <p className="mt-2 text-sm text-muted">
                                                Si ya cuentas con tu propio aceite y filtro para el
                                                cambio.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </AnimateOnScroll>
                        )}
                    </div>
                </Container>
            </section>

            <CtaBanner
                titulo="¿Te interesa este servicio?"
                subtitulo="Escríbenos por WhatsApp y te cotizamos sin compromiso."
                mensajeWhatsapp={`Hola, quiero cotizar ${servicio.nombre} en Taller Alfaro`}
                compacto
            />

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
                                        <span className="font-semibold text-ink group-hover:text-brand-600">
                                            {s.nombreCorto}
                                        </span>
                                        <ArrowRight className="h-4 w-4 text-brand-500 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                ))}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
