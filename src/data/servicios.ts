/**
 * Los 4 servicios del taller + precios y políticas reales.
 * Cada servicio genera una página en /servicios/[slug]/.
 * Textos basados en el material real del taller (Fase 1).
 */
export type Servicio = {
  slug: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  metaTitle: string;
  metaDescription: string;
  icono: string;
  imagen: string;
  imagenAlt: string;
  incluye: string[];
  precioFijo: boolean;
  notaPrecio?: string;
};

export const servicios: Servicio[] = [
  {
    slug: "cambio-de-aceite",
    nombre: "Cambio de aceite y filtro",
    nombreCorto: "Aceite",
    descripcion:
      "Cambio de aceite con mano de obra gratis si compras el aceite en nuestro local. Si traes tu propio aceite, la mano de obra cuesta $10.",
    metaTitle: "Cambio de aceite en Apopa, San Salvador | Taller Alfaro",
    metaDescription:
      "Cambio de aceite en Apopa, San Salvador. Mano de obra gratis si compras el aceite aquí. Si traes tu aceite, $10 de mano de obra. Cotiza por WhatsApp.",
    icono: "Droplet",
    imagen: "/images/servicios/cambio-de-aceite.jpg",
    imagenAlt: "Cambio de aceite y filtro de motor en lubricentro",
    incluye: [
      "Mano de obra gratis si compras el aceite en el local",
      "Mano de obra de $10 si traes tu propio aceite",
      "Atención de lunes a domingo",
    ],
    precioFijo: false,
    notaPrecio: "Mano de obra: $0 (comprando el aceite aquí) · $10 (si traes tu aceite)",
  },
  {
    slug: "reparacion-de-escape",
    nombre: "Reparación de escape y radiador",
    nombreCorto: "Escape y radiador",
    descripcion:
      "Reparación de escapes y radiadores. El precio depende del daño, del tamaño del tubo necesario y del estado del radiador.",
    metaTitle: "Reparación de escape y radiador en Apopa, San Salvador | Taller Alfaro",
    metaDescription:
      "Reparación de escape y radiador en Apopa, San Salvador. Cotizamos según el daño. Escríbenos por WhatsApp en Taller y Lubricentro Alfaro.",
    icono: "Wrench",
    imagen: "/images/servicios/reparacion-de-escape.jpg",
    imagenAlt: "Mecánico inspeccionando y reparando escape y radiador de vehículo",
    incluye: [
      "Diagnóstico del escape o radiador",
      "Reparación según el daño",
      "Cambio de tubo si es necesario",
      "Cotización por WhatsApp",
    ],
    precioFijo: false,
    notaPrecio: "Precio variable según el daño. Cotiza por WhatsApp.",
  },
  {
    slug: "enderezado-y-pintura",
    nombre: "Enderezado y pintura",
    nombreCorto: "Enderezado y pintura",
    descripcion:
      "Atendemos por orden de llegada con acabado profesional. El precio depende del golpe y de la cantidad de pintura.",
    metaTitle: "Enderezado y pintura en Apopa, San Salvador | Taller Alfaro",
    metaDescription:
      "Enderezado y pintura en Apopa, San Salvador. Atendemos por orden de llegada. Cotiza por WhatsApp en Taller y Lubricentro Alfaro.",
    icono: "Paintbrush",
    imagen: "/images/servicios/enderezado-y-pintura.jpg",
    imagenAlt: "Aplicación de pintura automotriz profesional en taller",
    incluye: [
      "Atención por orden de llegada",
      "Evaluación detallada del golpe y acabado",
      "Enderezado y pintura según el daño",
      "Cotización por WhatsApp",
    ],
    precioFijo: false,
    notaPrecio: "Precio variable según el golpe y la pintura. Cotiza por WhatsApp.",
  },
  {
    slug: "carwash",
    nombre: "Carwash (lavado y aspirado)",
    nombreCorto: "Carwash",
    descripcion:
      "Lavado y aspirado para todo tipo de vehículo: sedán, camioneta, pick up, microbús y motocicleta. Desde $3.50.",
    metaTitle: "Carwash en Apopa, San Salvador | Taller Alfaro",
    metaDescription:
      "Carwash en Apopa, San Salvador. Lavado y aspirado desde $3.50. Sedán $4, camioneta $6, pick up $7, microbús $5, motocicleta $3.50.",
    icono: "Sparkles",
    imagen: "/images/servicios/carwash.jpg",
    imagenAlt: "Lavado de vehículo con espuma y agua a presión en área de carwash",
    incluye: [
      "Lavado exterior",
      "Aspirado interior",
      "Atención de lunes a domingo",
    ],
    precioFijo: true,
    notaPrecio: "Desde $3.50 según el tipo de vehículo",
  },
];

/**
 * Tabla de precios del carwash (lavado y aspirado).
 */
export const preciosCarwash = [
  { vehiculo: "Sedán", precio: 4.0 },
  { vehiculo: "Camioneta", precio: 6.0 },
  { vehiculo: "Pick up", precio: 7.0 },
  { vehiculo: "Microbús", precio: 5.0 },
  { vehiculo: "Motocicleta", precio: 3.5 },
] as const;

/**
 * Política de mano de obra del cambio de aceite.
 */
export const politicaAceite = {
  manoDeObraSiCompraAceiteEnElLocal: 0,
  manoDeObraSiTraeSuAceite: 10,
} as const;

/**
 * Devuelve un servicio por su slug, o undefined si no existe.
 */
export function getServicio(slug: string): Servicio | undefined {
  return servicios.find((s) => s.slug === slug);
}