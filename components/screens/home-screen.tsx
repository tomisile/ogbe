"use client"

import { useState } from "react"
import { EdoHeader } from "@/components/edo/edo-header"
import { EdoNavigation } from "@/components/edo/edo-navigation"
import { CategoryGrid } from "@/components/edo/category-grid"
import { FeaturedProducts } from "@/components/edo/featured-products"
import { DiasporaPortalBanner } from "@/components/edo/diaspora-portal-banner"
import { TrustBadgeExplainer } from "@/components/edo/trust-badge-explainer"

export function HomeScreen() {
  const [isLiteMode, setIsLiteMode] = useState(false)

  return (
    <div className={`min-h-screen bg-ivory ${isLiteMode ? "lite-mode" : ""}`} style={{ backgroundColor: "#FAF8F5" }}>
      <EdoHeader isLiteMode={isLiteMode} onToggleLiteMode={() => setIsLiteMode(!isLiteMode)} />

      <main className="pb-24 md:pb-8">
        {/* Hero Section */}
        <section
          className="relative overflow-hidden px-4 py-8 md:py-16"
          style={{ background: "linear-gradient(135deg, #2C1810 0%, #5D3A1A 50%, #8B5A2B 100%)" }}
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96"
              style={{
                backgroundImage: "url('/benin-bronze-mask-pattern-subtle.jpg')",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
              }}
            />
          </div>

          <div className="relative max-w-6xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: "rgba(201, 166, 107, 0.2)", border: "1px solid rgba(201, 166, 107, 0.4)" }}
            >
              <span className="text-2xl">🏛️</span>
              <span className="text-sm font-medium" style={{ color: "#C9A66B" }}>
                Edo State Digital Marketplace
              </span>
            </div>

            <h1
              className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance"
              style={{ color: "#FAF8F5" }}
            >
              Ẹ kàá àbọ̀ — Welcome Home
            </h1>

            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-pretty" style={{ color: "#E8E0D5" }}>
              Discover authentic Edo craftsmanship. From world-renowned bronze art to fresh farm produce, connect with
              verified local artisans and traders across all 18 local government areas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 active:scale-95"
                style={{ backgroundColor: "#C9A66B", color: "#2C1810" }}
              >
                Explore Marketplace
              </button>
              <button
                className="px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "transparent",
                  color: "#FAF8F5",
                  border: "2px solid rgba(250, 248, 245, 0.3)",
                }}
              >
                I'm a Seller
              </button>
            </div>
          </div>
        </section>

        {/* Trust Badge Explainer */}
        <TrustBadgeExplainer />

        {/* Categories */}
        <section className="px-4 py-8 md:py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-bold" style={{ color: "#2C1810" }}>
              Browse Categories
            </h2>
            <span className="text-sm" style={{ color: "#8B5A2B" }}>
              View all →
            </span>
          </div>
          <CategoryGrid />
        </section>

        {/* Diaspora Portal Banner */}
        <DiasporaPortalBanner />

        {/* Featured Products */}
        <section className="px-4 py-8 md:py-12 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold" style={{ color: "#2C1810" }}>
                Edo-Certified Products
              </h2>
              <p className="text-sm mt-1" style={{ color: "#4A3728" }}>
                Verified authentic Edo craftsmanship
              </p>
            </div>
            <span className="text-sm" style={{ color: "#8B5A2B" }}>
              View all →
            </span>
          </div>
          <FeaturedProducts />
        </section>
      </main>

      {/* Mobile Navigation */}
      <EdoNavigation />
    </div>
  )
}
