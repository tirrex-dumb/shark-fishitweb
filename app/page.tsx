import { HoodieCard } from "@/components/hoodie-card"
import { ServiceCard } from "@/components/ServiceCard"
import { CartPanel } from "@/components/cart-panel"
import { AutoSliderBanner } from "@/components/auto-slider-banner"

export default function Home() {
  const hoodies = [
    {
      id: 1,
      name: "Secret Tumbal",
      description: "Qty: 50+pcs (Buy 10 Get 1 Bonus)",
      price: 5000,
      image1: "https://i.ibb.co.com/wr6wyTNc/Shopee-thumbnail-fish-it.png",
      image2: "https://i.imgur.com/VmQYfDo.jpeg",
    },
    {
      id: 2,
      name: "MAX TON Frostborn",
      description: "Qty: 1 (not mutation but waiting for sultan)",
      price: 99999,
      image1: "https://i.ibb.co.com/LhzynbD0/MAX-FROSTBORN.png",
      image2: "https://i.imgur.com/eK7MkTu.png", 
    },
    {
      id: 3,
      name: "Robot Kraken",
      description: "Qty: 1",
      price: 20000,
      image1: "https://i.imgur.com/cVs5gOL.png",
      image2: "https://i.imgur.com/Wrqfd7C.png",
    },
    {
      id: 4,
      name: "Scared Guardian Squid",
      description: "Qty: 2",
      price: 7000,
      image1: "https://i.imgur.com/doeyUgJ.png",
      image2: "https://imgop.itemku.com/?url=https%3A%2F%2Fd1x91p7vw3vuq8.cloudfront.net%2Fitemku-upload%2F20251111%2F30uvk6ab36cnvmvaonyow_thumbnail.jpg&w=1033&q=75",
    },
  ]

  const services = [
    {
      id: 1,
      title: "Care your Redfinger",
      description: "Solution if you are busy and don't have time to maintain your redfinger account",
      price: 9000,
    },
    {
      id: 2,
      title: "Quest Ghostfinn Rod",
      description: "If you stuck in quest ghostfinn rod, we can help you",
      price: 25000,
    },
    {
      id: 3,
      title: "Quest Element Rod",
      description: "Element Rod is hard to get, let us help you complete the quest",
      price: 70000,
    },
    {
      id: 4,
      title: "Cinematic Video",
      description: "Want to have a cinematic video of your fishing adventure? We can make it for you",
      price: "Contact",
    },
  ]

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <AutoSliderBanner />

      <section id="product-section" className="w-full py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold text-center text-black">Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hoodies.map((hoodie) => (
              <HoodieCard key={hoodie.id} {...hoodie} />
            ))}
          </div>
        </div>
      </section>

      <section id="service-section" className="w-full py-12 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-3xl font-bold text-center text-black">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      <CartPanel />
    </main>
  )
}