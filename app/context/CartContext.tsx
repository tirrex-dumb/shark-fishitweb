"use client"

import React, { createContext, useContext, useState } from "react"

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  type: "item" | "service"
}

interface CartContextType {
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number, type: "item" | "service") => void
  updateQuantity: (id: number, type: "item" | "service", quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = (item: CartItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id && i.type === item.type)
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id && i.type === item.type
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        )
      }
      return [...prevCart, item]
    })
  }

  const removeFromCart = (id: number, type: "item" | "service") => {
    setCart((prevCart) => prevCart.filter((i) => !(i.id === id && i.type === type)))
  }

  const updateQuantity = (id: number, type: "item" | "service", quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, type)
      return
    }
    setCart((prevCart) =>
      prevCart.map((i) =>
        i.id === id && i.type === type ? { ...i, quantity } : i
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within CartProvider")
  }
  return context
}