import type { ProductBadge, ProductType } from '../types/database';

export function getBadgeConfig(badge: ProductBadge) {
  switch (badge) {
    case 'best_quality':
      return {
        label: 'Miglior qualità',
        className: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
      };
    case 'best_price':
      return {
        label: 'Miglior prezzo',
        className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
      };
    case 'sensitive_skin':
      return {
        label: 'Pelli sensibili',
        className: 'bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300',
      };
  }
}

export function getTypeLabel(type: ProductType): string {
  switch (type) {
    case 'mineral':
      return 'Minerale';
    case 'chemical':
      return 'Chimico';
    case 'hybrid':
      return 'Ibrido';
    default:
      return type;
  }
}

export function getUseCaseLabel(useCase: string): string {
  const labels: Record<string, string> = {
    viso: 'Viso',
    corpo: 'Corpo',
    bambini: 'Bambini',
    sport: 'Sport',
  };
  return labels[useCase] || useCase;
}

export function createSlug(name: string, brand: string): string {
  return `${brand}-${name}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
