"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonios } from "@/data/testimonios";
import { Container } from "@/components/ui/Container";

export function TestimoniosCarrusel() {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true, align: "start" },
        [Autoplay({ delay: 5000, stopOnInteraction: false })]
    );

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    return (
        <section className="bg-surface py-20 sm:py-28">
            <Container>
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <span className="font-display text-sm font-bold uppercase tracking-wider text-brand-500">
                            Testimonios
                        </span>
                        <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                            Lo que dicen nuestros clientes
                        </h2>
                    </div>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={scrollPrev}
                            aria-label="Testimonio anterior"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-ink transition-colors hover:bg-brand-400 hover:border-brand-400"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={scrollNext}
                            aria-label="Siguiente testimonio"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-ink transition-colors hover:bg-brand-400 hover:border-brand-400"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                <div className="mt-10 overflow-hidden" ref={emblaRef}>
                    <div className="-ml-4 flex">
                        {testimonios.map((t) => (
                            <div
                                key={t.nombre}
                                className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                            >
                                <article className="flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm">
                                    <Quote className="h-8 w-8 text-brand-400" />
                                    <p className="mt-4 flex-1 text-muted">{t.texto}</p>
                                    <div className="mt-6 flex items-center gap-3">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display font-bold text-brand-400">
                                            {t.iniciales}
                                        </span>
                                        <div>
                                            <p className="font-semibold">{t.nombre}</p>
                                            <p className="text-sm text-muted">{t.servicio}</p>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className="h-4 w-4 fill-brand-400 text-brand-400"
                                            />
                                        ))}
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}