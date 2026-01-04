import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen, CheckCircle, Calendar, Shield } from "lucide-react";

interface HeroSectionProps {
  onScrollToComparison: () => void;
  onScrollToMethodology: () => void;
}

export function HeroSection({ onScrollToComparison, onScrollToMethodology }: HeroSectionProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-3xl mx-auto text-center">
        <h1 
          className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight"
          data-testid="text-main-title"
        >
          Le migliori creme solari del 2026
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-medium text-muted-foreground mt-2">
            (testate e confrontate)
          </span>
        </h1>

        <p 
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          data-testid="text-hero-description"
        >
          Abbiamo confrontato protezione, ingredienti, prezzo e facilità d'uso 
          per aiutarti a scegliere la crema solare più adatta alle tue esigenze.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Badge variant="secondary" className="px-3 py-1.5 text-sm gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" />
            Fonti citate
          </Badge>
          <Badge variant="secondary" className="px-3 py-1.5 text-sm gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            Aggiornato: gennaio 2026
          </Badge>
          <Badge variant="secondary" className="px-3 py-1.5 text-sm gap-1.5">
            <Shield className="h-3.5 w-3.5" />
            Nessuna affermazione medica
          </Badge>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            variant="default"
            size="lg"
            onClick={onScrollToComparison}
            className="gap-2"
            data-testid="button-go-to-comparison"
          >
            <Search className="h-4 w-4" />
            Vai al confronto
          </Button>
          <Button 
            variant="outline"
            size="lg"
            onClick={onScrollToMethodology}
            className="gap-2"
            data-testid="button-how-we-choose"
          >
            <BookOpen className="h-4 w-4" />
            Come scegliamo
          </Button>
        </div>
      </div>
    </section>
  );
}
