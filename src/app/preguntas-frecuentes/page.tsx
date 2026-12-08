import type { Metadata } from "next";
import { negocio } from "@/data/negocio";
import { preciosCarwash, politicaAceite } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MessageCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Preguntas frecuentes",
    description: `Resolvemos las dudas más comunes sobre los servicios del ${negocio.nombre} en ${negocio.direccion.ciudad}: aceite, carwash, horarios y más.`,
    alternates: { canonical: "/preguntas-frecuentes/" },
};

const faqs = [
    {
        pregunta: "¿Cuánto cuesta el cambio de aceite?",
        respuesta:
            "La mano de obra es gratis si compras el aceite en nuestro local. Si ya traes tu propio aceite, la mano de obra cuesta $10. El precio del aceite depende de la marca y del tipo de vehículo.",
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
        respuesta: `Estamos en ${negocio.direccion.calle}, ${negocio.direccion.ciudad}. Puedes ver la ubicación exacta en Google Maps: ${negocio.mapa}`,
    },
    {
        pregunta: "¿Cómo puedo cotizar una reparación de escape o enderezado?",
        respuesta:
            "El precio de escapes, radiadores y enderezado/pintura varía mucho según el daño. Escríbenos por WhatsApp con una foto del daño y te cotizamos sin compromiso.",
    },
    {
        pregunta: "¿Atienden por orden de llegada?",
        respuesta:
            "Sí, atendemos por orden de llegada. En enderezado y pintura trabajamos tu vehículo con dos personas a la vez para terminar más rápido.",
    },
    {
        pregunta: "¿Qué tipos de vehículos atienden?",
        respuesta:
            "Atendemos sedán, camioneta, pick up, microbús y motocicleta. Si tienes otro tipo de vehículo, escríbenos y te confirmamos.",
    },
];

export default function PreguntasFrecuentesPage() {
    const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
        "Hola, tengo una pregunta sobre el taller"
    )}`;

    // JSON-LD FAQPage (Google lo usa para resultados enriquecidos)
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
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <Container className="py-12 sm:py-16">
                <div className="max-w-3xl">
                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Preguntas frecuentes
                    </h1>
                    <p className="mt-3 text-lg text-muted">
                        Resolvemos las dudas más comunes. Si no encuentras tu respuesta,
                        escríbenos por WhatsApp.
                    </p>
                </div>

                <div className="mt-10 max-w-3xl space-y-4">
                    {faqs.map((f, i) => (
                        <details
                            key={i}
                            className="group rounded-xl border border-slate-200 p-5 open:shadow-md"
                        >
                            <summary className="flex cursor-pointer items-center justify-between font-semibold">
                                {f.pregunta}
                                <span className="ml-4 text-brand-600 transition-transform group-open:rotate-45">
                                    +
                                </span>
                            </summary>
                            <p className="mt-3 text-muted">{f.respuesta}</p>
                        </details>
                    ))}
                </div>

                <div className="mt-12 max-w-3xl rounded-xl bg-ink p-8 text-center text-white">
                    <h2 className="text-2xl font-bold">¿Tienes otra pregunta?</h2>
                    <p className="mt-2 text-slate-300">
                        Escríbenos por WhatsApp y te respondemos lo antes posible.
                    </p>
                    <Button
                        href={whatsappUrl}
                        externo
                        variante="whatsapp"
                        tamano="lg"
                        className="mt-6"
                    >
                        <MessageCircle className="h-5 w-5" />
                        Preguntar por WhatsApp
                    </Button>
                </div>
            </Container>
        </>
    );
}