"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2Icon, ShoppingBagIcon } from "lucide-react"
import { toast } from "sonner"

import { WarehouseVisual } from "@/components/warehouse-visual"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/lib/cart"
import { formatAmount, formatPrice } from "@/lib/warehouses"

export default function CheckoutPage() {
  const router = useRouter()
  const { getLineItems, subtotal, clearCart, itemCount } = useCart()
  const lineItems = getLineItems()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 900))

    clearCart()
    toast.success("Purchase confirmed! Our team will contact you within 24 hours.")
    setIsSubmitting(false)
    router.push("/")
  }

  if (itemCount === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
          <ShoppingBagIcon />
        </span>
        <div>
          <h1 className="font-heading text-2xl font-bold">Your cart is empty</h1>
          <p className="mt-2 text-muted-foreground">
            Add warehouse listings to your cart before checking out.
          </p>
        </div>
        <Button render={<Link href="/#listings" />} size="lg">
          Browse Listings
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-10">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Checkout</h1>
        <p className="mt-2 text-muted-foreground">
          Complete your purchase or lease request in a few simple steps.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading">Contact information</CardTitle>
            <CardDescription>
              We&apos;ll use this to send your confirmation and next steps.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form id="checkout-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" name="firstName" required placeholder="Jane" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" name="lastName" required placeholder="Smith" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Work email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@company.com"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="company">Company</Label>
                <Input id="company" name="company" required placeholder="Acme Logistics" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" type="tel" required placeholder="+91 98765 43210" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="notes">Additional notes (optional)</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  placeholder="Move-in timeline, special requirements..."
                  rows={4}
                />
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit overflow-hidden border-border/60 shadow-lg">
          <CardHeader className="border-b border-border/60 bg-muted/30">
            <CardTitle className="font-heading">Order summary</CardTitle>
            <CardDescription>{itemCount} item{itemCount === 1 ? "" : "s"}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 pt-6">
            {lineItems.map(({ warehouse, quantity }) => (
              <div key={warehouse.id} className="flex gap-3">
                <WarehouseVisual
                  imageColor={warehouse.imageColor}
                  category={warehouse.category}
                  size="xs"
                  className="shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="truncate font-medium">{warehouse.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {warehouse.city}, {warehouse.state} · Qty {quantity}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold">
                      {formatAmount(warehouse.price * quantity)}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {formatPrice(warehouse)} each
                  </p>
                </div>
              </div>
            ))}

            <Separator />

            <div className="flex items-center justify-between rounded-xl bg-primary/5 p-4">
              <span className="font-medium">Total</span>
              <span className="font-heading text-2xl font-bold text-primary">
                {formatAmount(subtotal)}
              </span>
            </div>

            <div className="flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
              <CheckCircle2Icon className="mt-0.5 shrink-0 text-primary" />
              Secure demo checkout — no real payment processed.
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2 border-t border-border/60 bg-muted/20 pt-6">
            <Button
              type="submit"
              form="checkout-form"
              className="w-full shadow-md shadow-primary/20"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Confirm Purchase"}
            </Button>
            <Button render={<Link href="/#listings" />} variant="outline" className="w-full">
              Continue Shopping
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
