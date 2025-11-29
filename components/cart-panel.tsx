"use client"

import { useState } from "react"
import { useCart } from "@/app/context/CartContext"
import { Button } from "@/components/ui/button"

export function CartPanel() {
  const { cart, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value)
  }

  const generateCheckoutMessage = () => {
    const itemList = cart
      .map((item) => `- ${item.name} x${item.quantity} (Rp. ${item.price * item.quantity})`)
      .join("\n")
    return `Halo, saya ingin membeli:\n\n${itemList}\n\nTotal: ${formatCurrency(getCartTotal())}\n\nBisa diproses?`
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateCheckoutMessage())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <>
      {/* Cart Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-black text-white p-4 rounded-full shadow-lg hover:bg-gray-900 transition-colors"
        aria-label="Open cart"
      >
        🛒 {cart.length > 0 && <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">{cart.length}</span>}
      </button>

      {/* Cart Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-dark-900 border border-gray-800 rounded-2xl shadow-xl w-80 max-h-96 overflow-y-auto">
          <div className="sticky top-0 bg-dark-900 border-b border-gray-800 p-4 flex justify-between items-center rounded-t-2xl">
            <h3 className="text-lg font-semibold text-gray-100">Keranjang</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-200">
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="p-4 text-center text-gray-400">
              <p>Keranjang kosong</p>
            </div>
          ) : (
            <>
              <div className="p-4 space-y-3">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.type}`} className="bg-dark-800 p-3 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-100">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.type}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.type)}
                        className="text-gray-400 hover:text-red-500 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-300">Rp. {item.price}</p>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.type, item.quantity - 1)}
                          className="bg-gray-700 text-white px-2 py-1 rounded text-xs hover:bg-gray-600"
                        >
                          -
                        </button>
                        <span className="text-sm text-gray-100 w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.type, item.quantity + 1)}
                          className="bg-gray-700 text-white px-2 py-1 rounded text-xs hover:bg-gray-600"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-800 p-4 space-y-2">
                <div className="flex justify-between items-center text-lg font-semibold text-gray-100">
                  <span>Total:</span>
                  <span>{formatCurrency(getCartTotal())}</span>
                </div>
                <Button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full rounded-[10px] bg-black text-white hover:bg-gray-900"
                  variant="outline"
                >
                  Checkout
                </Button>
                <button
                  onClick={clearCart}
                  className="w-full text-sm text-gray-400 hover:text-gray-200"
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          onClick={() => setShowCheckoutModal(false)}
        >
          <div
            className="bg-dark-900 text-gray-100 p-5 rounded-xl w-full max-w-sm shadow-lg border border-gray-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h4 className="text-lg font-semibold">Checkout</h4>
                <p className="text-sm text-gray-400">Copy teks dan kirim ke Discord DM</p>
              </div>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="text-gray-400 hover:text-gray-200 rounded-md p-1"
              >
                ✕
              </button>
            </div>

            <textarea
              readOnly
              className="w-full bg-dark-800 border border-gray-800 text-sm text-black p-3 rounded-md mb-3 resize-none focus:outline-none"
              rows={6}
              value={generateCheckoutMessage()}
            />

            <div className="flex gap-2">
              <Button onClick={handleCopy} className="flex-1" variant="default">
                {copied ? "Copied" : "Copy"}
              </Button>

              <Button asChild variant="outline" className="flex-none rounded-[10px]">
                <a
                  href="https://discord.com/users/583267582426087430"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowCheckoutModal(false)}
                  className="inline-flex items-center justify-center px-4 py-2"
                >
                  Open DM
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}