"use client"

import * as React from "react"
import { FilterIcon, SearchIcon } from "lucide-react"

import { WarehouseCard } from "@/components/warehouse-card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"
import {
  categoryLabels,
  warehouses,
  type ListingType,
  type WarehouseCategory,
} from "@/lib/warehouses"

const categoryFilterLabels: Record<WarehouseCategory | "all", string> = {
  all: "All categories",
  ...categoryLabels,
}

const listingTypeLabels: Record<ListingType | "all", string> = {
  all: "All types",
  lease: "For Lease",
  purchase: "For Sale",
}

const availabilityLabels = {
  all: "All listings",
  available: "Available only",
} as const

export function WarehouseListing() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState<WarehouseCategory | "all">("all")
  const [listingType, setListingType] = React.useState<ListingType | "all">("all")
  const [availability, setAvailability] = React.useState<"all" | "available">("all")

  const filtered = React.useMemo(() => {
    return warehouses.filter((warehouse) => {
      const matchesQuery =
        query.trim() === "" ||
        warehouse.name.toLowerCase().includes(query.toLowerCase()) ||
        warehouse.city.toLowerCase().includes(query.toLowerCase()) ||
        warehouse.state.toLowerCase().includes(query.toLowerCase())

      const matchesCategory = category === "all" || warehouse.category === category
      const matchesType = listingType === "all" || warehouse.listingType === listingType
      const matchesAvailability =
        availability === "all" || (availability === "available" && warehouse.available)

      return matchesQuery && matchesCategory && matchesType && matchesAvailability
    })
  }, [query, category, listingType, availability])

  const propertyCountLabel = `${filtered.length} ${filtered.length === 1 ? "property" : "properties"} available`

  return (
    <div id="listings" className="flex scroll-mt-24 flex-col gap-10">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl font-bold tracking-tight">Featured listings</h2>
          <p className="mt-1 text-muted-foreground">{propertyCountLabel}</p>
        </div>
      </div>

      <section className="rounded-2xl border border-border/60 bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <FilterIcon />
          Refine your search
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
          <div className="relative min-w-0 flex-1 lg:min-w-72">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="h-10 border-border/60 bg-background pl-9"
              placeholder="Search by name or location..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <Select
            value={category}
            onValueChange={(value) => setCategory(value as WarehouseCategory | "all")}
          >
            <SelectTrigger className="h-10 w-full border-border/60 bg-background lg:w-44">
              <span className="truncate">{categoryFilterLabels[category]}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All categories</SelectItem>
                {Object.entries(categoryLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={listingType}
            onValueChange={(value) => setListingType(value as ListingType | "all")}
          >
            <SelectTrigger className="h-10 w-full border-border/60 bg-background lg:w-36">
              <span className="truncate">{listingTypeLabels[listingType]}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="lease">For Lease</SelectItem>
                <SelectItem value="purchase">For Sale</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          <Select
            value={availability}
            onValueChange={(value) => setAvailability(value as "all" | "available")}
          >
            <SelectTrigger className="h-10 w-full border-border/60 bg-background lg:w-40">
              <span className="truncate">{availabilityLabels[availability]}</span>
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">All listings</SelectItem>
                <SelectItem value="available">Available only</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-16 text-center">
          <p className="font-heading text-lg font-semibold">No matches found</p>
          <p className="mt-2 text-muted-foreground">
            Try adjusting your filters or search terms.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((warehouse, index) => (
            <div
              key={warehouse.id}
              className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
              style={{ animationDelay: `${index * 75}ms`, animationDuration: "500ms" }}
            >
              <WarehouseCard warehouse={warehouse} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
