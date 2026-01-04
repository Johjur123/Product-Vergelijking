import { useState, useMemo, useEffect } from 'react';
import type { ProductWithReview, FilterState } from '../types/database';
import { FilterPanel } from './FilterPanel';
import { ProductCard } from './ProductCard';
import { ProductTable } from './ProductTable';
import { ProductDetail } from './ProductDetail';

interface ProductComparisonProps {
  products: ProductWithReview[];
}

export function ProductComparison({ products }: ProductComparisonProps) {
  const [filters, setFilters] = useState<FilterState>({
    spf: [],
    type: [],
    useCase: [],
    priceRange: [],
  });
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (filters.spf.length > 0 && !filters.spf.includes(product.spf_level)) {
        return false;
      }
      if (filters.type.length > 0 && !filters.type.includes(product.type)) {
        return false;
      }
      if (filters.useCase.length > 0 && !product.use_cases.some(uc => filters.useCase.includes(uc))) {
        return false;
      }
      if (filters.priceRange.length > 0 && !filters.priceRange.includes(product.price_range)) {
        return false;
      }
      return true;
    });
  }, [products, filters]);

  const handleToggleExpand = (productId: string) => {
    setExpandedProductId(current => current === productId ? null : productId);
  };

  const expandedProduct = expandedProductId 
    ? filteredProducts.find(p => p.id === expandedProductId) 
    : null;

  return (
    <section id="prodotti" className="py-12 sm:py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2" data-testid="text-products-title">
            Confronta le Creme Solari
          </h2>
          <p className="text-muted-foreground">
            {filteredProducts.length} prodotti trovati
          </p>
        </div>

        <FilterPanel 
          filters={filters} 
          onChange={setFilters}
          productCount={filteredProducts.length}
        />

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>Nessun prodotto corrisponde ai filtri selezionati.</p>
            <button
              onClick={() => setFilters({ spf: [], type: [], useCase: [], priceRange: [] })}
              className="mt-4 text-primary underline"
              data-testid="button-reset-empty"
            >
              Rimuovi tutti i filtri
            </button>
          </div>
        ) : isDesktop ? (
          <div className="space-y-4">
            <ProductTable
              products={filteredProducts}
              expandedProductId={expandedProductId}
              onToggleExpand={handleToggleExpand}
            />
            {expandedProduct && expandedProduct.review && (
              <ProductDetail 
                product={expandedProduct} 
                review={expandedProduct.review}
              />
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProducts.map((product) => (
              <div key={product.id}>
                <ProductCard
                  product={product}
                  isExpanded={expandedProductId === product.id}
                  onToggleExpand={() => handleToggleExpand(product.id)}
                />
                {expandedProductId === product.id && product.review && (
                  <ProductDetail 
                    product={product} 
                    review={product.review}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
