import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { negocio } from "@/data/negocio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(negocio.url),
  title: {
    default: `${negocio.nombre} | Taller mecánico en San Salvador`,
    template: `%s | ${negocio.nombre}`,
  },
  description:
    "Taller y Lubricentro Alfaro en San Salvador: cambio de aceite, reparación de escape y radiador, enderezado y pintura, y carwash. Cotiza por WhatsApp.",
  keywords: [
    "taller mecánico San Salvador",
    "lubricentro San Salvador",
    "cambio de aceite San Salvador",
    "reparación de escape San Salvador",
    "enderezado y pintura San Salvador",
    "carwash San Salvador",
  ],
  authors: [{ name: negocio.nombre }],
  openGraph: {
    type: "website",
    locale: "es_SV",
    url: negocio.url,
    siteName: negocio.nombre,
    title: `${negocio.nombre} | Taller mecánico en San Salvador`,
    description:
      "Cambio de aceite, escape, enderezado y pintura, y carwash en San Salvador. Cotiza por WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${negocio.nombre} | Taller mecánico en San Salvador`,
    description:
      "Cambio de aceite, escape, enderezado y pintura, y carwash en San Salvador.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

/**
 * JSON-LD de negocio local (AutoRepair).
 * Google lo lee para mostrar el negocio en resultados enriquecidos.
 */
function JsonLdNegocio() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: negocio.nombre,
    url: negocio.url,
    telephone: negocio.telefono,
    image: `${negocio.url}/og-default.jpg`,
    priceRange: negocio.precioRango,
    address: {
      "@type": "PostalAddress",
      streetAddress: negocio.direccion.calle,
      addressLocality: negocio.direccion.ciudad,
      addressCountry: negocio.direccion.pais,
    },
    openingHours: negocio.horarioCorto,
    areaServed: negocio.areaServicio,
    sameAs: [negocio.redes.facebook, negocio.redes.instagram].filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Cambio de aceite y filtro" },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Reparación de escape y radiador",
          },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Enderezado y pintura" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Carwash" },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-SV" className={inter.variable}>
      <head>
        <JsonLdNegocio />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}