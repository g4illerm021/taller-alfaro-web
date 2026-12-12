import type { Metadata } from "next";
import { negocio } from "@/data/negocio";
import { preciosCarwash } from "@/data/servicios";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";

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
    respuesta: `Estamos en ${negocio.direccion.calle}, ${negocio.direccion.ciudad}. Puedes ver la ubicación exacta en Google Maps.`,
  },
  {
    pregunta:
      "¿Cómo puedo cotizar una reparación de escape o enderezado?",
    respuesta:
      "El precio de escapes, radiadores y enderezado/pintura varía mucho según el daño. Escríbenos por WhatsApp con una foto del daño y te cotizamos sin compromiso.",
  },
  {
    pregunta: "¿Atienden por orden de llegada?",
    respuesta:
      "Sí, atendemos por orden de llegada en todos nuestros servicios.",
  },
  {
    pregunta: "¿Qué tipos de vehículos atienden?",
    respuesta:
      "Atendemos sedán, camioneta, pick up, microbús y motocicleta. Si tienes otro tipo de vehículo, escríbenos y te confirmamos.",
  },
];

export default function PreguntasFrecuentesPage() {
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

      <PageHero
        titulo={
          <>
            Preguntas <span className="text-brand-400">Frecuentes</span>
          </>
        }
        subtitulo="Resolvemos las dudas más comunes. Si no encuentras tu respuesta, escríbenos por WhatsApp."
        imagenFondo="/images/servicios/cambio-de-aceite.jpg"
      />

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((f, i) => (
              <AnimateOnScroll key={f.pregunta} delay={i * 0.05}>
                <details className="group rounded-2xl bg-white p-6 shadow-sm transition-all open:shadow-md">
                  <summary className="flex cursor-pointer items-center justify-between font-display font-semibold text-ink">
                    {f.pregunta}
                    <span className="ml-4 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700 transition-transform group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-muted">
                    {f.respuesta}
                  </p>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        titulo="¿Tienes otra pregunta?"
        subtitulo="Escríbenos por WhatsApp y te respondemos lo antes posible."
        textoWhatsapp="Preguntar por WhatsApp"
        mensajeWhatsapp="Hola, tengo una pregunta sobre el taller"
        accionSecundaria="ninguna"
        compacto
      />
    </>
  );
}
