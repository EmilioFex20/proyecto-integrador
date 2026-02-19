"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { StoreLayout } from "@/components/store-layout"
import { useStore } from "@/lib/store-context"

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useStore()

  const tax = cartTotal * 0.1
  const total = cartTotal + tax

  if (cart.length === 0) {
    return (
      <StoreLayout>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Your cart is empty
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Looks like you haven{"'"}t added anything yet.
          </p>
          <Link href="/">
            <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
              Browse products
            </Button>
          </Link>
        </div>
      </StoreLayout>
    )
  }

  return (
    <StoreLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h1 className="mb-8 text-2xl font-semibold text-foreground">
          Shopping Cart
        </h1>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Cart items */}
          <div className="flex-1">
            <div className="flex flex-col gap-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 rounded-xl border border-border bg-card p-4"
                >
                  {/* Thumbnail */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-1">
                    <h3 className="text-sm font-medium text-foreground">
                      {item.product.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      ${item.product.price.toFixed(2)} each
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      {/* Quantity stepper */}
                      <div className="flex items-center rounded-lg border border-border">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-none rounded-l-lg"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              Math.max(1, item.quantity - 1)
                            )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </Button>
                        <span className="flex h-8 w-10 items-center justify-center text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-none rounded-r-lg"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-foreground">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item.product.id)}
                          aria-label={`Remove ${item.product.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order summary */}
          <div className="w-full lg:w-80">
            <div className="sticky top-20 rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Order Summary
              </h2>

              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Subtotal</span>
                  <span className="text-sm font-medium text-foreground">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Tax (10%)
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    ${tax.toFixed(2)}
                  </span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-foreground">
                    Total
                  </span>
                  <span className="text-base font-bold text-foreground">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <Link href="/checkout" className="mt-6 block">
                <Button className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Proceed to checkout
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile sticky checkout */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card p-4 lg:hidden">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-bold text-foreground">
                ${total.toFixed(2)}
              </p>
            </div>
            <Link href="/checkout">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Checkout
              </Button>
            </Link>
          </div>
        </div>

        {/* Spacer for mobile sticky bar */}
        <div className="h-20 lg:hidden" />
      </div>
    </StoreLayout>
  )
}
