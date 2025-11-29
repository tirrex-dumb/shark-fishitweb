"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/app/context/CartContext"

interface ServiceCardProps {
  id: number
  title: string
  description: string
  price?: number | string
}

export function ServiceCard({ id, title, description, price }: ServiceCardProps) {
  const { addToCart } = useCart()

  const numPrice = typeof price === "string" ? 0 : price || 0

  const handleAddToCart = () => {
    addToCart({
      id,
      name: title,
      price: numPrice,
      quantity: 1,
      type: "service",
    })
  }

  const priceLabel = price !== undefined ? `Rp. ${price}` : null

  return (
    <div
      className="bg-dark-800 border border-black p-6 rounded-[17px] text-center hover:shadow-lg transition-shadow cursor-pointer"
    >
      <h3 className="text-xl font-semibold text-black mb-2">{title}</h3>
      {priceLabel && <p className="text-sm font-medium text-black mb-2">{priceLabel}</p>}
      <p className="text-black mb-4">{description}</p>
      <Button
        className="w-full rounded-[10px] bg-black text-white hover:bg-gray-900"
        variant="outline"
        onClick={handleAddToCart}
      >
        Add to Cart
      </Button>
    </div>
  )
}