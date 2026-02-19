"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { categories } from "@/lib/products";

interface CatalogFiltersProps {
  selectedCategory: string;
  priceRange: [number, number];
  sortBy: string;
  onCategoryChange: (category: string) => void;
  onPriceRangeChange: (range: [number, number]) => void;
  onSortChange: (sort: string) => void;
}

function FilterContent({
  selectedCategory,
  priceRange,
  sortBy,
  onCategoryChange,
  onPriceRangeChange,
  onSortChange,
}: CatalogFiltersProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Category */}
      <div className="flex flex-col gap-3">
        <Label className="text-sm font-semibold text-foreground">
          Category
        </Label>
        <div className="flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                selectedCategory === cat
                  ? "bg-primary font-medium text-primary-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div className="flex flex-col gap-3">
        <Label className="text-sm font-semibold text-foreground">
          Price Range
        </Label>
        <Slider
          min={0}
          max={400}
          step={10}
          value={priceRange}
          onValueChange={(val) => onPriceRangeChange(val as [number, number])}
          className="py-2"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            ${priceRange[0]}
          </span>
          <span className="text-xs text-muted-foreground">
            ${priceRange[1]}
          </span>
        </div>
      </div>

      {/* Sort */}
      <div className="flex flex-col gap-3">
        <Label className="text-sm font-semibold text-foreground">Sort by</Label>
        <Select value={sortBy} onValueChange={onSortChange}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="default">Default</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="rating">Top Rated</SelectItem>
            <SelectItem value="name">Name A-Z</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export function CatalogSidebar(props: CatalogFiltersProps) {
  return (
    <aside className="hidden w-56 shrink-0 lg:block">
      <div className="sticky top-20">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Filters
        </h2>
        <FilterContent {...props} />
      </div>
    </aside>
  );
}

export function CatalogMobileFilters(props: CatalogFiltersProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="gap-2 lg:hidden"
        onClick={() => setOpen(true)}
      >
        <SlidersHorizontal className="h-4 w-4" />
        Filters
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription className="sr-only">
              Filter products by category, price, and sort order
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            <FilterContent {...props} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
