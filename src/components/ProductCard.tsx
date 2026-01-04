import { Check, X, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { getBadgeConfig, getTypeLabel } from '../lib/product-utils';
import type { ProductWithReview } from '../types/database';

interface ProductCardProps {
  product: ProductWithReview;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function ProductCard({ product, isExpanded, onToggleExpand }: ProductCardProps) {
  const badgeConfig = product.review?.badge ? getBadgeConfig(product.review.badge) : null;
  const pros = product.review?.pros || [];
  const cons = product.review?.cons || [];

  return (
    <Card className="p-4 hover-elevate" data-testid={`card-product-${product.id}`}>
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 bg-muted rounded-md flex items-center justify-center overflow-hidden">
            {product.image_url ? (
              <img 
                src={product.image_url} 
                alt={product.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <span className="text-2xl text-muted-foreground">
                {product.brand.charAt(0)}
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h3 className="font-semibold text-foreground line-clamp-1" data-testid={`text-product-name-${product.id}`}>
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">{product.brand}</p>
            </div>
            {badgeConfig && (
              <Badge className={`gap-1 ${badgeConfig.className}`}>
                {badgeConfig.label}
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="outline" className="text-xs">SPF {product.spf_level}</Badge>
            <Badge variant="outline" className="text-xs">{getTypeLabel(product.type)}</Badge>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Pro</p>
              <ul className="space-y-0.5">
                {pros.slice(0, 2).map((pro, i) => (
                  <li key={i} className="flex items-start gap-1 text-xs">
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Contro</p>
              <ul className="space-y-0.5">
                {cons.slice(0, 2).map((con, i) => (
                  <li key={i} className="flex items-start gap-1 text-xs">
                    <X className="h-3 w-3 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border gap-2 flex-wrap">
        <div>
          <span className="text-xl font-bold text-foreground" data-testid={`text-price-${product.id}`}>
            {product.current_price ? `€${product.current_price.toFixed(2)}` : 'Prezzo non disponibile'}
          </span>
          {product.current_price && (
            <span className="text-xs text-muted-foreground ml-1">{product.price_range}</span>
          )}
        </div>
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onToggleExpand}
            className="gap-1"
            data-testid={`button-details-${product.id}`}
          >
            Dettagli
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          {product.affiliate_url && (
            <Button size="sm" asChild>
              <a 
                href={product.affiliate_url} 
                target="_blank" 
                rel="noopener noreferrer nofollow"
                className="gap-1"
                data-testid={`link-buy-${product.id}`}
              >
                Acquista
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
