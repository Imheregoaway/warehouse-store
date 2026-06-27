import Link from "next/link"

import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"

export default function WarehouseNotFound() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold">Warehouse not found</h1>
        <p className="text-muted-foreground">
          The listing you&apos;re looking for doesn&apos;t exist or may have been removed.
        </p>
        <Button render={<Link href="/" />}>Back to Listings</Button>
      </div>
    </div>
  )
}
