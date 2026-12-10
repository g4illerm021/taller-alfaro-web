/**
 * Fuente única de datos del negocio.
 * Header, footer, contacto y JSON-LD leen de aquí.
 * Los campos con "PENDIENTE" se completan cuando el taller los confirme.
 */
export const negocio = {
  nombre: "Taller y Lubricentro Alfaro",
  nombreCorto: "Taller Alfaro",
  url: "https://talleralfaro.com",
  telefono: "+503 79117006",
  whatsapp: "50379117006",
  email: "talleralfarokm12@gmail.com",
  direccion: {
    calle: "C.T.N. KM 12 1/2 NO. 5",
    ciudad: "Apopa 1116",
    pais: "SV",
  },
  horario: [
    {
      dias: "Lunes a sábado",
      desde: "8:00 AM",
      hasta: "5:30 PM",
      schema: "Mo-Sa 08:00-17:30",
    },
    {
      dias: "Domingos",
      desde: "8:00 AM",
      hasta: "12:00 PM",
      schema: "Su 08:00-12:00",
    },
  ],
  horarioTexto: "Lunes a sábado de 8:00 AM a 5:30 PM · Domingos de 8:00 AM a 12:00 PM",
  mapa: "https://share.google/sLIRlmY7CiqDVsTi0",
  redes: {
    tiktok: "https://www.tiktok.com/@talleralfarokm12",
    facebook: "", // PENDIENTE: si existe
    instagram: "", // PENDIENTE: si existe
  },
  areaServicio: "Apopa y área metropolitana de San Salvador",
  precioRango: "$$",
} as const;

export type Negocio = typeof negocio;