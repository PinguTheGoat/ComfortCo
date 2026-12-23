import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Lock } from "lucide-react";
import { useCart } from "@/contexts/cart-context";
import {
  EXPRESS_SHIPPING_COST,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_COST,
  formatPrice,
} from "@/constants";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/types";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [{ title: "Checkout — ComfortCo." }],
  }),
  component: CheckoutPage,
});

const shippingSchema = z.object({
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  email: z.string().trim().email("Enter a valid email address, such as name@example.com"),
  address: z.string().trim().min(4, "Enter your street address"),
  city: z.string().trim().min(1, "Enter your city"),
  postalCode: z.string().trim().min(3, "Enter your postal code"),
  country: z.string().trim().min(2, "Enter your country"),
  shippingMethod: z.enum(["standard", "express"]),
});

const paymentSchema = z.object({
  nameOnCard: z.string().trim().min(2, "Enter the cardholder name"),
  cardNumber: z
    .string()
    .transform((v) => v.replace(/\s+/g, ""))
    .refine((v) => /^\d{13,19}$/.test(v), "Enter a 13–19 digit card number"),
  expiry: z
    .string()
    .trim()
    .refine((v) => /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(v), "Enter expiry as MM / YY"),
  cvc: z
    .string()
    .trim()
    .refine((v) => /^\d{3,4}$/.test(v), "Enter a 3 or 4 digit security code"),
});

type ShippingFormValues = z.infer<typeof shippingSchema>;
type PaymentFormValues = z.infer<typeof paymentSchema>;

interface ConfirmedOrder {
  orderNumber: string;
  shipping: ShippingFormValues;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  total: number;
}

