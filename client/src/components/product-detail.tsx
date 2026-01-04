import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, XCircle, FlaskConical, AlertTriangle, ExternalLink } from "lucide-react";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  return (
    <Card className="p-6 mt-4 border-l-4 border-l-primary" data-testid={`detail-product-${product.id}`}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Heart className="h-4 w-4 text-primary" />
              <h4 className="font-semibold text-foreground">Perché ci piace</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.whyWeLikeIt}
            </p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="h-4 w-4 text-muted-foreground" />
              <h4 className="font-semibold text-foreground">Quando NON è adatto</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.whenNotSuitable}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FlaskConical className="h-4 w-4 text-muted-foreground" />
              <h4 className="font-semibold text-foreground">Ingredienti rilevanti</h4>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.keyIngredients.map((ingredient, i) => (
                <Badge key={i} variant="secondary" className="text-xs">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          {product.warnings && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <h4 className="font-semibold text-foreground">Avvertenze</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.warnings}
              </p>
              {product.sourceUrl && (
                <a 
                  href={product.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2"
                  data-testid={`link-source-${product.id}`}
                >
                  Vedi fonte
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
