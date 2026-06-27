import {
  Building2Icon,
  PackageIcon,
  SnowflakeIcon,
  FactoryIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { type WarehouseCategory } from "@/lib/warehouses"

const categoryIcons: Record<WarehouseCategory, typeof Building2Icon> = {
  distribution: PackageIcon,
  "cold-storage": SnowflakeIcon,
  fulfillment: Building2Icon,
  manufacturing: FactoryIcon,
}

type WarehouseVisualProps = {
  imageColor: string
  category: WarehouseCategory
  className?: string
  size?: "xs" | "sm" | "lg"
}

export function WarehouseVisual({
  imageColor,
  category,
  className,
  size = "sm",
}: WarehouseVisualProps) {
  const Icon = categoryIcons[category]
  const isCompact = size === "xs"

  return (
    <div
      className={cn(
        "group/visual relative overflow-hidden bg-gradient-to-br",
        imageColor,
        size === "lg" && "min-h-72",
        size === "sm" && "h-48",
        size === "xs" && "size-16",
        className
      )}
    >
      {!isCompact ? (
        <>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

          <svg
            className="absolute inset-x-0 bottom-0 h-3/5 w-full text-white/20 transition-transform duration-500 group-hover/visual:scale-105"
            viewBox="0 0 400 120"
            preserveAspectRatio="none"
            aria-hidden
          >
            <rect x="20" y="40" width="80" height="80" fill="currentColor" />
            <rect x="110" y="20" width="100" height="100" fill="currentColor" opacity="0.7" />
            <rect x="220" y="50" width="70" height="70" fill="currentColor" opacity="0.5" />
            <rect x="300" y="30" width="90" height="90" fill="currentColor" opacity="0.8" />
            <rect x="35" y="55" width="18" height="25" fill="rgba(0,0,0,0.25)" />
            <rect x="130" y="45" width="22" height="30" fill="rgba(0,0,0,0.25)" />
            <rect x="235" y="70" width="16" height="22" fill="rgba(0,0,0,0.25)" />
          </svg>

          <div className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md ring-1 ring-white/20">
            <Icon />
          </div>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/10">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Premium listing
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-white/80">
          <Icon />
        </div>
      )}
    </div>
  )
}
