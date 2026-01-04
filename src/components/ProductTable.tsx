import { Check, X, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { getBadgeConfig, getTypeLabel } from '../lib/product-utils';
import type { ProductWithReview } from '../types/database';

interface ProductTableProps {
  products: ProductWithReview[];
  expandedProductId: string | null;
  onToggleExpand: (productId: string) => void;
}

export function ProductTable({ products, expandedProductId, onToggleExpand }: ProductTableProps) {
  return (
    <div className="border rounded-md overflow-hidden" data-testid="table-products">
      <table className="w-full">
        <thead>
          <tr className="bg-muted/50 border-b">
            <th className="text-left p-3 font-medium text-sm">Prodotto</th>
            <th className="text-center p-3 font-medium text-sm w-20">SPF</th>
            <th className="text-left p-3 font-medium text-sm w-24">Tipo</th>
            <th className="text-left p-3 font-medium text-sm w-48">Pro</th>
            <th className="text-left p-3 font-medium text-sm w-48">Contro</th>
            <th className="text-right p-3 font-medium text-sm w-24">Prezzo</th>
            <th className="text-center p-3 font-medium text-sm w-28">Azioni</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const badgeConfig = product.review?.badge ? getBadgeConfig(product.review.badge) : null;
            const isExpanded = expandedProductId === product.id;
            const pros = product.review?.pros || [];
            const cons = product.review?.cons || [];

            return (
              <tr 
                key={product.id} 
                className={`border-b last:border-b-0 ${isExpanded ? 'bg-muted/30' : ''}`}
                data-testid={`row-product-${product.id}`}
              >
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden">
                      {product.image_url ? (
                        <img 
                          src={product.image_url} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-lg text-muted-foreground">
                          {product.brand.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-foreground" data-testid={`text-name-table-${product.id}`}>
                          {product.name}
                        </span>
                        {badgeConfig && (
                          <Badge className={`gap-1 text-xs ${badgeConfig.className}`}>
                            {badgeConfig.label}
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{product.brand}</span>
                    </div>
                  </div>
                </td>
                <td className="text-center p-3">
                  <Badge variant="outline">{product.spf_level}</Badge>
                </td>
                <td className="p-3">
                  <span className="text-sm text-muted-foreground">
                    {getTypeLabel(product.type)}
                  </span>
                </td>
                <td className="p-3">
                  <ul className="space-y-1">
                    {pros.slice(0, 2).map((pro, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs">
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-3">
                  <ul className="space-y-1">
                    {cons.slice(0, 2).map((con, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs">
                        <X className="h-3.5 w-3.5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{con}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="text-right p-3">
                  <div className="font-bold text-foreground" data-testid={`text-price-table-${product.id}`}>
                    {product.current_price ? `€${product.current_price.toFixed(2)}` : 'Prezzo non disponibile'}
                  </div>
                  {product.current_price && (
                    <span className="text-xs text-muted-foreground">{product.price_range}</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => onToggleExpand(product.id)}
                      data-testid={`button-expand-table-${product.id}`}
                    >
                      {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                    {product.affiliate_url && (
                      <Button size="sm" asChild>
                        <a 
                          href={product.affiliate_url} 
                          target="_blank" 
                          rel="noopener noreferrer nofollow"
                          className="gap-1"
                          data-testid={`link-buy-table-${product.id}`}
                        >
                          Vai
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
