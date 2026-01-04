import { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import type { FilterState } from '../types/database';

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  productCount: number;
}

const SPF_OPTIONS = ['30', '50', '50+'];
const TYPE_OPTIONS = [
  { value: 'mineral', label: 'Minerale' },
  { value: 'chemical', label: 'Chimico' },
  { value: 'hybrid', label: 'Ibrido' },
];
const USE_CASE_OPTIONS = [
  { value: 'viso', label: 'Viso' },
  { value: 'corpo', label: 'Corpo' },
  { value: 'bambini', label: 'Bambini' },
  { value: 'sport', label: 'Sport' },
];
const PRICE_OPTIONS = ['€', '€€', '€€€'];

export function FilterPanel({ filters, onChange, productCount }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  const hasActiveFilters = 
    filters.spf.length > 0 || 
    filters.type.length > 0 || 
    filters.useCase.length > 0 || 
    filters.priceRange.length > 0;

  const toggleFilter = (category: keyof FilterState, value: string) => {
    const current = filters[category];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    onChange({ ...filters, [category]: updated });
  };

  const resetFilters = () => {
    onChange({ spf: [], type: [], useCase: [], priceRange: [] });
  };

  const FilterButton = ({ 
    isActive, 
    onClick, 
    children,
    testId 
  }: { 
    isActive: boolean; 
    onClick: () => void; 
    children: React.ReactNode;
    testId: string;
  }) => (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
        isActive
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-background border-border hover:bg-muted'
      }`}
      data-testid={testId}
    >
      {children}
    </button>
  );

  return (
    <div className="mb-8">
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between gap-2"
          data-testid="button-toggle-filters"
        >
          <span className="flex items-center gap-2">
            Filtri
            {hasActiveFilters && (
              <Badge variant="secondary" className="text-xs px-2 py-0.5">
                {filters.spf.length + filters.type.length + filters.useCase.length + filters.priceRange.length} attivi
              </Badge>
            )}
          </span>
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </Button>
      </div>

      <div className={`${isOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="bg-card border border-border rounded-md p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-medium text-foreground">Filtra per:</span>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="gap-1 text-muted-foreground"
                data-testid="button-reset-filters"
              >
                <X className="h-3 w-3" />
                Reset filtri
              </Button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">SPF</label>
              <div className="flex flex-wrap gap-2">
                {SPF_OPTIONS.map(spf => (
                  <FilterButton
                    key={spf}
                    isActive={filters.spf.includes(spf)}
                    onClick={() => toggleFilter('spf', spf)}
                    testId={`filter-spf-${spf}`}
                  >
                    {spf}
                  </FilterButton>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Tipo</label>
              <div className="flex flex-wrap gap-2">
                {TYPE_OPTIONS.map(type => (
                  <FilterButton
                    key={type.value}
                    isActive={filters.type.includes(type.value)}
                    onClick={() => toggleFilter('type', type.value)}
                    testId={`filter-type-${type.value}`}
                  >
                    {type.label}
                  </FilterButton>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Uso</label>
              <div className="flex flex-wrap gap-2">
                {USE_CASE_OPTIONS.map(useCase => (
                  <FilterButton
                    key={useCase.value}
                    isActive={filters.useCase.includes(useCase.value)}
                    onClick={() => toggleFilter('useCase', useCase.value)}
                    testId={`filter-use-${useCase.value}`}
                  >
                    {useCase.label}
                  </FilterButton>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-2 block">Prezzo</label>
              <div className="flex flex-wrap gap-2">
                {PRICE_OPTIONS.map(price => (
                  <FilterButton
                    key={price}
                    isActive={filters.priceRange.includes(price)}
                    onClick={() => toggleFilter('priceRange', price)}
                    testId={`filter-price-${price.length}`}
                  >
                    {price}
                  </FilterButton>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
