import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { negocio } from "@/data/negocio";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(negocio.url),
  title: {
    default: `${negocio.nombre} | Taller mecánico en Apopa`,
    template: `%s | ${negocio.nombre}`,
  },
  description:
    "Taller y Lubricentro Alfaro en Apopa: cambio de aceite, reparación de escape y radiador, enderezado y pintura, y carwash. Cotiza por WhatsApp.",
  keywords: [
    "taller mecánico Apopa",
    "lubricentro Apopa",
    "cambio de aceite Apopa",
    "reparación de escape Apopa",
    "enderezado y pintura Apopa",
    "carwash Apopa",
  ],
  authors: [{ name: negocio.nombre }],
  openGraph: {
    type: "website",
    locale: "es_SV",
    url: negocio.url,
    siteName: negocio.nombre,
    title: `${negocio.nombre} | Taller mecánico en Apopa`,
    description:
      "Cambio de aceite, escape, enderezado y pintura, y carwash en Apopa. Cotiza por WhatsApp.",
    images: [
      {
        url: "/og-default.jpg",
        width: 1200,
        height: 675,
        alt: `${negocio.nombre} en Apopa`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${negocio.nombre} | Taller mecánico en Apopa`,
    description:
      "Cambio de aceite, escape, enderezado y pintura, y carwash en Apopa.",
    images: ["/og-default.jpg"],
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
    openingHours: negocio.horario.map((h) => h.schema),
    areaServed: negocio.areaServicio,
    sameAs: [
      negocio.redes.tiktok,
      negocio.redes.facebook,
      negocio.redes.instagram,
    ].filter(Boolean),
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
    <html
      lang="es-SV" className={`${inter.variable} ${poppins.variable}`} data-scroll-behavior="smooth">
      <head>
        <JsonLdNegocio />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}