import { useState } from "react";
import type { FilterState, SPFLevel, ProductType, UseCase, PriceRange } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue 
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Filter, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onReset: () => void;
}

const spfOptions: { value: SPFLevel; label: string }[] = [
  { value: "30", label: "SPF 30" },
  { value: "50", label: "SPF 50" },
  { value: "50+", label: "SPF 50+" },
];

const typeOptions: { value: ProductType; label: string }[] = [
  { value: "mineral", label: "Minerale" },
  { value: "chemical", label: "Chimico" },
  { value: "hybrid", label: "Ibrido" },
];

const useCaseOptions: { value: UseCase; label: string }[] = [
  { value: "bambini", label: "Bambini" },
  { value: "viso", label: "Viso" },
  { value: "sport", label: "Sport" },
  { value: "corpo", label: "Corpo" },
];

const priceRangeOptions: { value: PriceRange; label: string }[] = [
  { value: "€", label: "Economico (€)" },
  { value: "€€", label: "Medio (€€)" },
  { value: "€€€", label: "Premium (€€€)" },
];

export function FilterPanel({ filters, onFilterChange, onReset }: FilterPanelProps) {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const hasActiveFilters = Object.values(filters).some((v) => v !== null);

  const handleSPFChange = (value: string) => {
    onFilterChange({ ...filters, spf: value === "all" ? null : (value as SPFLevel) });
  };

  const handleTypeChange = (value: string) => {
    onFilterChange({ ...filters, type: value === "all" ? null : (value as ProductType) });
  };

  const handleUseCaseChange = (value: string) => {
    onFilterChange({ ...filters, useCase: value === "all" ? null : (value as UseCase) });
  };

  const handlePriceRangeChange = (value: string) => {
    onFilterChange({ ...filters, priceRange: value === "all" ? null : (value as PriceRange) });
  };

  const FilterContent = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">SPF</label>
        <Select 
          value={filters.spf || "all"} 
          onValueChange={handleSPFChange}
        >
          <SelectTrigger data-testid="select-spf">
            <SelectValue placeholder="Tutti gli SPF" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti gli SPF</SelectItem>
            {spfOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Tipo</label>
        <Select 
          value={filters.type || "all"} 
          onValueChange={handleTypeChange}
        >
          <SelectTrigger data-testid="select-type">
            <SelectValue placeholder="Tutti i tipi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti i tipi</SelectItem>
            {typeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Uso</label>
        <Select 
          value={filters.useCase || "all"} 
          onValueChange={handleUseCaseChange}
        >
          <SelectTrigger data-testid="select-use-case">
            <SelectValue placeholder="Tutti gli usi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti gli usi</SelectItem>
            {useCaseOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Prezzo</label>
        <Select 
          value={filters.priceRange || "all"} 
          onValueChange={handlePriceRangeChange}
        >
          <SelectTrigger data-testid="select-price-range">
            <SelectValue placeholder="Tutti i prezzi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tutti i prezzi</SelectItem>
            {priceRangeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <Card className="p-4">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <div className="flex items-center justify-between gap-4">
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                className="flex-1 justify-between gap-2"
                data-testid="button-toggle-filters"
              >
                <span className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filtri
                  {hasActiveFilters && (
                    <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                      {Object.values(filters).filter((v) => v !== null).length}
                    </span>
                  )}
                </span>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            </CollapsibleTrigger>
            {hasActiveFilters && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={onReset}
                className="gap-1.5 text-muted-foreground"
                data-testid="button-reset-filters"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            )}
          </div>
          <CollapsibleContent className="mt-4">
            <FilterContent />
          </CollapsibleContent>
        </Collapsible>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Filter className="h-4 w-4" />
          Filtra prodotti
        </div>
        {hasActiveFilters && (
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onReset}
            className="gap-1.5 text-muted-foreground"
            data-testid="button-reset-filters-desktop"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filtri
          </Button>
        )}
      </div>
      <FilterContent />
    </Card>
  );
}
