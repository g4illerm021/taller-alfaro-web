import { MessageCircle, Phone, MapPin } from "lucide-react";
import { negocio } from "@/data/negocio";
import { getTelUrl, getWhatsappUrl } from "@/lib/contacto";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

type AccionSecundaria = "telefono" | "mapa" | "ninguna";

type Props = {
  titulo: string;
  subtitulo: string;
  textoWhatsapp?: string;
  mensajeWhatsapp?: string;
  accionSecundaria?: AccionSecundaria;
  compacto?: boolean;
};

/**
 * Banner de llamado a la acción con degradado vibrante de marca.
 */
export function CtaBanner({
  titulo,
  subtitulo,
  textoWhatsapp = "Cotiza por WhatsApp",
  mensajeWhatsapp,
  accionSecundaria = "telefono",
  compacto = false,
}: Props) {
  const whatsappUrl = getWhatsappUrl(mensajeWhatsapp);

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-600 to-brand-800 text-white ${
        compacto ? "py-16 sm:py-20" : "py-20 sm:py-28"
      }`}
    >
      <Container className="relative text-center">
        <AnimateOnScroll>
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
            {titulo}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/90">
            {subtitulo}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              href={whatsappUrl}
              externo
              variante="secondary"
              tamano="lg"
              className="!border-white !bg-white !text-ink hover:!border-ink hover:!bg-ink hover:!text-white"
            >
              <MessageCircle className="h-5 w-5" />
              {textoWhatsapp}
            </Button>

            {accionSecundaria === "telefono" && (
              <Button
                href={getTelUrl()}
                externo
                variante="secondary"
                tamano="lg"
                className="!border-white !text-white hover:!bg-white hover:!text-ink"
              >
                <Phone className="h-5 w-5" />
                Llamar {negocio.telefono}
              </Button>
            )}

            {accionSecundaria === "mapa" && (
              <Button
                href={negocio.mapa}
                externo
                variante="secondary"
                tamano="lg"
                className="!border-white !text-white hover:!bg-white hover:!text-ink"
              >
                <MapPin className="h-5 w-5" />
                Cómo llegar
              </Button>
            )}
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
