"use client"

import { useState } from "react"
import { ArrowLeft, Heart, Share2, Star, MapPin, Shield, Truck, MessageCircle, ChevronDown } from "lucide-react"
import Link from "next/link"

export function ProductDetailScreen() {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  const images = [
    "/benin-bronze-leopard-head-sculpture-front-view.jpg",
    "/benin-bronze-leopard-head-sculpture-side-view.jpg",
    "/benin-bronze-leopard-head-sculpture-detail.jpg",
    "/benin-bronze-leopard-head-sculpture-back-view.jpg",
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F5" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md px-4 py-3"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderBottom: "1px solid #E8E0D5" }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="p-2 rounded-lg" style={{ backgroundColor: "#F5F0E8" }}>
            <ArrowLeft className="w-5 h-5" style={{ color: "#8B5A2B" }} />
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-2 rounded-lg"
              style={{ backgroundColor: isFavorite ? "#8B1538" : "#F5F0E8" }}
            >
              <Heart
                className="w-5 h-5"
                style={{ color: isFavorite ? "#FAF8F5" : "#8B5A2B", fill: isFavorite ? "#FAF8F5" : "none" }}
              />
            </button>
            <button className="p-2 rounded-lg" style={{ backgroundColor: "#F5F0E8" }}>
              <Share2 className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto pb-32 md:pb-8">
        <div className="grid md:grid-cols-2 gap-8 p-4">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden" style={{ backgroundColor: "#FFFFFF" }}>
              <img
                src={images[selectedImage] || "/placeholder.svg"}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 transition-all"
                  style={{
                    border: selectedImage === index ? "3px solid #8B5A2B" : "2px solid #E8E0D5",
                  }}
                >
                  <img src={img || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Verified Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ backgroundColor: "rgba(45, 80, 22, 0.1)" }}
            >
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                style={{ backgroundColor: "#2D5016", color: "#FAF8F5" }}
              >
                ✓
              </span>
              <span className="text-sm font-semibold" style={{ color: "#2D5016" }}>
                Edo-Certified Authentic
              </span>
            </div>

            <div>
              <h1 className="font-serif text-2xl md:text-3xl font-bold mb-2" style={{ color: "#2C1810" }}>
                Benin Bronze Leopard Head Sculpture
              </h1>
              <p className="text-sm" style={{ color: "#8B5A2B" }}>
                Handicrafts & Artifacts · Bronze Casting
              </p>
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5 fill-current"
                    style={{ color: star <= 4 ? "#C9A66B" : "#E8E0D5" }}
                  />
                ))}
              </div>
              <span className="font-semibold" style={{ color: "#2C1810" }}>
                4.9
              </span>
              <span style={{ color: "#4A3728" }}>(127 reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-bold text-3xl" style={{ color: "#2C1810" }}>
                ₦450,000
              </span>
              <span className="text-lg line-through" style={{ color: "#8B5A2B" }}>
                ₦500,000
              </span>
              <span
                className="px-2 py-1 rounded-lg text-sm font-semibold"
                style={{ backgroundColor: "#8B1538", color: "#FAF8F5" }}
              >
                10% OFF
              </span>
            </div>

            {/* Seller Info */}
            <div className="p-4 rounded-2xl" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden">
                  <img src="/nigerian-artisan-portrait-male.jpg" alt="Seller" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold" style={{ color: "#2C1810" }}>
                      Master Osaze Bronze Works
                    </h3>
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
                      style={{ backgroundColor: "#2D5016", color: "#FAF8F5" }}
                    >
                      ✓
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4" style={{ color: "#8B5A2B" }} />
                    <span className="text-sm" style={{ color: "#4A3728" }}>
                      Igun Street, Benin City
                    </span>
                  </div>
                </div>
                <button className="p-3 rounded-xl" style={{ backgroundColor: "#F5F0E8" }}>
                  <MessageCircle className="w-5 h-5" style={{ color: "#8B5A2B" }} />
                </button>
              </div>
            </div>

            {/* Trust Features */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "#F5F0E8" }}>
                <Shield className="w-5 h-5" style={{ color: "#2D5016" }} />
                <span className="text-sm font-medium" style={{ color: "#2C1810" }}>
                  Buyer Protection
                </span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "#F5F0E8" }}>
                <Truck className="w-5 h-5" style={{ color: "#8B5A2B" }} />
                <span className="text-sm font-medium" style={{ color: "#2C1810" }}>
                  Free Local Delivery
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-medium" style={{ color: "#2C1810" }}>
                Quantity:
              </span>
              <div className="flex items-center rounded-xl overflow-hidden" style={{ border: "2px solid #E8E0D5" }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center text-xl font-bold"
                  style={{ color: "#8B5A2B" }}
                >
                  −
                </button>
                <span className="w-12 text-center font-semibold" style={{ color: "#2C1810" }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center text-xl font-bold"
                  style={{ color: "#8B5A2B" }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Description */}
            <div>
              <button
                className="flex items-center justify-between w-full py-3"
                style={{ borderTop: "1px solid #E8E0D5" }}
              >
                <span className="font-semibold" style={{ color: "#2C1810" }}>
                  Product Description
                </span>
                <ChevronDown className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              </button>
              <p className="text-sm leading-relaxed" style={{ color: "#4A3728" }}>
                This exquisite bronze leopard head sculpture is handcrafted by master artisans from the historic Igun
                Street bronze casting guild in Benin City, a tradition dating back to the 13th century. Each piece is
                created using the ancient lost-wax technique, making every sculpture unique. The leopard symbolizes
                royal power in Edo culture and was traditionally reserved for the Oba's palace.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed Bottom CTA */}
      <div
        className="fixed bottom-0 left-0 right-0 p-4 backdrop-blur-md md:hidden"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderTop: "1px solid #E8E0D5" }}
      >
        <div className="flex gap-3">
          <button
            className="flex-1 py-4 rounded-xl font-semibold transition-all"
            style={{ backgroundColor: "#F5F0E8", color: "#8B5A2B" }}
          >
            🧺 Add to Ekete
          </button>
          <button
            className="flex-1 py-4 rounded-xl font-semibold transition-all"
            style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}
