export type ListingType = "lease" | "purchase"
export type WarehouseCategory = "distribution" | "cold-storage" | "fulfillment" | "manufacturing"

export type Warehouse = {
  id: string
  name: string
  category: WarehouseCategory
  listingType: ListingType
  location: string
  city: string
  state: string
  pincode: string
  sizeSqFt: number
  price: number
  available: boolean
  rating: number
  reviewCount: number
  clearHeightM: number
  loadingDocks: number
  climateControlled: boolean
  features: string[]
  description: string
  imageColor: string
}

export const warehouses: Warehouse[] = [
  {
    id: "wh-001",
    name: "JNPT Logistics Park",
    category: "distribution",
    listingType: "lease",
    location: "Plot 14, Taloja MIDC Road",
    city: "Navi Mumbai",
    state: "Maharashtra",
    pincode: "410208",
    sizeSqFt: 85000,
    price: 3800000,
    available: true,
    rating: 4.8,
    reviewCount: 42,
    clearHeightM: 10,
    loadingDocks: 12,
    climateControlled: false,
    features: ["24/7 access", "Rail siding", "Cross-dock bays", "CCTV & security"],
    description:
      "Grade-A distribution hub near JNPT port with excellent NH-48 connectivity. Ideal for import/export, FMCG, and regional fulfillment across western India.",
    imageColor: "from-slate-700 to-slate-900",
  },
  {
    id: "wh-002",
    name: "Manesar Cold Chain Hub",
    category: "cold-storage",
    listingType: "lease",
    location: "Sector 7, IMT Manesar",
    city: "Gurugram",
    state: "Haryana",
    pincode: "122050",
    sizeSqFt: 42000,
    price: 2850000,
    available: true,
    rating: 4.6,
    reviewCount: 28,
    clearHeightM: 8.5,
    loadingDocks: 8,
    climateControlled: true,
    features: [
      "Multi-temperature zones",
      "Blast freezing",
      "FSSAI compliant",
      "DG backup power",
    ],
    description:
      "Multi-temperature cold storage serving food, dairy, and pharma clients across NCR and north India corridors.",
    imageColor: "from-sky-700 to-cyan-900",
  },
  {
    id: "wh-003",
    name: "Whitefield Fulfillment Centre",
    category: "fulfillment",
    listingType: "purchase",
    location: "ITPL Main Road, Whitefield",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560066",
    sizeSqFt: 120000,
    price: 850000000,
    available: true,
    rating: 4.9,
    reviewCount: 19,
    clearHeightM: 11,
    loadingDocks: 18,
    climateControlled: true,
    features: [
      "E-commerce ready",
      "Sortation mezzanine",
      "Office block",
      "EV fleet charging",
    ],
    description:
      "Purpose-built e-commerce fulfillment centre with high clear heights and automated sortation — minutes from Bengaluru airport.",
    imageColor: "from-emerald-700 to-teal-900",
  },
  {
    id: "wh-004",
    name: "Chakan Manufacturing Hub",
    category: "manufacturing",
    listingType: "lease",
    location: "Chakan Industrial Area, Phase 2",
    city: "Pune",
    state: "Maharashtra",
    pincode: "410501",
    sizeSqFt: 65000,
    price: 2400000,
    available: true,
    rating: 4.4,
    reviewCount: 31,
    clearHeightM: 7.5,
    loadingDocks: 6,
    climateControlled: false,
    features: ["Heavy power load", "EOT crane provision", "Drive-in bays", "Wide truck court"],
    description:
      "Flexible manufacturing and assembly space in the auto-industrial belt with reinforced floors and heavy utility capacity.",
    imageColor: "from-amber-700 to-orange-900",
  },
  {
    id: "wh-005",
    name: "Chennai Portside Logistics",
    category: "distribution",
    listingType: "lease",
    location: "Ennore Express Highway",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600120",
    sizeSqFt: 95000,
    price: 4200000,
    available: false,
    rating: 4.7,
    reviewCount: 36,
    clearHeightM: 9,
    loadingDocks: 14,
    climateControlled: true,
    features: [
      "Near Chennai port",
      "Bonded warehouse",
      "Sortation mezzanine",
      "LED & solar ready",
    ],
    description:
      "Strategic port-adjacent facility for time-sensitive distribution across Tamil Nadu and southern India.",
    imageColor: "from-indigo-700 to-violet-900",
  },
  {
    id: "wh-006",
    name: "Hyderabad Cross-Dock Terminal",
    category: "fulfillment",
    listingType: "purchase",
    location: "Shamshabad Logistics Park",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "501218",
    sizeSqFt: 78000,
    price: 620000000,
    available: true,
    rating: 4.5,
    reviewCount: 24,
    clearHeightM: 8.5,
    loadingDocks: 16,
    climateControlled: false,
    features: [
      "Cross-dock design",
      "Yard storage",
      "Trailer parking",
      "Weighbridge on-site",
    ],
    description:
      "High-throughput cross-dock terminal at the intersection of NH-44 and ORR — ideal for FMCG and 3PL operators.",
    imageColor: "from-rose-700 to-red-900",
  },
]

export const categoryLabels: Record<WarehouseCategory, string> = {
  distribution: "Distribution",
  "cold-storage": "Cold Storage",
  fulfillment: "Fulfillment",
  manufacturing: "Manufacturing",
}

export function getWarehouseById(id: string): Warehouse | undefined {
  return warehouses.find((warehouse) => warehouse.id === id)
}

export function formatAmount(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatPrice(warehouse: Warehouse): string {
  if (warehouse.listingType === "lease") {
    return `${formatAmount(warehouse.price)}/mo`
  }
  return formatAmount(warehouse.price)
}

export function formatSize(sqFt: number): string {
  const formatted = sqFt.toLocaleString("en-IN")
  if (sqFt >= 1000) {
    return `${Math.round(sqFt / 1000).toLocaleString("en-IN")}k sq. ft.`
  }
  return `${formatted} sq. ft.`
}

export function formatClearHeight(meters: number): string {
  return `${meters} m`
}
