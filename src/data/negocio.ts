/**
 * Fuente única de datos del negocio.
 * Header, footer, contacto y JSON-LD leen de aquí.
 * Cuando el taller confirme sus datos reales, solo se edita este archivo.
 */
export const negocio = {
  nombre: "Taller y Lubricentro Alfaro",
  url: "https://talleralfaro.com", // ⚠️ COMPLETAR cuando se registre el dominio
  telefono: "+503 2222-2222", // ⚠️ COMPLETAR con el teléfono real
  whatsapp: "50377777777", // ⚠️ COMPLETAR: sin +, sin espacios, sin guiones
  direccion: {
    calle: "Troncal del norte", // ⚠️ COMPLETAR
    ciudad: "San Salvador",
    pais: "SV",
  },
  horario: "Lunes a sábado, 8:00 a.m. - 5:00 p.m.", // ⚠️ COMPLETAR
  horarioCorto: "Mo-Sa 08:00-17:00", // formato schema.org para JSON-LD
  redes: {
    facebook: "", // ⚠️ COMPLETAR
    instagram: "", // ⚠️ COMPLETAR
    tiktok: "", // ⚠️ COMPLETAR
  },
  areaServicio: "San Salvador",
  precioRango: "$$",
} as const;

/**
 * Tipo derivado del objeto negocio.
 * Útil para tipar componentes que reciben datos del negocio.
 */
export type Negocio = typeof negocio;