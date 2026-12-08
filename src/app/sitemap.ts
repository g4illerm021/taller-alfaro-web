import type { MetadataRoute } from "next";
import { negocio } from "@/data/negocio";
import { servicios } from "@/data/servicios";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const fijas = [
        "",
        "/servicios",
        "/galeria",
        "/nosotros",
        "/contacto",
        "/preguntas-frecuentes",
    ];

    return [
        ...fijas.map((p) => ({
            url: `${negocio.url}${p}/`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: p === "" ? 1 : 0.8,
        })),
        ...servicios.map((s) => ({
            url: `${negocio.url}/servicios/${s.slug}/`,
            lastModified: new Date(),
            changeFrequency: "monthly" as const,
            priority: 0.7,
        })),
    ];
}