"use client"

import Link from "next/link"
import { Building2Icon, ShoppingCartIcon } from "lucide-react"

import { CartSheet } from "@/components/cart-sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart"

export function SiteHeader() {
  const { itemCount } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/25 transition-transform group-hover:scale-105">
            <Building2Icon />
          </span>
          <span className="hidden sm:inline">
            Warehouse<span className="text-primary">Hub</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Button render={<Link href="/#listings" />} variant="ghost" size="sm">
            Listings
          </Button>
          <Button render={<Link href="/checkout" />} variant="ghost" size="sm">
            Checkout
          </Button>
          <CartSheet>
            <Button variant="outline" size="sm" className="relative border-primary/20 bg-primary/5 hover:bg-primary/10">
              <ShoppingCartIcon data-icon="inline-start" />
              Cart
              {itemCount > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground shadow-sm">
                  {itemCount}
                </span>
              ) : null}
            </Button>
          </CartSheet>
        </nav>
      </div>
    </header>
  )
}