function CheckoutPage() {
  const { items, totalPrice, totalItems, clearCart } = useCart();
  const [step, setStep] = useState<"shipping" | "payment" | "confirmation">("shipping");
  const [shippingSnapshot, setShippingSnapshot] = useState<ShippingFormValues | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  const shippingForm = useForm<ShippingFormValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      address: "",
      city: "",
      postalCode: "",
      country: "",
      shippingMethod: "standard",
    },
  });

  const paymentForm = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      nameOnCard: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
    },
  });

  const selectedMethod = shippingForm.watch("shippingMethod");
  const standardCost = totalPrice >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  const shippingCost = selectedMethod === "express" ? EXPRESS_SHIPPING_COST : standardCost;
  const orderTotal = totalPrice + shippingCost;

  if (items.length === 0 && step !== "confirmation") {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-[100dvh] items-center justify-center bg-background px-6 py-24"
      >
        <div className="max-w-md text-center">
          <p className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
            Checkout
          </p>
          <h1 className="mt-3 font-serif text-3xl text-foreground">Your bag is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add garments from the permanent collection before proceeding to checkout.
          </p>
          <Button asChild variant="primary" className="mt-7">
            <Link to="/collection">Explore the Collection</Link>
          </Button>
        </div>
      </main>
    );
  }

  const onShippingValid = (data: ShippingFormValues) => {
    setShippingSnapshot(data);
    setStep("payment");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const onPaymentValid = () => {
    if (!shippingSnapshot) return;
    const order: ConfirmedOrder = {
      orderNumber: `CC-${Date.now().toString(36).toUpperCase()}`,
      shipping: shippingSnapshot,
      items: [...items],
      subtotal: totalPrice,
      shippingCost,
      total: orderTotal,
    };
    setConfirmedOrder(order);
    clearCart();
    setStep("confirmation");
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const inputBase =
    "h-11 w-full rounded-md border border-input bg-surface-elevated px-3.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground";

  if (step === "confirmation" && confirmedOrder) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-[100dvh] bg-background px-6 py-20 md:py-28"
      >
        <div className="mx-auto max-w-xl rounded-xl border border-border bg-surface-elevated p-8 sm:p-10">
          <div className="flex items-center gap-3 text-primary">
            <div className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-4" aria-hidden="true" />
            </div>
            <p className="font-mono text-xs tracking-[0.16em] uppercase">Order Confirmed</p>
          </div>

          <h1 className="mt-5 font-serif text-3xl text-foreground sm:text-4xl">
            Thank you, {confirmedOrder.shipping.firstName}.
          </h1>
          <p className="mt-2 font-mono text-xs text-muted-foreground tabular-nums">
            Reference {confirmedOrder.orderNumber} · Total {formatPrice(confirmedOrder.total)}
          </p>

          <div className="mt-8 border-t border-border pt-6">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
              Delivery Address
            </p>
            <p className="mt-2 text-sm leading-relaxed text-foreground">
              {confirmedOrder.shipping.firstName} {confirmedOrder.shipping.lastName}
              <br />
              {confirmedOrder.shipping.address}
              <br />
              {confirmedOrder.shipping.postalCode} {confirmedOrder.shipping.city}
              <br />
              {confirmedOrder.shipping.country}
            </p>
          </div>

          <div className="mt-6 border-t border-border pt-6">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground mb-3">
              Garments ({confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)})
            </p>
            <ul className="space-y-2 text-sm">
              {confirmedOrder.items.map((item) => (
                <li
                  key={`${item.slug}-${item.size}`}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-foreground">
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="primary">
              <Link to="/collection">Continue Exploring</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Checkout Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
          <Link to="/" className="font-serif text-2xl tracking-[-0.02em] text-foreground">
            ComfortCo.
          </Link>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] uppercase text-muted-foreground">
            <Lock className="size-3.5" aria-hidden="true" />
            Checkout
          </span>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left — Step Form */}
          <div className="lg:col-span-7">
            <nav aria-label="Checkout steps" className="mb-10 flex items-center gap-3">
              <span
                className={`font-mono text-xs tracking-[0.14em] uppercase ${
                  step === "shipping" ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                01. Shipping
              </span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              <span
                className={`font-mono text-xs tracking-[0.14em] uppercase ${
                  step === "payment" ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                02. Payment
              </span>
            </nav>

            {step === "shipping" && (
              <form
                onSubmit={shippingForm.handleSubmit(onShippingValid)}
                noValidate
                className="space-y-6"
              >
                <h1 className="font-serif text-3xl text-foreground">Shipping Details</h1>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      First name
                    </label>
                    <input
                      id="firstName"
                      autoComplete="given-name"
                      aria-invalid={shippingForm.formState.errors.firstName ? "true" : undefined}
                      aria-describedby={
                        shippingForm.formState.errors.firstName ? "firstName-error" : undefined
                      }
                      placeholder="Astrid"
                      className={inputBase}
                      {...shippingForm.register("firstName")}
                    />
                    {shippingForm.formState.errors.firstName && (
                      <p
                        id="firstName-error"
                        role="alert"
                        className="mt-1.5 text-xs text-destructive"
                      >
                        {shippingForm.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      Last name
                    </label>
                    <input
                      id="lastName"
                      autoComplete="family-name"
                      aria-invalid={shippingForm.formState.errors.lastName ? "true" : undefined}
                      aria-describedby={
                        shippingForm.formState.errors.lastName ? "lastName-error" : undefined
                      }
                      placeholder="Lindqvist"
                      className={inputBase}
                      {...shippingForm.register("lastName")}
                    />
                    {shippingForm.formState.errors.lastName && (
                      <p
                        id="lastName-error"
                        role="alert"
                        className="mt-1.5 text-xs text-destructive"
                      >
                        {shippingForm.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={shippingForm.formState.errors.email ? "true" : undefined}
                    aria-describedby={
                      shippingForm.formState.errors.email ? "email-error" : undefined
                    }
                    placeholder="name@example.com"
                    className={inputBase}
                    {...shippingForm.register("email")}
                  />
                  {shippingForm.formState.errors.email && (
                    <p id="email-error" role="alert" className="mt-1.5 text-xs text-destructive">
                      {shippingForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    Street address
                  </label>
                  <input
                    id="address"
                    autoComplete="street-address"
                    aria-invalid={shippingForm.formState.errors.address ? "true" : undefined}
                    aria-describedby={
                      shippingForm.formState.errors.address ? "address-error" : undefined
                    }
                    placeholder="Götgatan 44"
                    className={inputBase}
                    {...shippingForm.register("address")}
                  />
                  {shippingForm.formState.errors.address && (
                    <p id="address-error" role="alert" className="mt-1.5 text-xs text-destructive">
                      {shippingForm.formState.errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="city"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      City
                    </label>
                    <input
                      id="city"
                      autoComplete="address-level2"
                      aria-invalid={shippingForm.formState.errors.city ? "true" : undefined}
                      aria-describedby={
                        shippingForm.formState.errors.city ? "city-error" : undefined
                      }
                      placeholder="Stockholm"
                      className={inputBase}
                      {...shippingForm.register("city")}
                    />
                    {shippingForm.formState.errors.city && (
                      <p id="city-error" role="alert" className="mt-1.5 text-xs text-destructive">
                        {shippingForm.formState.errors.city.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="postalCode"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      Postal code
                    </label>
                    <input
                      id="postalCode"
                      autoComplete="postal-code"
                      aria-invalid={shippingForm.formState.errors.postalCode ? "true" : undefined}
                      aria-describedby={
                        shippingForm.formState.errors.postalCode ? "postalCode-error" : undefined
                      }
                      placeholder="118 26"
                      className={inputBase}
                      {...shippingForm.register("postalCode")}
                    />
                    {shippingForm.formState.errors.postalCode && (
                      <p
                        id="postalCode-error"
                        role="alert"
                        className="mt-1.5 text-xs text-destructive"
                      >
                        {shippingForm.formState.errors.postalCode.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="country"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      Country
                    </label>
                    <input
                      id="country"
                      autoComplete="country-name"
                      aria-invalid={shippingForm.formState.errors.country ? "true" : undefined}
                      aria-describedby={
                        shippingForm.formState.errors.country ? "country-error" : undefined
                      }
                      placeholder="Sweden"
                      className={inputBase}
                      {...shippingForm.register("country")}
                    />
                    {shippingForm.formState.errors.country && (
                      <p
                        id="country-error"
                        role="alert"
                        className="mt-1.5 text-xs text-destructive"
                      >
                        {shippingForm.formState.errors.country.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Shipping Method */}
                <fieldset className="pt-2">
                  <legend className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-foreground">
                    Delivery Method
                  </legend>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label
                      className={`flex items-start justify-between gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                        selectedMethod === "standard"
                          ? "border-primary bg-surface/60"
                          : "border-border bg-surface-elevated"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          value="standard"
                          className="mt-1"
                          {...shippingForm.register("shippingMethod")}
                        />
                        <div>
                          <p className="text-sm font-medium text-foreground">Standard EU</p>
                          <p className="text-xs text-muted-foreground">3–5 business days</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-foreground tabular-nums">
                        {standardCost === 0 ? "Free" : formatPrice(standardCost)}
                      </span>
                    </label>

                    <label
                      className={`flex items-start justify-between gap-3 rounded-lg border p-4 cursor-pointer transition-colors ${
                        selectedMethod === "express"
                          ? "border-primary bg-surface/60"
                          : "border-border bg-surface-elevated"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          value="express"
                          className="mt-1"
                          {...shippingForm.register("shippingMethod")}
                        />
                        <div>
                          <p className="text-sm font-medium text-foreground">Express Courier</p>
                          <p className="text-xs text-muted-foreground">1–2 business days</p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-foreground tabular-nums">
                        {formatPrice(EXPRESS_SHIPPING_COST)}
                      </span>
                    </label>
                  </div>
                </fieldset>

                <div className="pt-4">
                  <Button type="submit" variant="primary" size="lg">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            )}

            {step === "payment" && (
              <form
                onSubmit={paymentForm.handleSubmit(onPaymentValid)}
                noValidate
                className="space-y-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <h1 className="font-serif text-3xl text-foreground">Payment</h1>
                  <button
                    type="button"
                    onClick={() => setStep("shipping")}
                    className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground underline underline-offset-4 hover:text-foreground cursor-pointer"
                  >
                    Edit shipping
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="nameOnCard"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    Name on card
                  </label>
                  <input
                    id="nameOnCard"
                    autoComplete="cc-name"
                    aria-invalid={paymentForm.formState.errors.nameOnCard ? "true" : undefined}
                    aria-describedby={
                      paymentForm.formState.errors.nameOnCard ? "nameOnCard-error" : undefined
                    }
                    placeholder="Astrid Lindqvist"
                    className={inputBase}
                    {...paymentForm.register("nameOnCard")}
                  />
                  {paymentForm.formState.errors.nameOnCard && (
                    <p
                      id="nameOnCard-error"
                      role="alert"
                      className="mt-1.5 text-xs text-destructive"
                    >
                      {paymentForm.formState.errors.nameOnCard.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cardNumber"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                  >
                    Card number
                  </label>
                  <input
                    id="cardNumber"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    maxLength={23}
                    aria-invalid={paymentForm.formState.errors.cardNumber ? "true" : undefined}
                    aria-describedby={
                      paymentForm.formState.errors.cardNumber ? "cardNumber-error" : undefined
                    }
                    placeholder="4242 4242 4242 4242"
                    className={`${inputBase} font-mono tabular-nums`}
                    {...paymentForm.register("cardNumber")}
                  />
                  {paymentForm.formState.errors.cardNumber && (
                    <p
                      id="cardNumber-error"
                      role="alert"
                      className="mt-1.5 text-xs text-destructive"
                    >
                      {paymentForm.formState.errors.cardNumber.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="expiry"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      Expiry (MM / YY)
                    </label>
                    <input
                      id="expiry"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      maxLength={7}
                      aria-invalid={paymentForm.formState.errors.expiry ? "true" : undefined}
                      aria-describedby={
                        paymentForm.formState.errors.expiry ? "expiry-error" : undefined
                      }
                      placeholder="09 / 28"
                      className={`${inputBase} font-mono tabular-nums`}
                      {...paymentForm.register("expiry")}
                    />
                    {paymentForm.formState.errors.expiry && (
                      <p id="expiry-error" role="alert" className="mt-1.5 text-xs text-destructive">
                        {paymentForm.formState.errors.expiry.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cvc"
                      className="mb-1.5 block font-mono text-xs uppercase tracking-[0.1em] text-foreground"
                    >
                      Security code
                    </label>
                    <input
                      id="cvc"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      maxLength={4}
                      aria-invalid={paymentForm.formState.errors.cvc ? "true" : undefined}
                      aria-describedby={paymentForm.formState.errors.cvc ? "cvc-error" : undefined}
                      placeholder="123"
                      className={`${inputBase} font-mono tabular-nums`}
                      {...paymentForm.register("cvc")}
                    />
                    {paymentForm.formState.errors.cvc && (
                      <p id="cvc-error" role="alert" className="mt-1.5 text-xs text-destructive">
                        {paymentForm.formState.errors.cvc.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" size="lg">
                    Place Order — {formatPrice(orderTotal)}
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Right — Sticky Order Summary */}
          <aside className="lg:col-span-5" aria-label="Order summary">
            <div className="rounded-xl border border-border bg-surface-elevated p-6 lg:sticky lg:top-10">
              <h2 className="font-mono text-xs tracking-[0.16em] uppercase text-muted-foreground mb-6 tabular-nums">
                Order Summary ({totalItems})
              </h2>

              <ul className="divide-y divide-border">
                {items.map((item) => (
                  <li key={`${item.slug}-${item.size}`} className="flex gap-4 py-4 first:pt-0">
                    <div className="h-20 w-16 shrink-0 overflow-hidden rounded-sm bg-surface img-frame">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-full object-cover"
                        width={64}
                        height={80}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base text-foreground truncate">{item.name}</p>
                      <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {item.colorName} · {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-sm text-foreground tabular-nums">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-mono text-foreground tabular-nums">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-mono text-foreground tabular-nums">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-base font-medium">
                  <span className="text-foreground">Total</span>
                  <span className="font-mono text-foreground tabular-nums">
                    {formatPrice(orderTotal)}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
