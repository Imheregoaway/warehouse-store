"use client"

import * as React from "react"

import { getWarehouseById, type Warehouse } from "@/lib/warehouses"

export type CartItem = {
  warehouseId: string
  quantity: number
}

type CartContextValue = {
  items: CartItem[]
  addItem: (warehouseId: string) => void
  removeItem: (warehouseId: string) => void
  updateQuantity: (warehouseId: string, quantity: number) => void
  clearCart: () => void
  itemCount: number
  getLineItems: () => Array<{ warehouse: Warehouse; quantity: number }>
  subtotal: number
}

const CartContext = React.createContext<CartContextValue | null>(null)

const STORAGE_KEY = "warehouse-store-cart"

function readStoredCart(): CartItem[] {
  if (typeof window === "undefined") {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])

  React.useEffect(() => {
    setItems(readStoredCart())
  }, [])

  React.useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = React.useCallback((warehouseId: string) => {
    setItems((current) => {
      const existing = current.find((item) => item.warehouseId === warehouseId)
      if (existing) {
        return current.map((item) =>
          item.warehouseId === warehouseId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...current, { warehouseId, quantity: 1 }]
    })
  }, [])

  const removeItem = React.useCallback((warehouseId: string) => {
    setItems((current) => current.filter((item) => item.warehouseId !== warehouseId))
  }, [])

  const updateQuantity = React.useCallback((warehouseId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((current) => current.filter((item) => item.warehouseId !== warehouseId))
      return
    }

    setItems((current) =>
      current.map((item) =>
        item.warehouseId === warehouseId ? { ...item, quantity } : item
      )
    )
  }, [])

  const clearCart = React.useCallback(() => {
    setItems([])
  }, [])

  const getLineItems = React.useCallback(() => {
    return items
      .map((item) => {
        const warehouse = getWarehouseById(item.warehouseId)
        if (!warehouse) {
          return null
        }
        return { warehouse, quantity: item.quantity }
      })
      .filter((item): item is { warehouse: Warehouse; quantity: number } => item !== null)
  }, [items])

  const subtotal = React.useMemo(() => {
    return getLineItems().reduce((total, line) => {
      return total + line.warehouse.price * line.quantity
    }, 0)
  }, [getLineItems])

  const itemCount = React.useMemo(() => {
    return items.reduce((count, item) => count + item.quantity, 0)
  }, [items])

  const value = React.useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      getLineItems,
      subtotal,
    }),
    [items, addItem, removeItem, updateQuantity, clearCart, itemCount, getLineItems, subtotal]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = React.useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}
