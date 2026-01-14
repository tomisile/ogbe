"use client"

import { useState } from "react"
import { ArrowLeft, MapPin, CreditCard, Truck, Shield, ChevronDown, ChevronUp, Check } from "lucide-react"
import Link from "next/link"

const cartItems = [
  {
    id: 1,
    name: "Benin Bronze Leopard Head",
    seller: "Master Osaze Bronze Works",
    price: 450000,
    quantity: 1,
    image: "/benin-bronze-leopard-sculpture.jpg",
    verified: true,
  },
  {
    id: 2,
    name: "Igbu Ododo Hand-Woven Cloth",
    seller: "Mama Egbe Weavers",
    price: 85000,
    quantity: 2,
    image: "/african-traditional-woven-cloth-colorful.jpg",
    verified: true,
  },
  {
    id: 3,
    name: "Premium Palm Oil (5L)",
    seller: "Okoro Farms",
    price: 12000,
    quantity: 1,
    image: "/red-palm-oil-bottle-nigerian.jpg",
    verified: true,
  },
]

const deliveryOptions = [
  { id: "standard", name: "Standard Delivery", time: "5-7 days", price: 2500 },
  { id: "express", name: "Express Delivery", time: "2-3 days", price: 5000 },
  { id: "pickup", name: "Local Pickup", time: "Same day", price: 0 },
]

const paymentMethods = [
  { id: "transfer", name: "Bank Transfer", icon: "🏦", description: "Pay via direct bank transfer" },
  { id: "opay", name: "OPay", icon: "📱", description: "Mobile money payment" },
  { id: "card", name: "Card Payment", icon: "💳", description: "Debit/Credit card" },
  { id: "escrow", name: "Escrow Protection", icon: "🛡️", description: "Secure buyer-seller protection" },
]

