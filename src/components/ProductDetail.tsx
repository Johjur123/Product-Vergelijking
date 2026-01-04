import { AlertTriangle, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import type { ProductWithReview, ProductReview } from '../types/database';

interface ProductDetailProps {
  product: ProductWithReview;
  review: ProductReview;
}

export function ProductDetail({ product, review }: ProductDetailProps) {
  return (
    <Card 
      className="p-6 mt-2 border-l-4 border-l-primary" 
      data-testid={`detail-product-${product.id}`}
      id={`detail-product-${product.id}`}
    >
      <div className="grid md:grid-cols-2 gap-6">
        {review.why_we_like_it && (
          <div>
            <h4 className="font-semibold text-foreground mb-2">Perché ci piace</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {review.why_we_like_it}
            </p>
          </div>
        )}

        {review.when_not_suitable && (
          <div>
            <h4 className="font-semibold text-foreground mb-2">Quando non è adatto</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {review.when_not_suitable}
            </p>
          </div>
        )}
      </div>

      {review.key_ingredients && review.key_ingredients.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold text-foreground mb-2">Ingredienti chiave</h4>
          <div className="flex flex-wrap gap-2">
            {review.key_ingredients.map((ingredient, i) => (
              <Badge key={i} variant="secondary" className="text-xs">
                {ingredient}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {review.warnings && (
        <div className="mt-6 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-800 dark:text-amber-200 text-sm mb-1">Avvertenze</h4>
              <p className="text-xs text-amber-700 dark:text-amber-300">
                {review.warnings}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-muted-foreground">
          {review.source_url && (
            <a 
              href={review.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Fonte della ricerca
            </a>
          )}
          {review.reviewer && (
            <span className="ml-4">
              Recensito da: {review.reviewer}
            </span>
          )}
        </div>
        
        {product.affiliate_url && (
          <Button asChild>
            <a 
              href={product.affiliate_url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="gap-2"
              data-testid={`link-buy-detail-${product.id}`}
            >
              Acquista ora
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
    </Card>
  );
}
