"use client";

import { useState, useMemo } from "react";
import { ArrowRight, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StoreLayout } from "@/components/store-layout";
import { ProductCard } from "@/components/product-card";
import { ProductDetailModal } from "@/components/product-detail-modal";
import {
  CatalogSidebar,
  CatalogMobileFilters,
} from "@/components/catalog-filters";
import { products } from "@/lib/products";
import type { Product } from "@/lib/store-context";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 400]);
  const [sortBy, setSortBy] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchCategory && matchPrice;
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy]);

  function openProduct(product: Product) {
    setSelectedProduct(product);
    setModalOpen(true);
  }

  function scrollToCatalog() {
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <StoreLayout>
      {/* Hero */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center lg:px-8 lg:py-28">
          <h1 className="max-w-2xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Thoughtfully crafted for modern living
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Curated home goods, furniture, and accessories. Designed for
            simplicity, built to last.
          </p>
          <Button
            size="lg"
            className="mt-8 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={scrollToCatalog}
          >
            Shop now
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Products</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {filteredProducts.length} item
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>
          </div>
          <CatalogMobileFilters
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            sortBy={sortBy}
            onCategoryChange={setSelectedCategory}
            onPriceRangeChange={setPriceRange}
            onSortChange={setSortBy}
          />
        </div>

        <div className="flex gap-8">
          <CatalogSidebar
            selectedCategory={selectedCategory}
            priceRange={priceRange}
            sortBy={sortBy}
            onCategoryChange={setSelectedCategory}
            onPriceRangeChange={setPriceRange}
            onSortChange={setSortBy}
          />

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
                <PackageSearch className="mb-4 h-12 w-12 text-muted-foreground" />
                <p className="text-lg font-medium text-foreground">
                  No products found
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try adjusting your filters
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory("All");
                    setPriceRange([0, 400]);
                    setSortBy("default");
                  }}
                >
                  Reset filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={openProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onNavigate={(product) => {
          setSelectedProduct(product);
        }}
      />
    </StoreLayout>
  );
}
