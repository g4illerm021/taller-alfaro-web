import type { Metadata } from "next";
import { negocio } from "@/data/negocio";
import { preciosCarwash } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Preguntas frecuentes",
    description: `Resolvemos las dudas más comunes sobre los servicios del ${negocio.nombre} en ${negocio.direccion.ciudad}: aceite, carwash, horarios y más.`,
    alternates: { canonical: "/preguntas-frecuentes/" },
};

const faqs = [
    {
        pregunta: "¿Cuánto cuesta el cambio de aceite?",
        respuesta: "La mano de obra es gratis si compras el aceite en nuestro local. Si ya traes tu propio aceite, la mano de obra cuesta $10. El precio del aceite depende de la marca y del tipo de vehículo.",
    },
    {
        pregunta: "¿Cuánto cuesta el carwash?",
        respuesta: `El lavado y aspirado va desde $${preciosCarwash[preciosCarwash.length - 1].precio.toFixed(2)}. Sedán $${preciosCarwash[0].precio.toFixed(2)}, camioneta $${preciosCarwash[1].precio.toFixed(2)}, pick up $${preciosCarwash[2].precio.toFixed(2)}, microbús $${preciosCarwash[3].precio.toFixed(2)} y motocicleta $${preciosCarwash[4].precio.toFixed(2)}.`,
    },
    {
        pregunta: "¿Atienden los domingos?",
        respuesta: `Sí. Nuestro horario es: ${negocio.horarioTexto}.`,
    },
    {
        pregunta: "¿Dónde están ubicados?",
        respuesta: `Estamos en ${negocio.direccion.calle}, ${negocio.direccion.ciudad}. Puedes ver la ubicación exacta en Google Maps.`,
    },
    {
        pregunta: "¿Cómo puedo cotizar una reparación de escape o enderezado?",
        respuesta: "El precio de escapes, radiadores y enderezado/pintura varía mucho según el daño. Escríbenos por WhatsApp con una foto del daño y te cotizamos sin compromiso.",
    },
    {
        pregunta: "¿Atienden por orden de llegada?",
        respuesta: "Sí, atendemos por orden de llegada. En enderezado y pintura trabajamos tu vehículo con dos personas a la vez para terminar más rápido.",
    },
    {
        pregunta: "¿Qué tipos de vehículos atienden?",
        respuesta: "Atendemos sedán, camioneta, pick up, microbús y motocicleta. Si tienes otro tipo de vehículo, escríbenos y te confirmamos.",
    },
];

export default function PreguntasFrecuentesPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, tengo una pregunta sobre el taller"
    )}`;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.pregunta,
            acceptedAnswer: {
                "@type": "Answer",
                text: f.respuesta,
            },
        })),
    };

    return (
        <main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Hero */}
            <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#facc15_25%,#facc15_50%,transparent_50%,transparent_75%,#facc15_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">
                            Preguntas <span className="text-brand-400">Frecuentes</span>
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
                            Resolvemos las dudas más comunes. Si no encuentras tu respuesta, escríbenos por WhatsApp.
                        </p>
                    </AnimateOnScroll>
                </Container>
            </section>

            {/* FAQs */}
            <section className="bg-surface py-20 sm:py-28">
                <Container>
                    <div className="mx-auto max-w-3xl space-y-4">
                        {faqs.map((f, i) => (
                            <AnimateOnScroll key={i} delay={i * 0.05}>
                                <details className="group rounded-2xl bg-white p-6 shadow-sm open:shadow-md transition-all">
                                    <summary className="flex cursor-pointer items-center justify-between font-display font-semibold text-ink">
                                        {f.pregunta}
                                        <span className="ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-brand-600 transition-transform group-open:rotate-45 group-open:bg-brand-400 group-open:text-ink">
                                            +
                                        </span>
                                    </summary>
                                    <p className="mt-4 text-muted leading-relaxed">{f.respuesta}</p>
                                </details>
                            </AnimateOnScroll>
                        ))}
                    </div>
                </Container>
            </section>

            {/* CTA Final */}
            <section className="relative overflow-hidden bg-brand-400 py-20">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,#0a0a0a_25%,#0a0a0a_50%,transparent_50%,transparent_75%,#0a0a0a_75%)] bg-[length:40px_40px]" />
                </div>
                <Container className="relative text-center">
                    <AnimateOnScroll>
                        <h2 className="font-display text-3xl font-extrabold text-ink">
                            ¿Tienes otra pregunta?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-ink/80">
                            Escríbenos por WhatsApp y te respondemos lo antes posible.
                        </p>
                        <Button
                            href={whatsappUrl}
                            externo
                            variante="secondary"
                            tamano="lg"
                            className="mt-6 !bg-ink !text-white !border-ink hover:!bg-white hover:!text-ink"
                        >
                            <MessageCircle className="h-5 w-5" />
                            Preguntar por WhatsApp
                        </Button>
                    </AnimateOnScroll>
                </Container>
            </section>
        </main>
    );
}