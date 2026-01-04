import type { Product } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { getBadgeConfig, getTypeLabel } from "@/lib/product-utils";

interface ProductCardProps {
  product: Product;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function ProductCard({ product, isExpanded, onToggleExpand }: ProductCardProps) {
  const badgeConfig = product.badge ? getBadgeConfig(product.badge) : null;

  return (
    <Card className="p-4 hover-elevate" data-testid={`card-product-${product.id}`}>
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <div 
            className="w-20 h-20 bg-muted rounded-md flex items-center justify-center overflow-hidden"
            data-testid={`img-product-${product.id}`}
          >
            {product.imageUrl ? (
              <img 
                src={product.imageUrl} 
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
              <p className="text-sm text-muted-foreground" data-testid={`text-product-brand-${product.id}`}>
                {product.brand}
              </p>
            </div>
            {badgeConfig && (
              <Badge 
                className={`gap-1 ${badgeConfig.className} no-default-hover-elevate no-default-active-elevate`}
                data-testid={`badge-product-${product.id}`}
              >
                <badgeConfig.icon className="h-3 w-3" />
                {badgeConfig.label}
              </Badge>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="outline" className="text-xs" data-testid={`badge-spf-${product.id}`}>
              SPF {product.spf}
            </Badge>
            <Badge variant="outline" className="text-xs" data-testid={`badge-type-${product.id}`}>
              {getTypeLabel(product.type)}
            </Badge>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div role="group" aria-label="Vantaggi del prodotto">
              <p className="text-xs text-muted-foreground mb-1" id={`pros-label-${product.id}`}>Pro</p>
              <ul className="space-y-0.5" aria-labelledby={`pros-label-${product.id}`}>
                {product.pros.slice(0, 2).map((pro, i) => (
                  <li key={i} className="flex items-start gap-1 text-xs">
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="line-clamp-1">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div role="group" aria-label="Svantaggi del prodotto">
              <p className="text-xs text-muted-foreground mb-1" id={`cons-label-${product.id}`}>Contro</p>
              <ul className="space-y-0.5" aria-labelledby={`cons-label-${product.id}`}>
                {product.cons.slice(0, 2).map((con, i) => (
                  <li key={i} className="flex items-start gap-1 text-xs">
                    <X className="h-3 w-3 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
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
            €{product.price.toFixed(2)}
          </span>
          <span className="text-xs text-muted-foreground ml-1">{product.priceRange}</span>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onToggleExpand}
            className="gap-1"
            data-testid={`button-details-${product.id}`}
            aria-expanded={isExpanded}
            aria-controls={`detail-product-${product.id}`}
          >
            Dettagli
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          <Button 
            size="sm"
            asChild
          >
            <a 
              href={product.affiliateUrl} 
              target="_blank" 
              rel="noopener noreferrer nofollow"
              className="gap-1"
              data-testid={`link-buy-${product.id}`}
            >
              Acquista
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}
