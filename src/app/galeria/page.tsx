import type { Metadata } from "next";
import { Camera, MessageCircle } from "lucide-react";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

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
        <Container className="py-12 sm:py-16">
            <div className="max-w-3xl">
                <h1 className="text-3xl font-bold sm:text-4xl">Galería</h1>
                <p className="mt-3 text-lg text-muted">
                    Muy pronto compartiremos fotos reales de nuestros trabajos de aceite,
                    escape, enderezado y pintura, y carwash.
                </p>
            </div>

            {/* Placeholder */}
            <div className="mt-12 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                    <Camera className="h-8 w-8" />
                </span>
                <h2 className="mt-6 text-xl font-semibold">Fotos en camino</h2>
                <p className="mx-auto mt-2 max-w-md text-muted">
                    Estamos preparando las fotos de nuestros trabajos. Mientras tanto,
                    escríbenos por WhatsApp y te mostramos ejemplos de lo que hacemos.
                </p>
                <Button
                    href={whatsappUrl}
                    externo
                    variante="whatsapp"
                    tamano="md"
                    className="mt-6"
                >
                    <MessageCircle className="h-5 w-5" />
                    Pedir fotos por WhatsApp
                </Button>
            </div>
        </Container>
    );
}