/**
 * Testimonios reales de clientes obtenidos de Google Business Profile.
 * Fuente: Perfil de Google del Taller y Lubricentro Alfaro.
 */
export type Testimonio = {
    nombre: string;
    texto: string;
    servicio: string;
    iniciales: string;
};

export const testimonios: Testimonio[] = [
    {
        nombre: "Memo",
        iniciales: "M",
        servicio: "Cliente de Google",
        texto: "Excelente servicio muy atentos.",
    },
    {
        nombre: "Guillermo Alfonso Ardón Alfaro",
        iniciales: "GA",
        servicio: "Lavado de vehículos",
        texto: "Buen servicio.",
    },
];