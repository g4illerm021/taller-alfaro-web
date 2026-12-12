import { negocio } from "@/data/negocio";

type Props = {
  variante?: "claro" | "oscuro";
};

/**
 * Emblema minimalista de Taller y Lubricentro Alfaro.
 */
export function LogoIcon({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#dc2626" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 9.5L29.8 30H25.2L23.6 25.8H16.4L14.8 30H10.2L20 9.5ZM20 16.2L17.6 22.2H22.4L20 16.2Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function Logo({ variante = "claro" }: Props) {
  const esOscuro = variante === "oscuro";

  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoIcon className="h-9 w-9 flex-shrink-0" />
      <span
        className={`font-display text-base font-extrabold leading-tight tracking-tight sm:text-lg ${
          esOscuro ? "text-white" : "text-ink"
        }`}
      >
        {negocio.nombre}
      </span>
    </span>
  );
}
