"use client"

import { useState } from "react"
import { ArrowLeft, Globe, Gift, Truck, CreditCard, Check, ChevronRight } from "lucide-react"
import Link from "next/link"

export function DiasporaPortalScreen() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD")

  const currencies = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  ]

  const giftPackages = [
    {
      id: 1,
      name: "Ẹdọ Comfort Package",
      description: "Essential food items for the family",
      items: ["Yams (10kg)", "Palm Oil (5L)", "Crayfish (1kg)", "Stockfish (2 pieces)"],
      priceNaira: 95000,
      image: "/nigerian-food-package-gift-basket-yam-palm-oil.jpg",
    },
    {
      id: 2,
      name: "Royal Heritage Gift",
      description: "Premium cultural items and delicacies",
      items: ["Coral Bead Bracelet", "Kola Nuts (ceremonial)", "Ogbono (2kg)", "Pepper Soup Spices"],
      priceNaira: 185000,
      image: "/nigerian-gift-box-coral-beads-traditional-items.jpg",
    },
    {
      id: 3,
      name: "Festival Bundle",
      description: "Everything for celebration",
      items: ["Traditional Wrapper (2 yards)", "Ewu-ivie Necklace", "Palm Wine (10L)", "Assorted Spices"],
      priceNaira: 320000,
      image: "/nigerian-festival-celebration-gift-traditional-clo.jpg",
    },
  ]

  const convertPrice = (naira: number) => {
    const rates: Record<string, number> = { USD: 1550, GBP: 1950, EUR: 1680, CAD: 1140 }
    const rate = rates[selectedCurrency] || 1550
    return (naira / rate).toFixed(2)
  }

  return (
    <div className="min-h-screen pb-8" style={{ backgroundColor: "#FAF8F5" }}>
      {/* Header */}
      <header style={{ background: "linear-gradient(135deg, #8B1538 0%, #5D3A1A 100%)" }}>
        <div className="px-4 py-3 flex items-center justify-between">
          <Link href="/" className="p-2 rounded-lg" style={{ backgroundColor: "rgba(250, 248, 245, 0.2)" }}>
            <ArrowLeft className="w-5 h-5" style={{ color: "#FAF8F5" }} />
          </Link>

          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5" style={{ color: "#C9A66B" }} />
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-transparent font-semibold text-sm border-none focus:outline-none"
              style={{ color: "#FAF8F5" }}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code} style={{ color: "#2C1810" }}>
                  {c.code}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="px-4 pb-8 pt-4 text-center">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ backgroundColor: "rgba(201, 166, 107, 0.3)" }}
          >
            <span className="text-xl">🌍</span>
            <span className="text-sm font-semibold" style={{ color: "#C9A66B" }}>
              Kponmwen Portal
            </span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3" style={{ color: "#FAF8F5" }}>
            Send Love Home
          </h1>
          <p className="max-w-md mx-auto" style={{ color: "#E8E0D5" }}>
            Gift authentic Edo products to your loved ones in Nigeria. We handle everything from purchase to doorstep
            delivery.
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 -mt-4">
        {/* How it Works */}
        <div className="p-6 rounded-2xl mb-8" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <h2 className="font-serif text-xl font-bold mb-4" style={{ color: "#2C1810" }}>
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Gift, step: "1", title: "Choose a Gift", desc: "Select from curated packages or build your own" },
              {
                icon: CreditCard,
                step: "2",
                title: "Pay in Your Currency",
                desc: "We accept USD, GBP, EUR, CAD and more",
              },
              { icon: Truck, step: "3", title: "We Deliver", desc: "Gift-wrapped and delivered to their door" },
            ].map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "#8B1538" }}
                >
                  <span className="font-bold" style={{ color: "#FAF8F5" }}>
                    {item.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: "#2C1810" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: "#4A3728" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gift Packages */}
        <h2 className="font-serif text-2xl font-bold mb-4" style={{ color: "#2C1810" }}>
          Curated Gift Packages
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {giftPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded-2xl overflow-hidden transition-all hover:shadow-lg"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
            >
              <div className="aspect-video relative">
                <img src={pkg.image || "/placeholder.svg"} alt={pkg.name} className="w-full h-full object-cover" />
                <div
                  className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "#C9A66B", color: "#2C1810" }}
                >
                  🎁 Gift-Ready
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-serif font-bold text-lg mb-1" style={{ color: "#2C1810" }}>
                  {pkg.name}
                </h3>
                <p className="text-sm mb-3" style={{ color: "#4A3728" }}>
                  {pkg.description}
                </p>

                <div className="mb-4">
                  <span className="text-xs font-semibold mb-2 block" style={{ color: "#8B5A2B" }}>
                    Includes:
                  </span>
                  <ul className="space-y-1">
                    {pkg.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "#4A3728" }}>
                        <Check className="w-4 h-4" style={{ color: "#2D5016" }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-3" style={{ borderTop: "1px solid #E8E0D5" }}>
                  <div>
                    <span className="font-bold text-lg" style={{ color: "#2C1810" }}>
                      {currencies.find((c) => c.code === selectedCurrency)?.symbol}
                      {convertPrice(pkg.priceNaira)}
                    </span>
                    <span className="text-xs block" style={{ color: "#8B5A2B" }}>
                      ≈ ₦{pkg.priceNaira.toLocaleString()}
                    </span>
                  </div>
                  <button
                    className="px-4 py-2 rounded-xl font-semibold text-sm transition-all"
                    style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
                  >
                    Send This
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Order CTA */}
        <div
          className="p-6 rounded-2xl text-center"
          style={{ backgroundColor: "#F5F0E8", border: "1px solid #E8E0D5" }}
        >
          <span className="text-4xl mb-4 block">🧺</span>
          <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "#2C1810" }}>
            Build Your Own Ekete
          </h3>
          <p className="text-sm mb-4 max-w-md mx-auto" style={{ color: "#4A3728" }}>
            Can't find what you're looking for? Browse our full marketplace and create a custom gift package.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
            style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
          >
            Browse Marketplace
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </main>
    </div>
  )
}
