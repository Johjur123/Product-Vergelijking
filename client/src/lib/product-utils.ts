import type { BadgeType, ProductType } from "@shared/schema";
import { Star, Coins, Leaf } from "lucide-react";

export function getBadgeConfig(badge: BadgeType) {
  switch (badge) {
    case "best_quality":
      return { 
        label: "Miglior qualità", 
        icon: Star, 
        className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300" 
      };
    case "best_price":
      return { 
        label: "Miglior prezzo", 
        icon: Coins, 
        className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300" 
      };
    case "sensitive_skin":
      return { 
        label: "Pelli sensibili", 
        icon: Leaf, 
        className: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300" 
      };
  }
}

export function getTypeLabel(type: ProductType): string {
  switch (type) {
    case "mineral":
      return "Minerale";
    case "chemical":
      return "Chimico";
    case "hybrid":
      return "Ibrido";
    default:
      return type;
  }
}
