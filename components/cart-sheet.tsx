"use client"

import Link from "next/link"
import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react"

import { WarehouseVisual } from "@/components/warehouse-visual"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useCart } from "@/lib/cart"
import { formatAmount, formatPrice } from "@/lib/warehouses"

type CartSheetProps = {
  children: React.ReactElement
}

export function CartSheet({ children }: CartSheetProps) {
  const { getLineItems, updateQuantity, removeItem, subtotal, itemCount } = useCart()
  const lineItems = getLineItems()

  return (
    <Sheet>
      <SheetTrigger render={children} />
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader className="border-b border-border/60 pb-4">
          <SheetTitle className="font-heading text-xl">Your Cart</SheetTitle>
          <SheetDescription>
            {itemCount === 0
              ? "No warehouses selected yet."
              : `${itemCount} item${itemCount === 1 ? "" : "s"} in cart`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4">
          {lineItems.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-center text-muted-foreground">
              <p>Browse listings and add warehouses to get started.</p>
              <Button render={<Link href="/#listings" />} variant="outline" size="sm">
                View Listings
              </Button>
            </div>
          ) : (
            lineItems.map(({ warehouse, quantity }) => (
              <div
                key={warehouse.id}
                className="flex gap-3 rounded-xl border border-border/60 bg-muted/20 p-3"
              >
                <WarehouseVisual
                  imageColor={warehouse.imageColor}
                  category={warehouse.category}
                  size="xs"
                  className="shrink-0 rounded-lg"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{warehouse.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {warehouse.city}, {warehouse.state}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-primary">
                        {formatPrice(warehouse)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => removeItem(warehouse.id)}
                      aria-label={`Remove ${warehouse.name}`}
                    >
                      <Trash2Icon />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() => updateQuantity(warehouse.id, quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      <MinusIcon />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() => updateQuantity(warehouse.id, quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      <PlusIcon />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {lineItems.length > 0 ? (
          <SheetFooter className="border-t border-border">
            <div className="flex w-full flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-heading text-xl font-bold text-primary">
                  {formatAmount(subtotal)}
                </span>
              </div>
              <Separator />
              <Button render={<Link href="/checkout" />} className="w-full shadow-md shadow-primary/20">
                Proceed to Checkout
              </Button>
            </div>
          </SheetFooter>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
