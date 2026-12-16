import { BedDouble, Building2, Dumbbell, Headset, Pill, Shirt, Ship, Sparkles, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { IndustryIcon as IndustryIconName } from "@/lib/data/industries";

const icons: Record<IndustryIconName, LucideIcon> = {
  fitness: Dumbbell,
  fashion: Shirt,
  services: Headset,
  trade: Ship,
  property: Building2,
  textiles: BedDouble,
  nutrition: Pill,
  food: UtensilsCrossed,
  beauty: Sparkles,
};

/** Neutral dimensional industry symbol. No client logos or brand identities. */
export function IndustryIcon({ name, size = 24, className = "dim-orb" }: { name: IndustryIconName; size?: number; className?: string }) {
  const Icon = icons[name];
  return <span className={`industry-icon ${className}`} data-icon={name} aria-hidden="true"><Icon size={size} /></span>;
}
