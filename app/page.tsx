import { HeroSection } from "@/components/hero-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { WarehouseListing } from "@/components/warehouse-listing"

export default function Page() {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      <HeroSection />
      <main className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <WarehouseListing />
      </main>
      <SiteFooter />
    </div>
  )
}
