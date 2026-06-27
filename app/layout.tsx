import type { Metadata } from "next"
import { Geist, Geist_Mono, Syne } from "next/font/google"

import { Toaster } from "@/components/ui/sonner"
import { ThemeProvider } from "@/components/theme-provider"
import { CartProvider } from "@/lib/cart"
import { cn } from "@/lib/utils"

import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800"],
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "WarehouseHub — Warehouse Listings & Purchasing in India",
  description:
    "Browse warehouse listings across India with detailed specs, filter by city and category, and lease or purchase industrial space in INR.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        syne.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <CartProvider>
            {children}
            <Toaster richColors closeButton position="top-right" />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
