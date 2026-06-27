import { SiteHeader } from "@/components/site-header"

export default function WarehouseLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh bg-background">
      <SiteHeader />
      {children}
    </div>
  )
}
