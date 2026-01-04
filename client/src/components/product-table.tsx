import type { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Check, X, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { getBadgeConfig, getTypeLabel } from "@/lib/product-utils";

interface ProductTableProps {
  products: Product[];
  expandedProductId: string | null;
  onToggleExpand: (productId: string) => void;
}

export function ProductTable({ products, expandedProductId, onToggleExpand }: ProductTableProps) {
  return (
    <div className="border rounded-md overflow-hidden" data-testid="table-products">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[280px]">Prodotto</TableHead>
            <TableHead className="w-[80px] text-center">SPF</TableHead>
            <TableHead className="w-[100px]">Tipo</TableHead>
            <TableHead className="w-[200px]">Pro</TableHead>
            <TableHead className="w-[200px]">Contro</TableHead>
            <TableHead className="w-[100px] text-right">Prezzo</TableHead>
            <TableHead className="w-[160px] text-center">Azioni</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => {
            const badgeConfig = product.badge ? getBadgeConfig(product.badge) : null;
            const isExpanded = expandedProductId === product.id;

            return (
              <TableRow 
                key={product.id} 
                className={isExpanded ? "bg-muted/30" : ""}
                data-testid={`row-product-${product.id}`}
              >
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 bg-muted rounded-md flex items-center justify-center flex-shrink-0 overflow-hidden"
                      data-testid={`img-product-table-${product.id}`}
                    >
                      {product.imageUrl ? (
                        <img 
                          src={product.imageUrl} 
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
                        <span className="font-medium text-foreground" data-testid={`text-product-name-table-${product.id}`}>
                          {product.name}
                        </span>
                        {badgeConfig && (
                          <Badge 
                            className={`gap-1 text-xs ${badgeConfig.className} no-default-hover-elevate no-default-active-elevate`}
                            data-testid={`badge-product-table-${product.id}`}
                          >
                            <badgeConfig.icon className="h-3 w-3" />
                            {badgeConfig.label}
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground" data-testid={`text-brand-table-${product.id}`}>
                        {product.brand}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                  <Badge variant="outline" data-testid={`badge-spf-table-${product.id}`}>
                    {product.spf}
                  </Badge>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground" data-testid={`text-type-table-${product.id}`}>
                    {getTypeLabel(product.type)}
                  </span>
                </TableCell>
                <TableCell>
                  <ul className="space-y-1" role="list" aria-label="Vantaggi">
                    {product.pros.slice(0, 2).map((pro, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs">
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="line-clamp-1">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell>
                  <ul className="space-y-1" role="list" aria-label="Svantaggi">
                    {product.cons.slice(0, 2).map((con, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-xs">
                        <X className="h-3.5 w-3.5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="line-clamp-1">{con}</span>
                      </li>
                    ))}
                  </ul>
                </TableCell>
                <TableCell className="text-right">
                  <div className="font-bold text-foreground" data-testid={`text-price-table-${product.id}`}>
                    €{product.price.toFixed(2)}
                  </div>
                  <span className="text-xs text-muted-foreground">{product.priceRange}</span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onToggleExpand(product.id)}
                      className="gap-1"
                      data-testid={`button-expand-table-${product.id}`}
                      aria-expanded={isExpanded}
                      aria-controls={`detail-product-${product.id}`}
                      aria-label={isExpanded ? "Chiudi dettagli" : "Mostra dettagli"}
                    >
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
                        data-testid={`link-buy-table-${product.id}`}
                      >
                        Vai
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
