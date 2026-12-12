import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Props = {
  titulo: ReactNode;
  subtitulo?: string;
  centrado?: boolean;
  children?: ReactNode;
  topSlot?: ReactNode;
  compacto?: boolean;
  imagenFondo?: string;
};

/**
 * Encabezado oscuro reutilizable con imagen de fondo y velo oscuro para contraste.
 */
export function PageHero({
  titulo,
  subtitulo,
  centrado = true,
  children,
  topSlot,
  compacto = false,
  imagenFondo = "/og-default.jpg",
}: Props) {
  return (
    <section
      className={`relative overflow-hidden bg-ink text-white ${
        compacto ? "py-16 sm:py-24" : "py-20 sm:py-28"
      }`}
    >
      {/* Imagen de fondo con velo oscuro para garantizar legibilidad */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imagenFondo}
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/75 to-ink/95" />
      </div>

      <Container className={`relative ${centrado ? "text-center" : ""}`}>
        {topSlot}
        <h1
          className={`${
            topSlot ? "mt-6" : ""
          } font-display text-4xl font-extrabold sm:text-5xl`}
        >
          {titulo}
        </h1>
        {subtitulo && (
          <p
            className={`mt-4 max-w-2xl text-lg text-slate-200 ${
              centrado ? "mx-auto" : ""
            }`}
          >
            {subtitulo}
          </p>
        )}
        {children}
      </Container>
    </section>
  );
}
