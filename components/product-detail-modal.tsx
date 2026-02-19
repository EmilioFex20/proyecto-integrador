"use client";

import Image from "next/image";
import { Star, Minus, Plus, Heart, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer";
import { useStore, type Product } from "@/lib/store-context";
import { products } from "@/lib/products";

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (product: Product) => void;
}

function ProductDetailContent({
  product,
  onClose,
  onNavigate,
}: {
  product: Product;
  onClose: () => void;
  onNavigate: (product: Product) => void;
}) {
  const { addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);

  const recommended = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const finalRecommended =
    recommended.length < 3
      ? [
          ...recommended,
          ...products
            .filter(
              (p) =>
                p.id !== product.id && !recommended.find((r) => r.id === p.id),
            )
            .slice(0, 3 - recommended.length),
        ]
      : recommended;

  return (
    <div className="flex flex-col gap-6">
      {/* Main content */}
      <div className="flex flex-col gap-6 sm:flex-row">
        {/* Image */}
        <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-lg bg-secondary sm:w-64">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 256px"
          />
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {product.title}
              </h2>
              <div className="mt-1 flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  {product.category}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                  <span className="text-xs text-muted-foreground">
                    {product.rating}
                  </span>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              aria-label="Save product"
            >
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          <p className="text-2xl font-bold text-foreground">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Stock badge */}
          <div>
            {product.stock > 10 ? (
              <Badge
                variant="secondary"
                className="bg-emerald-50 text-emerald-700"
              >
                In Stock
              </Badge>
            ) : product.stock > 0 ? (
              <Badge variant="secondary" className="bg-amber-50 text-amber-700">
                Only {product.stock} left
              </Badge>
            ) : (
              <Badge variant="destructive">Out of Stock</Badge>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground">Qty</span>
            <div className="flex items-center rounded-lg border border-border">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-none rounded-l-lg"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </Button>
              <span className="flex h-8 w-10 items-center justify-center text-sm font-medium text-foreground">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-none rounded-r-lg"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <Button
            className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto"
            onClick={() => {
              addToCart(product, quantity);
              onClose();
            }}
            disabled={product.stock === 0}
          >
            Add to cart
          </Button>
        </div>
      </div>

      {/* Recommended products */}
      {finalRecommended.length > 0 && (
        <div className="border-t border-border pt-4">
          <h3 className="mb-3 text-sm font-semibold text-foreground">
            You might also like
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {finalRecommended.map((rec) => (
              <button
                key={rec.id}
                onClick={() => onNavigate(rec)}
                className="group flex flex-col gap-2 rounded-lg border border-border p-2 text-left transition-colors hover:bg-secondary"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-md bg-secondary">
                  <Image
                    src={rec.image}
                    alt={rec.title}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground line-clamp-1">
                    {rec.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ${rec.price.toFixed(2)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProductDetailModal({
  product,
  open,
  onOpenChange,
  onNavigate,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
        <DialogTitle className="sr-only">{product.title}</DialogTitle>
        <DialogDescription className="sr-only">
          {product.description}
        </DialogDescription>
        <ProductDetailContent
          product={product}
          onClose={() => onOpenChange(false)}
          onNavigate={onNavigate}
        />
      </DialogContent>
    </Dialog>
  );
}
