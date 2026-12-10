import type { Metadata } from "next";
import { Camera, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
    title: "Galería",
    description: `Galería de trabajos del ${negocio.nombre} en ${negocio.direccion.ciudad}. Muy pronto fotos reales de nuestros servicios.`,
    alternates: { canonical: "/galeria/" },
};

export default function GaleriaPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, quiero ver trabajos del taller"
    )}`;

    return (
        <main>
            {/* Hero */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                            Nuestra <span className="text-brand-400">Galería</span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                            Muy pronto compartiremos fotos reales de nuestros trabajos de aceite, escape, enderezado y pintura, y carwash.
                        </p>
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* Placeholder */}
            <section className="bg-surface py-20 sm:py-28">
                <Container>
                    <AnimateOnScroll>
                        <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
                            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                                <Camera className="h-10 w-10" />
                            </span>
                            <h2 className="mt-6 font-display text-2xl font-bold">Fotos en camino</h2>
                            <p className="mx-auto mt-3 max-w-md text-muted">
                                Estamos preparando las fotos de nuestros trabajos. Mientras tanto, escríbenos por WhatsApp y te mostramos ejemplos de lo que hacemos.
                            </p>
                            <Button href={whatsappUrl} externo variante="primary" tamano="lg" className="mt-8">
                                <MessageCircle className="h-5 w-5" />
                                Pedir fotos por WhatsApp
                            </Button>
                        </div>
                    </AnimateOnScroll>
                </Container>
            </section>
        </main>
    );
}