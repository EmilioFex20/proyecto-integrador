"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, CreditCard, Banknote, Zap, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { StoreLayout } from "@/components/store-layout";
import { useStore } from "@/lib/store-context";

const steps = ["Delivery", "Payment", "Review"];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, placeOrder, user } = useStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [isDigital, setIsDigital] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Form state
  const [email, setEmail] = useState(user?.email || "");
  const [fullName, setFullName] = useState(user?.name || "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const tax = cartTotal * 0.1;
  const total = cartTotal + tax;

  if (cart.length === 0 && !orderId) {
    return (
      <StoreLayout>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary">
            <ShoppingBag className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Nothing to check out
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add some items to your cart first.
          </p>
          <Link href="/">
            <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
              Browse products
            </Button>
          </Link>
        </div>
      </StoreLayout>
    );
  }

  // Success state
  if (orderId) {
    return (
      <StoreLayout>
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 py-24 text-center lg:px-8">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
            <Check className="h-10 w-10 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            Order confirmed!
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your order{" "}
            <span className="font-medium text-foreground">{orderId}</span> has
            been placed.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/orders">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Go to orders
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Continue shopping</Button>
            </Link>
          </div>
        </div>
      </StoreLayout>
    );
  }

  function handleNext() {
    setError("");
    if (currentStep === 0) {
      if (!email) {
        setError("Please enter your email.");
        return;
      }
      if (!isDigital && (!fullName || !address)) {
        setError("Please fill in delivery details.");
        return;
      }
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function handleBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  function handlePlaceOrder() {
    const id = placeOrder();
    setOrderId(id);
  }

  return (
    <StoreLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <h1 className="mb-8 text-2xl font-semibold text-foreground">
          Checkout
        </h1>

        {/* Stepper */}
        <div className="mb-10 flex items-center justify-center">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    index < currentStep
                      ? "bg-primary text-primary-foreground"
                      : index === currentStep
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {index < currentStep ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium ${
                    index <= currentStep
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {step}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`mx-3 mb-5 h-px w-16 sm:w-24 ${
                    index < currentStep ? "bg-primary" : "bg-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Form area */}
          <div className="flex-1">
            <div className="rounded-xl border border-border bg-card p-6">
              {error && (
                <div className="mb-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </div>
              )}

              {/* Step 0: Delivery */}
              {currentStep === 0 && (
                <div className="flex flex-col gap-6">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">
                      Contact Information
                    </h2>
                    <div className="mt-4 flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <Label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground"
                        >
                          Email
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-10"
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-foreground">
                        Delivery Details
                      </h2>
                    </div>

                    {!isDigital && (
                      <div className="mt-4 flex flex-col gap-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="flex flex-col gap-2">
                            <Label
                              htmlFor="fullName"
                              className="text-sm font-medium text-foreground"
                            >
                              Full name
                            </Label>
                            <Input
                              id="fullName"
                              placeholder="John Doe"
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="h-10"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label
                              htmlFor="phone"
                              className="text-sm font-medium text-foreground"
                            >
                              Phone
                            </Label>
                            <Input
                              id="phone"
                              placeholder="+52 (686) 000-0000"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="h-10"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label
                            htmlFor="address"
                            className="text-sm font-medium text-foreground"
                          >
                            Address
                          </Label>
                          <Input
                            id="address"
                            placeholder="123 Main St, City, State"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="h-10"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 1: Payment */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-4">
                  <h2 className="text-lg font-semibold text-foreground">
                    Payment Method
                  </h2>
                  <RadioGroup
                    value={paymentMethod}
                    onValueChange={setPaymentMethod}
                    className="flex flex-col gap-3"
                  >
                    <label
                      htmlFor="card"
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors ${
                        paymentMethod === "card"
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                    >
                      <RadioGroupItem value="card" id="card" />
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Credit / Debit Card
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Visa, Mastercard, Amex
                        </p>
                      </div>
                    </label>
                    <label
                      htmlFor="simulated"
                      className={`flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-colors ${
                        paymentMethod === "simulated"
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                    >
                      <RadioGroupItem value="simulated" id="simulated" />
                      <Zap className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Simulated Payment
                        </p>
                        <p className="text-xs text-muted-foreground">
                          For testing purposes
                        </p>
                      </div>
                    </label>
                  </RadioGroup>
                </div>
              )}

              {/* Step 2: Review */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-4">
                  <h2 className="text-lg font-semibold text-foreground">
                    Review Your Order
                  </h2>

                  <div className="rounded-lg bg-secondary p-4">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Email:{" "}
                      </span>
                      {email}
                    </p>
                    {!isDigital && (
                      <>
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">
                            Name:{" "}
                          </span>
                          {fullName}
                        </p>
                        {phone && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">
                              Phone:{" "}
                            </span>
                            {phone}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">
                            Address:{" "}
                          </span>
                          {address}
                        </p>
                      </>
                    )}
                    <p className="mt-1 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Payment:{" "}
                      </span>
                      {paymentMethod === "card"
                        ? "Credit / Debit Card"
                        : paymentMethod === "cash"
                          ? "Cash on Delivery"
                          : "Simulated"}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3"
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-secondary">
                          <Image
                            src={item.product.image}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">
                            {item.product.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-6 flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                >
                  Back
                </Button>
                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    onClick={handlePlaceOrder}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Place order
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="w-full lg:w-80">
            <div className="sticky top-20 rounded-xl border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground">Summary</h2>
              <div className="mt-4 flex flex-col gap-2">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-muted-foreground line-clamp-1">
                      {item.product.title} x{item.quantity}
                    </span>
                    <span className="shrink-0 text-sm font-medium text-foreground">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Subtotal
                  </span>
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
            </div>
          </div>
        </div>
      </div>
    </StoreLayout>
  );
}
