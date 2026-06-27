import Link from "next/link"
import { MapPinIcon, StarIcon, TruckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { WarehouseVisual } from "@/components/warehouse-visual"
import {
  categoryLabels,
  formatPrice,
  formatSize,
  type Warehouse,
} from "@/lib/warehouses"

type WarehouseCardProps = {
  warehouse: Warehouse
}

export function WarehouseCard({ warehouse }: WarehouseCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/60 pt-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl hover:shadow-primary/10">
      <WarehouseVisual
        imageColor={warehouse.imageColor}
        category={warehouse.category}
        className="transition-transform duration-500 group-hover:scale-[1.02]"
      />

      <CardHeader className="gap-3 pb-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {categoryLabels[warehouse.category]}
          </Badge>
          <Badge variant={warehouse.available ? "default" : "outline"}>
            {warehouse.available ? "Available" : "Leased"}
          </Badge>
        </div>
        <CardTitle className="text-xl leading-snug">{warehouse.name}</CardTitle>
        <CardDescription className="flex items-center gap-1">
          <MapPinIcon />
          {warehouse.city}, {warehouse.state}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4">
        <div className="flex items-end justify-between gap-2 rounded-xl bg-muted/50 p-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {warehouse.listingType === "lease" ? "Monthly lease" : "Purchase price"}
            </p>
            <p className="font-heading text-2xl font-bold text-primary">
              {formatPrice(warehouse)}
            </p>
          </div>
          <p className="text-right text-sm font-medium">{formatSize(warehouse.sizeSqFt)}</p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <StarIcon className="fill-amber-400 text-amber-400" />
            <span className="font-semibold text-foreground">{warehouse.rating}</span>
            <span>({warehouse.reviewCount})</span>
          </div>
          <span className="flex items-center gap-1 text-muted-foreground">
            <TruckIcon />
            {warehouse.loadingDocks} docks
          </span>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {warehouse.description}
        </p>
      </CardContent>

      <CardFooter className="flex gap-2 pt-2">
        <Button
          render={<Link href={`/warehouses/${warehouse.id}`} />}
          variant="outline"
          className="flex-1"
        >
          View Details
        </Button>
        <AddToCartButton warehouse={warehouse} className="flex-1 shadow-sm shadow-primary/20" />
      </CardFooter>
    </Card>
  )
}
