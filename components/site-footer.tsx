import Link from "next/link"
import { Building2Icon } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-muted/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3">
          <Link href="/" className="flex items-center gap-2 font-heading text-lg font-semibold">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2Icon />
            </span>
            WarehouseHub
          </Link>
          <p className="max-w-sm text-sm text-muted-foreground">
            The modern marketplace for leasing and purchasing industrial warehouse
            space across India.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <span className="font-medium">Browse</span>
            <Link href="/#listings" className="text-muted-foreground transition-colors hover:text-foreground">
              All listings
            </Link>
            <Link href="/checkout" className="text-muted-foreground transition-colors hover:text-foreground">
              Checkout
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-medium">Categories</span>
            <span className="text-muted-foreground">Distribution</span>
            <span className="text-muted-foreground">Cold Storage</span>
            <span className="text-muted-foreground">Fulfillment</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} WarehouseHub. Demo marketplace — no real transactions.
      </div>
    </footer>
  )
}
