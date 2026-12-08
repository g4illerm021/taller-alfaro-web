import Link from "next/link";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(
    "Hola, quiero cotizar un servicio en Taller Alfaro"
  )}`;
  const telUrl = `tel:${negocio.telefono.replace(/\s/g, "")}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${negocio.nombre}, ${negocio.direccion.calle}, ${negocio.direccion.ciudad}`
  )}`;

  return (
    <main className="min-h-screen bg-paper text-ink">
      {/* Hero */}
      <section className="bg-brand-600 text-white">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:py-24">
          <h1 className="text-3xl font-bold sm:text-5xl">
            {negocio.nombre}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-brand-50 sm:text-xl">
            Taller mecánico y lubricentro en {negocio.areaServicio}.
            Cambio de aceite, escape, enderezado y pintura, y carwash.
          </p>
          <p className="mt-2 text-brand-100">
            {negocio.horarioTexto}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-brand-700 shadow hover:bg-brand-50"
            >
              Cotiza por WhatsApp
            </a>
            <a
              href={telUrl}
              className="inline-flex items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-brand-700"
            >
              Llamar {negocio.telefono}
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white px-6 py-3 text-base font-semibold text-white hover:bg-white hover:text-brand-700"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">Nuestros servicios</h2>
        <p className="mt-2 text-muted">
          Cuatro áreas para cuidar tu vehículo en un solo lugar.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {servicios.map((s) => (
            <article
              key={s.slug}
              className="rounded-lg border border-slate-200 p-6 hover:border-brand-500 hover:shadow-md"
            >
              <h3 className="text-xl font-semibold">{s.nombre}</h3>
              <p className="mt-2 text-muted">{s.descripcion}</p>
              <Link
                href={`/servicios/${s.slug}/`}
                className="mt-4 inline-block font-semibold text-brand-600 hover:text-brand-700"
              >
                Ver más →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Contacto rápido */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-2xl font-bold sm:text-3xl">Visítanos</h2>
          <p className="mt-2 text-muted">
            {negocio.direccion.calle}, {negocio.direccion.ciudad}
          </p>
          <p className="mt-1 text-muted">{negocio.horarioTexto}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700"
            >
              Escribir por WhatsApp
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 font-semibold text-ink hover:bg-slate-100"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}