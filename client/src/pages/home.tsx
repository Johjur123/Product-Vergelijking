import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Product, FilterState, FAQItem } from "@shared/schema";
import { HeroSection } from "@/components/hero-section";
import { FilterPanel } from "@/components/filter-panel";
import { ProductComparison } from "@/components/product-comparison";
import { MethodologySection } from "@/components/methodology-section";
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    spf: null,
    type: null,
    useCase: null,
    priceRange: null,
  });

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: faqs, isLoading: faqsLoading } = useQuery<FAQItem[]>({
    queryKey: ["/api/faqs"],
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    return products.filter((product) => {
      if (filters.spf && product.spf !== filters.spf) return false;
      if (filters.type && product.type !== filters.type) return false;
      if (filters.useCase && !product.useCase.includes(filters.useCase)) return false;
      if (filters.priceRange && product.priceRange !== filters.priceRange) return false;
      return true;
    });
  }, [products, filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      spf: null,
      type: null,
      useCase: null,
      priceRange: null,
    });
  };

  const scrollToComparison = () => {
    document.getElementById("confronto")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToMethodology = () => {
    document.getElementById("metodologia")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection 
          onScrollToComparison={scrollToComparison}
          onScrollToMethodology={scrollToMethodology}
        />

        <section id="confronto" className="py-8 sm:py-12">
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
          />

          {productsLoading ? (
            <div className="space-y-4 mt-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-48 w-full rounded-md" />
              ))}
            </div>
          ) : (
            <ProductComparison 
              products={filteredProducts} 
              allProducts={products || []}
            />
          )}
        </section>

        <MethodologySection />

        {faqsLoading ? (
          <div className="py-12 space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-md" />
            ))}
          </div>
        ) : (
          <FAQSection faqs={faqs || []} />
        )}
      </main>

      <Footer />
    </div>
  );
}
