import { negocio } from "@/data/negocio";

const MENSAJE_POR_DEFECTO =
  "Hola, quiero cotizar un servicio en Taller Alfaro";

/**
 * Construye el enlace de WhatsApp con un mensaje prellenado.
 */
export function getWhatsappUrl(mensaje: string = MENSAJE_POR_DEFECTO): string {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/**
 * Construye el enlace tel: sin espacios.
 */
export function getTelUrl(): string {
  return `tel:${negocio.telefono.replace(/\s/g, "")}`;
}

/**
 * Construye el enlace mailto:.
 */
export function getMailUrl(): string {
  return `mailto:${negocio.email}`;
}