export function CheckoutScreen() {
  const [selectedDelivery, setSelectedDelivery] = useState("standard")
  const [selectedPayment, setSelectedPayment] = useState("escrow")
  const [expandedSection, setExpandedSection] = useState<string | null>("items")
  const [giftWrap, setGiftWrap] = useState(false)

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = deliveryOptions.find((d) => d.id === selectedDelivery)?.price || 0
  const giftWrapFee = giftWrap ? 1500 : 0
  const total = subtotal + deliveryFee + giftWrapFee

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F5" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderBottom: "1px solid #E8E0D5" }}
      >
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-xl transition-colors" style={{ backgroundColor: "#F5F0E8" }}>
              <ArrowLeft className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🧺</span>
              <div>
                <h1 className="font-serif font-bold text-xl" style={{ color: "#2C1810" }}>
                  Your Ekete
                </h1>
                <p className="text-xs" style={{ color: "#8B5A2B" }}>
                  Checkout • {cartItems.length} items
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 pb-32">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {["Review", "Delivery", "Payment", "Confirm"].map((step, index) => (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-1"
                  style={{
                    backgroundColor: index === 0 ? "#8B5A2B" : "#E8E0D5",
                    color: index === 0 ? "#FAF8F5" : "#4A3728",
                  }}
                >
                  {index === 0 ? <Check className="w-5 h-5" /> : index + 1}
                </div>
                <span className="text-xs font-medium" style={{ color: index === 0 ? "#8B5A2B" : "#4A3728" }}>
                  {step}
                </span>
              </div>
              {index < 3 && (
                <div
                  className="w-8 sm:w-16 h-0.5 mx-2"
                  style={{ backgroundColor: index === 0 ? "#8B5A2B" : "#E8E0D5" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Cart Items Section */}
        <section className="mb-6">
          <button
            onClick={() => toggleSection("items")}
            className="w-full flex items-center justify-between p-4 rounded-xl mb-2"
            style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">📦</span>
              <span className="font-semibold" style={{ color: "#2C1810" }}>
                Items in your Ekete ({cartItems.length})
              </span>
            </div>
            {expandedSection === "items" ? (
              <ChevronUp className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            ) : (
              <ChevronDown className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            )}
          </button>

          {expandedSection === "items" && (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-xl"
                  style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
                >
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-sm" style={{ color: "#2C1810" }}>
                          {item.name}
                        </h3>
                        <p className="text-xs" style={{ color: "#8B5A2B" }}>
                          {item.seller}
                        </p>
                        {item.verified && (
                          <span
                            className="inline-flex items-center gap-1 text-xs mt-1 px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: "rgba(45, 80, 22, 0.1)", color: "#2D5016" }}
                          >
                            <Check className="w-3 h-3" /> Edo-Certified
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-bold" style={{ color: "#2C1810" }}>
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-xs" style={{ color: "#4A3728" }}>
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Delivery Address */}
        <section className="p-4 rounded-xl mb-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            <span className="font-semibold" style={{ color: "#2C1810" }}>
              Delivery Address
            </span>
          </div>
          <div className="p-4 rounded-lg" style={{ backgroundColor: "#F5F0E8", border: "2px dashed #D4C5B5" }}>
            <p className="font-medium" style={{ color: "#2C1810" }}>
              Osaze Ogiemwonyi
            </p>
            <p className="text-sm mt-1" style={{ color: "#4A3728" }}>
              15 Akpakpava Road, GRA
            </p>
            <p className="text-sm" style={{ color: "#4A3728" }}>
              Benin City, Edo State
            </p>
            <button className="mt-3 text-sm font-semibold" style={{ color: "#8B5A2B" }}>
              Change Address →
            </button>
          </div>
        </section>

        {/* Delivery Options */}
        <section className="p-4 rounded-xl mb-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <div className="flex items-center gap-3 mb-4">
            <Truck className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            <span className="font-semibold" style={{ color: "#2C1810" }}>
              Delivery Method
            </span>
          </div>
          <div className="space-y-3">
            {deliveryOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedDelivery(option.id)}
                className="w-full flex items-center justify-between p-4 rounded-lg transition-all"
                style={{
                  backgroundColor: selectedDelivery === option.id ? "rgba(139, 90, 43, 0.1)" : "#F5F0E8",
                  border: selectedDelivery === option.id ? "2px solid #8B5A2B" : "2px solid transparent",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                    style={{
                      borderColor: selectedDelivery === option.id ? "#8B5A2B" : "#D4C5B5",
                    }}
                  >
                    {selectedDelivery === option.id && (
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#8B5A2B" }} />
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-medium" style={{ color: "#2C1810" }}>
                      {option.name}
                    </p>
                    <p className="text-xs" style={{ color: "#4A3728" }}>
                      {option.time}
                    </p>
                  </div>
                </div>
                <span className="font-semibold" style={{ color: "#8B5A2B" }}>
                  {option.price === 0 ? "Free" : `₦${option.price.toLocaleString()}`}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Gift Wrap Option (Diaspora Feature) */}
        <section
          className="p-4 rounded-xl mb-6"
          style={{
            background: "linear-gradient(135deg, rgba(139, 21, 56, 0.05) 0%, rgba(201, 166, 107, 0.1) 100%)",
            border: "1px solid #E8E0D5",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎁</span>
              <div>
                <p className="font-semibold" style={{ color: "#2C1810" }}>
                  Traditional Gift Wrapping
                </p>
                <p className="text-xs" style={{ color: "#4A3728" }}>
                  Wrapped in Edo heritage style (+₦1,500)
                </p>
              </div>
            </div>
            <button
              onClick={() => setGiftWrap(!giftWrap)}
              className="w-14 h-8 rounded-full transition-all relative"
              style={{ backgroundColor: giftWrap ? "#8B5A2B" : "#D4C5B5" }}
            >
              <div
                className="absolute top-1 w-6 h-6 rounded-full bg-white transition-all"
                style={{ left: giftWrap ? "calc(100% - 28px)" : "4px" }}
              />
            </button>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="p-4 rounded-xl mb-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <div className="flex items-center gap-3 mb-4">
            <CreditCard className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            <span className="font-semibold" style={{ color: "#2C1810" }}>
              Payment Method
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedPayment(method.id)}
                className="flex flex-col items-center p-4 rounded-lg transition-all"
                style={{
                  backgroundColor: selectedPayment === method.id ? "rgba(139, 90, 43, 0.1)" : "#F5F0E8",
                  border: selectedPayment === method.id ? "2px solid #8B5A2B" : "2px solid transparent",
                }}
              >
                <span className="text-2xl mb-2">{method.icon}</span>
                <p className="font-medium text-sm text-center" style={{ color: "#2C1810" }}>
                  {method.name}
                </p>
                <p className="text-xs text-center mt-1" style={{ color: "#4A3728" }}>
                  {method.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Escrow Protection Banner */}
        {selectedPayment === "escrow" && (
          <section
            className="p-4 rounded-xl mb-6"
            style={{ backgroundColor: "rgba(45, 80, 22, 0.1)", border: "1px solid rgba(45, 80, 22, 0.3)" }}
          >
            <div className="flex items-start gap-3">
              <Shield className="w-6 h-6 mt-0.5" style={{ color: "#2D5016" }} />
              <div>
                <p className="font-semibold" style={{ color: "#2D5016" }}>
                  Escrow Protection Active
                </p>
                <p className="text-sm mt-1" style={{ color: "#3D6B22" }}>
                  Your payment is held securely until you confirm delivery. This protects both buyers and sellers.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Order Summary */}
        <section className="p-4 rounded-xl" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <h3 className="font-semibold mb-4" style={{ color: "#2C1810" }}>
            Order Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span style={{ color: "#4A3728" }}>Subtotal</span>
              <span className="font-medium" style={{ color: "#2C1810" }}>
                ₦{subtotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: "#4A3728" }}>Delivery</span>
              <span className="font-medium" style={{ color: "#2C1810" }}>
                {deliveryFee === 0 ? "Free" : `₦${deliveryFee.toLocaleString()}`}
              </span>
            </div>
            {giftWrap && (
              <div className="flex justify-between">
                <span style={{ color: "#4A3728" }}>Gift Wrapping</span>
                <span className="font-medium" style={{ color: "#2C1810" }}>
                  ₦{giftWrapFee.toLocaleString()}
                </span>
              </div>
            )}
            <div className="pt-3 border-t" style={{ borderColor: "#E8E0D5" }}>
              <div className="flex justify-between">
                <span className="font-bold" style={{ color: "#2C1810" }}>
                  Total
                </span>
                <span className="font-bold text-xl" style={{ color: "#8B5A2B" }}>
                  ₦{total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Bottom CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 backdrop-blur-md"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderTop: "1px solid #E8E0D5" }}
      >
        <div className="max-w-3xl mx-auto">
          <button
            className="w-full py-4 rounded-xl font-bold text-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
          >
            Complete Order • ₦{total.toLocaleString()}
          </button>
          <p className="text-center text-xs mt-2" style={{ color: "#4A3728" }}>
            By placing this order, you agree to our Terms of Service
          </p>
        </div>
      </div>
    </div>
  )
}
