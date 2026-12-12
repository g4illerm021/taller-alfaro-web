import type { Metadata } from "next";
import { negocio } from "@/data/negocio";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import {
  GaleriaGrid,
  type FotoGaleria,
} from "@/components/sections/GaleriaGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Galería",
  description: `Conoce las áreas de servicio del ${negocio.nombre} en ${negocio.direccion.ciudad}: lubricentro, escape y radiador, enderezado y pintura, y carwash.`,
  alternates: { canonical: "/galeria/" },
};

const fotosGaleria: FotoGaleria[] = [
  {
    id: "taller-bahias",
    src: "/images/hero-taller.jpg",
    alt: "Área principal de servicio y elevador del taller",
    titulo: "Bahías de atención y elevador",
    categoria: "Instalaciones",
  },
  {
    id: "cambio-aceite",
    src: "/images/servicios/cambio-de-aceite.jpg",
    alt: "Servicio de cambio de aceite y filtro de motor",
    titulo: "Cambio de aceite y filtro",
    categoria: "Lubricentro",
  },
  {
    id: "escape-radiador",
    src: "/images/servicios/reparacion-de-escape.jpg",
    alt: "Inspección y reparación de escape y radiador bajo elevador",
    titulo: "Reparación de escape y radiador",
    categoria: "Escape y radiador",
  },
  {
    id: "enderezado-pintura",
    src: "/images/servicios/enderezado-y-pintura.jpg",
    alt: "Acabado automotriz en cabina de pintura",
    titulo: "Enderezado y pintura automotriz",
    categoria: "Enderezado y pintura",
  },
  {
    id: "carwash-espuma",
    src: "/images/servicios/carwash.jpg",
    alt: "Lavado exterior con espuma activa en bahía de carwash",
    titulo: "Lavado y aspirado completo",
    categoria: "Carwash",
  },
  {
    id: "herramienta-taller",
    src: "/og-default.jpg",
    alt: "Herramientas organizadas y vehículo terminado en el taller",
    titulo: "Equipo y detalle final",
    categoria: "Instalaciones",
  },
];

export default function GaleriaPage() {
  return (
    <>
      <PageHero
        titulo={
          <>
            Nuestra <span className="text-brand-400">Galería</span>
          </>
        }
        subtitulo="Explora nuestras cuatro áreas de trabajo y el equipamiento con el que atendemos tu vehículo."
        imagenFondo="/images/servicios/carwash.jpg"
      />

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <GaleriaGrid fotos={fotosGaleria} />
        </Container>
      </section>

      <CtaBanner
        titulo="¿Quieres ver más trabajos recientes?"
        subtitulo="Escríbenos por WhatsApp y te enviamos ejemplos del servicio que necesitas."
        textoWhatsapp="Pedir fotos por WhatsApp"
        mensajeWhatsapp="Hola, quiero ver trabajos recientes del taller"
        compacto
      />
    </>
  );
}
