import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeftIcon,
  CheckIcon,
  MapPinIcon,
  RulerIcon,
  StarIcon,
  ThermometerIcon,
  TruckIcon,
  WarehouseIcon,
} from "lucide-react"

import { AddToCartButton } from "@/components/add-to-cart-button"
import { WarehouseVisual } from "@/components/warehouse-visual"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  categoryLabels,
  formatClearHeight,
  formatPrice,
  formatSize,
  getWarehouseById,
  warehouses,
} from "@/lib/warehouses"

export function generateStaticParams() {
  return warehouses.map((warehouse) => ({ id: warehouse.id }))
}

type WarehouseDetailPageProps = {
  params: Promise<{ id: string }>
}

export default async function WarehouseDetailPage({ params }: WarehouseDetailPageProps) {
  const { id } = await params
  const warehouse = getWarehouseById(id)

  if (!warehouse) {
    notFound()
  }

  const specs = [
    { icon: WarehouseIcon, label: "Total size", value: formatSize(warehouse.sizeSqFt) },
    { icon: RulerIcon, label: "Clear height", value: formatClearHeight(warehouse.clearHeightM) },
    { icon: TruckIcon, label: "Loading docks", value: warehouse.loadingDocks.toString() },
    {
      icon: ThermometerIcon,
      label: "Climate control",
      value: warehouse.climateControlled ? "Yes" : "No",
    },
  ]

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6">
      <Button render={<Link href="/#listings" />} variant="ghost" size="sm" className="w-fit">
        <ArrowLeftIcon data-icon="inline-start" />
        Back to listings
      </Button>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <WarehouseVisual
            imageColor={warehouse.imageColor}
            category={warehouse.category}
            size="lg"
            className="rounded-2xl shadow-xl shadow-primary/10"
          />

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {categoryLabels[warehouse.category]}
              </Badge>
              <Badge variant={warehouse.available ? "default" : "outline"}>
                {warehouse.available ? "Available" : "Leased"}
              </Badge>
              <Badge variant="outline">
                {warehouse.listingType === "lease" ? "For Lease" : "For Sale"}
              </Badge>
            </div>

            <div>
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                {warehouse.name}
              </h1>
              <p className="mt-3 flex items-center gap-1.5 text-muted-foreground">
                <MapPinIcon />
                {warehouse.location}, {warehouse.city}, {warehouse.state} — {warehouse.pincode}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <StarIcon className="fill-amber-400 text-amber-400" />
              <span className="font-semibold">{warehouse.rating}</span>
              <span className="text-muted-foreground">
                ({warehouse.reviewCount} verified reviews)
              </span>
            </div>

            <p className="text-base leading-relaxed text-muted-foreground">
              {warehouse.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/30 p-4"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <spec.icon />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="font-semibold">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>

          <Card className="border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading">Features & amenities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid gap-3 sm:grid-cols-2">
                {warehouse.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 rounded-lg bg-primary/5 px-3 py-2 text-sm"
                  >
                    <CheckIcon className="text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="sticky top-24 overflow-hidden border-primary/20 shadow-xl shadow-primary/10">
            <div className="bg-gradient-to-br from-primary to-primary/80 px-6 py-5 text-primary-foreground">
              <p className="text-sm font-medium opacity-90">
                {warehouse.listingType === "lease" ? "Monthly lease rate" : "Purchase price"}
              </p>
              <p className="font-heading text-4xl font-bold tracking-tight">
                {formatPrice(warehouse)}
              </p>
            </div>
            <CardContent className="flex flex-col gap-4 pt-6">
              <AddToCartButton warehouse={warehouse} size="lg" className="w-full shadow-md shadow-primary/20" />
              <Separator />
              <p className="text-center text-xs leading-relaxed text-muted-foreground">
                Reserve or begin purchase instantly. Our team confirms within 24 hours — no payment
                required for this demo.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
