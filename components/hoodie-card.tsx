"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/app/context/CartContext"

interface HoodieCardProps {
  id: number
  name: string
  price: number
  image1: string
  image2: string
  description: string
}

export function HoodieCard({ id, name, price, image1, image2, description }: HoodieCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    addToCart({
      id,
      name,
      price,
      quantity: 1,
      type: "item",
    })
  }

  return (
    <div className="bg-dark-800 rounded-lg overflow-hidden">
      <div
        className="relative aspect-square"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Image
          src={isHovered ? image2 : image1}
          alt={name}
          fill
          className="object-cover transition-opacity duration-300 rounded-[15px]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-black">{name}</h3>
        <p className="text-sm text-black mb-2">{description}</p>
        <p className="text-black mb-4">Rp. {price}</p>

        <Button
          className="w-full rounded-[10px] bg-black text-white hover:bg-gray-900"
          variant="outline"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}