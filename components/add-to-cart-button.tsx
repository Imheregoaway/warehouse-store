"use client"

import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart"
import { type Warehouse } from "@/lib/warehouses"
import { cn } from "@/lib/utils"

type AddToCartButtonProps = {
  warehouse: Warehouse
  className?: string
  size?: React.ComponentProps<typeof Button>["size"]
}

export function AddToCartButton({ warehouse, className, size }: AddToCartButtonProps) {
  const { addItem } = useCart()

  function handleAdd() {
    if (!warehouse.available) {
      toast.error("This warehouse is not currently available.")
      return
    }

    addItem(warehouse.id)
    toast.success(`${warehouse.name} added to cart`)
  }

  return (
    <Button
      className={cn(className)}
      size={size}
      disabled={!warehouse.available}
      onClick={handleAdd}
    >
      {warehouse.available ? "Add to Cart" : "Unavailable"}
    </Button>
  )
}
