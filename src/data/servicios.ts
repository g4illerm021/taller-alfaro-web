/**
 * Los 4 servicios del taller.
 * Cada uno genera una página en /servicios/[slug]/ con su propia metadata SEO.
 * Los textos son de ejemplo; se reemplazan por los reales del taller (Fase 1).
 */
export type Servicio = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  metaTitle: string;
  metaDescription: string;
  icono: string; // nombre del icono Lucide (se usará después)
  incluye: string[];
  precioFijo: boolean; // true solo para carwash
  precioDesde?: string; // solo si precioFijo es true
};

export const servicios: Servicio[] = [
  {
    slug: "cambio-de-aceite",
    nombre: "Cambio de aceite y filtro",
    nombreCorto: "Aceite",
    descripcion:
      "Cambio de aceite y filtro con productos de calidad para prolongar la vida de tu motor.",
    metaTitle: "Cambio de aceite en San Salvador | Taller Alfaro",
    metaDescription:
      "Cambio de aceite y filtro en San Salvador. Productos de calidad y servicio rápido. Cotiza por WhatsApp en Taller y Lubricentro Alfaro.",
    icono: "Droplet",
    incluye: [
      "Aceite de motor de calidad",
      "Filtro de aceite nuevo",
      "Revisión de niveles",
      "Recomendación de próximo cambio",
    ],
    precioFijo: false,
  },
  {
    slug: "reparacion-de-escape",
    nombre: "Reparación de escape y radiador",
    nombreCorto: "Escape y radiador",
    descripcion:
      "Reparación y mantenimiento de sistemas de escape y radiador para tu vehículo.",
    metaTitle: "Reparación de escape en San Salvador | Taller Alfaro",
    metaDescription:
      "Reparación de escape y radiador en San Salvador. Solucionamos fugas, ruidos y sobrecalentamiento. Cotiza por WhatsApp en Taller Alfaro.",
    icono: "Wrench",
    incluye: [
      "Diagnóstico del sistema de escape",
      "Reparación de fugas y ruidos",
      "Mantenimiento de radiador",
      "Revisión de mangueras y conexiones",
    ],
    precioFijo: false,
  },
  {
    slug: "enderezado-y-pintura",
    nombre: "Enderezado y pintura",
    nombreCorto: "Enderezado y pintura",
    descripcion:
      "Reparación de carrocería, enderezado y pintura para dejar tu vehículo como nuevo.",
    metaTitle: "Enderezado y pintura en San Salvador | Taller Alfaro",
    metaDescription:
      "Enderezado y pintura en San Salvador. Reparamos golpes, abolladuras y pintura automotriz. Cotiza por WhatsApp en Taller Alfaro.",
    icono: "Paintbrush",
    incluye: [
      "Evaluación del daño",
      "Enderezado de carrocería",
      "Pintura automotriz",
      "Acabado de calidad",
    ],
    precioFijo: false,
  },
  {
    slug: "carwash",
    nombre: "Carwash",
    nombreCorto: "Carwash",
    descripcion:
      "Lavado de vehículos con opciones de lavado básico, interior y encerado.",
    metaTitle: "Carwash en San Salvador | Taller Alfaro",
    metaDescription:
      "Carwash en San Salvador. Lavado básico, lavado interior y encerado. Precio fijo y servicio rápido en Taller y Lubricentro Alfaro.",
    icono: "Sparkles",
    incluye: [
      "Lavado básico exterior",
      "Lavado interior",
      "Encerado",
      "Aspirado",
    ],
    precioFijo: true,
    precioDesde: "desde $5", // ⚠️ COMPLETAR con el precio real
  },
];

/**
 * Devuelve un servicio por su slug, o undefined si no existe.
 */
export function getServicio(slug: string): Servicio | undefined {
  return servicios.find((s) => s.slug === slug);
}