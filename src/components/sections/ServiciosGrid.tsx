import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicios } from "@/data/servicios";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

/**
 * Grilla reutilizable de tarjetas de servicios con su imagen y resumen de precios.
 */
export function ServiciosGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {servicios.map((s, i) => (
        <AnimateOnScroll key={s.slug} delay={i * 0.08}>
          <Link
            href={`/servicios/${s.slug}/`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.imagen}
                alt={s.imagenAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-md transition-transform duration-300 group-hover:scale-105">
                <ServiceIcon nombre={s.icono} className="h-6 w-6" />
              </span>
            </div>

            <div className="flex flex-1 flex-col p-7">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-bold text-ink">
                  {s.nombre}
                </h3>
                <ArrowRight className="mt-1 h-5 w-5 flex-shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-brand-600" />
              </div>

              <p className="mt-2 flex-1 text-muted">{s.descripcion}</p>

              {s.notaPrecio && (
                <p className="mt-4 inline-block self-start rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-800">
                  {s.notaPrecio}
                </p>
              )}
            </div>
          </Link>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
