import {
  BriefcaseBusiness,
  CloudCog,
  Code2,
  Gauge,
  Layers3,
  ServerCog,
  Sparkles,
  type LucideProps
} from "lucide-react";
import type { ComponentType } from "react";

export const iconMap = {
  Code2,
  Layers3,
  ServerCog,
  Gauge,
  CloudCog,
  Sparkles,
  BriefcaseBusiness
} as const;

export type IconName = keyof typeof iconMap;

export function getIcon(name: string) {
  return (iconMap[name as IconName] ?? BriefcaseBusiness) as ComponentType<LucideProps>;
}
