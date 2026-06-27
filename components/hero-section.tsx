import Link from "next/link"
import { ArrowRightIcon, MapPinIcon, ShieldCheckIcon, TruckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { warehouses } from "@/lib/warehouses"

const stats = [
  {
    label: "Active listings",
    value: warehouses.filter((w) => w.available).length.toString(),
  },
  {
    label: "Total area",
    value: `${Math.round(warehouses.reduce((sum, w) => sum + w.sizeSqFt, 0) / 1000).toLocaleString("en-IN")}k+ sq. ft.`,
  },
  {
    label: "States covered",
    value: new Set(warehouses.map((w) => w.state)).size.toString(),
  },
  {
    label: "Avg. rating",
    value: (
      warehouses.reduce((sum, w) => sum + w.rating, 0) / warehouses.length
    ).toFixed(1),
  },
]

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-mesh absolute inset-0 -z-10" />
      <div className="hero-grid absolute inset-0 -z-10 opacity-40" />

      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex max-w-3xl flex-col gap-6">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <ShieldCheckIcon />
            Verified industrial properties across India
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Find your next{" "}
            <span className="bg-gradient-to-r from-primary via-primary to-amber-500 bg-clip-text text-transparent">
              warehouse space
            </span>
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Discover distribution centres, cold storage, fulfillment hubs, and
            manufacturing facilities in Mumbai, Delhi NCR, Bengaluru, and beyond —
            browse specs, compare locations, and secure your space in minutes.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button render={<Link href="/#listings" />} size="lg" className="shadow-lg shadow-primary/20">
              Explore listings
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button render={<Link href="/checkout" />} variant="outline" size="lg">
              View cart & checkout
            </Button>
          </div>

          <div className="flex flex-wrap gap-4 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <MapPinIcon />
              Pan-India coverage
            </span>
            <span className="flex items-center gap-1.5">
              <TruckIcon />
              Dock-ready facilities
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/60 bg-card/80 p-4 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-card"
            >
              <p className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
