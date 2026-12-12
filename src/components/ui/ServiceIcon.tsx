import { Droplet, Wrench, Paintbrush, Sparkles } from "lucide-react";

const iconos = {
  Droplet,
  Wrench,
  Paintbrush,
  Sparkles,
} as const;

export type IconoServicioNombre = keyof typeof iconos;

export function ServiceIcon({
  nombre,
  className = "h-7 w-7",
}: {
  nombre: string;
  className?: string;
}) {
  const Icono = iconos[nombre as IconoServicioNombre] ?? Wrench;
  return <Icono className={className} />;
}
