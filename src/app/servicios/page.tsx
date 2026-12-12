import type { Metadata } from "next";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ServiciosGrid } from "@/components/sections/ServiciosGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios del Taller y Lubricentro Alfaro en Apopa: cambio de aceite, reparación de escape y radiador, enderezado y pintura, y carwash.",
  alternates: { canonical: "/servicios/" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        titulo={
          <>
            Nuestros <span className="text-brand-400">Servicios</span>
          </>
        }
        subtitulo={`Cuatro áreas para cuidar tu vehículo en un solo lugar, en ${negocio.direccion.ciudad}.`}
      />

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <ServiciosGrid />
        </Container>
      </section>

      <CtaBanner
        titulo="¿No sabes cuál necesitas?"
        subtitulo="Escríbenos por WhatsApp y te asesoramos sin compromiso."
        compacto
      />
    </>
  );
}
