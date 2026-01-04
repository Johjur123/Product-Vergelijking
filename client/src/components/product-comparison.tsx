import { useState } from "react";
import type { Product } from "@shared/schema";
import { ProductCard } from "@/components/product-card";
import { ProductTable } from "@/components/product-table";
import { ProductDetail } from "@/components/product-detail";
import { useIsMobile } from "@/hooks/use-mobile";
import { AlertCircle } from "lucide-react";

interface ProductComparisonProps {
  products: Product[];
  allProducts: Product[];
}

export function ProductComparison({ products, allProducts }: ProductComparisonProps) {
  const isMobile = useIsMobile();
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);

  const toggleProductDetail = (productId: string) => {
    setExpandedProductId(expandedProductId === productId ? null : productId);
  };

  if (products.length === 0) {
    return (
      <div className="mt-8 text-center py-12">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-medium text-foreground mb-2" data-testid="text-no-results">
          Nessun prodotto trovato
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Prova a modificare i filtri per visualizzare più prodotti. 
          {allProducts.length > 0 && ` Abbiamo ${allProducts.length} prodotti disponibili.`}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-muted-foreground" data-testid="text-product-count">
          {products.length} {products.length === 1 ? "prodotto" : "prodotti"} 
          {products.length !== allProducts.length && ` su ${allProducts.length}`}
        </p>
        <p className="text-xs text-muted-foreground">
          Prezzi aggiornati periodicamente
        </p>
      </div>

      {isMobile ? (
        <div className="space-y-4">
          {products.map((product) => (
            <div key={product.id}>
              <ProductCard 
                product={product}
                isExpanded={expandedProductId === product.id}
                onToggleExpand={() => toggleProductDetail(product.id)}
              />
              {expandedProductId === product.id && (
                <ProductDetail product={product} />
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <ProductTable 
            products={products}
            expandedProductId={expandedProductId}
            onToggleExpand={toggleProductDetail}
          />
          {expandedProductId && (
            <ProductDetail 
              product={products.find((p) => p.id === expandedProductId)!} 
            />
          )}
        </div>
      )}
    </div>
  );
}
