"use client";

import { useState } from "react";
import { X } from "lucide-react";

export type FotoGaleria = {
  id: string;
  src: string;
  alt: string;
  titulo: string;
  categoria: string;
};

const categorias = [
  "Todos",
  "Instalaciones",
  "Lubricentro",
  "Escape y radiador",
  "Enderezado y pintura",
  "Carwash",
] as const;

export function GaleriaGrid({ fotos }: { fotos: FotoGaleria[] }) {
  const [categoriaActiva, setCategoriaActiva] = useState<string>("Todos");
  const [fotoActiva, setFotoActiva] = useState<FotoGaleria | null>(null);

  const filtradas =
    categoriaActiva === "Todos"
      ? fotos
      : fotos.filter((f) => f.categoria === categoriaActiva);

  return (
    <>
      {/* Filtros por área */}
      <div
        className="flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filtrar galería por área"
      >
        {categorias.map((cat) => {
          const activa = categoriaActiva === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoriaActiva(cat)}
              aria-pressed={activa}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activa
                  ? "bg-brand-600 text-white shadow-sm"
                  : "border border-slate-300 bg-white text-ink hover:border-brand-400 hover:bg-brand-50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grilla de fotos */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtradas.map((foto) => (
          <button
            key={foto.id}
            type="button"
            onClick={() => setFotoActiva(foto)}
            className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span className="inline-block rounded-md bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
                {foto.categoria}
              </span>
              <h2 className="mt-2 font-display text-lg font-bold text-ink">
                {foto.titulo}
              </h2>
            </div>
          </button>
        ))}
      </div>

      {/* Vista ampliada */}
      {fotoActiva && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={fotoActiva.titulo}
          onClick={() => setFotoActiva(null)}
        >
          <div
            className="relative max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFotoActiva(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/80 text-white hover:bg-ink"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={fotoActiva.src}
              alt={fotoActiva.alt}
              className="max-h-[75vh] w-full object-contain bg-ink"
            />
            <div className="p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                {fotoActiva.categoria}
              </span>
              <p className="mt-1 font-display text-xl font-bold text-ink">
                {fotoActiva.titulo}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
