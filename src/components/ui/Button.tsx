import Link from "next/link";
import type { ReactNode } from "react";

type Variante = "primary" | "secondary" | "whatsapp" | "ghost";
type Tamano = "sm" | "md" | "lg";

type Props = {
    children: ReactNode;
    variante?: Variante;
    tamano?: Tamano;
    href?: string;
    externo?: boolean;
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit";
    ariaLabel?: string;
};

const clasesVariante: Record<Variante, string> = {
    primary:
        "bg-brand-600 text-white hover:bg-brand-700 focus-visible:outline-brand-800 font-semibold shadow-sm",
    secondary:
        "border-2 border-ink text-ink hover:bg-ink hover:text-white font-semibold",
    whatsapp:
        "bg-green-600 text-white hover:bg-green-700 focus-visible:outline-green-800 font-semibold shadow-sm",
    ghost: "text-ink hover:bg-slate-100 font-medium",
};

const clasesTamano: Record<Tamano, string> = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
};

export function Button({
    children,
    variante = "primary",
    tamano = "md",
    href,
    externo = false,
    className = "",
    onClick,
    type = "button",
    ariaLabel,
}: Props) {
    const clases = `inline-flex items-center justify-center gap-2 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${clasesVariante[variante]} ${clasesTamano[tamano]} ${className}`;

    if (href) {
        if (externo) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={clases}
                    aria-label={ariaLabel}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} className={clases} aria-label={ariaLabel}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            className={clases}
            aria-label={ariaLabel}
        >
            {children}
        </button>
    );
}