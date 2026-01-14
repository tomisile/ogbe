"use client"

import { useState } from "react"
import { Heart, Star, MapPin } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Benin Bronze Leopard Head",
    seller: "Master Osaze Bronze Works",
    location: "Igun Street, Benin City",
    price: 450000,
    originalPrice: 500000,
    rating: 4.9,
    reviews: 127,
    image: "/benin-bronze-leopard-head-sculpture-authentic.jpg",
    verified: true,
    category: "Handicrafts",
  },
  {
    id: 2,
    name: "Igbu Ododo Hand-Woven Cloth",
    seller: "Mama Egbe Weavers",
    location: "Igarra, Akoko-Edo",
    price: 85000,
    rating: 4.8,
    reviews: 89,
    image: "/african-traditional-woven-cloth-colorful-pattern.jpg",
    verified: true,
    category: "Handicrafts",
  },
  {
    id: 3,
    name: "Premium Yam Tubers (50kg)",
    seller: "Okoro Farms",
    location: "Etsako West",
    price: 35000,
    rating: 4.7,
    reviews: 234,
    image: "/fresh-nigerian-yam-tubers-pile.jpg",
    verified: true,
    category: "Agricultural",
  },
  {
    id: 4,
    name: "Ewu-Ivie Royal Coral Beads Set",
    seller: "House of Ivie",
    location: "Ring Road, Benin City",
    price: 280000,
    rating: 5.0,
    reviews: 56,
    image: "/red-coral-bead-necklace-nigerian-traditional-jewel.jpg",
    verified: true,
    category: "Cultural",
  },
]

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <article
          key={product.id}
          className="group rounded-2xl overflow-hidden transition-all hover:shadow-xl"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
            />

            {/* Verified Badge */}
            {product.verified && (
              <div
                className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "rgba(45, 80, 22, 0.9)", color: "#FAF8F5" }}
              >
                <span>✓</span>
                <span className="hidden sm:inline">Edo-Certified</span>
              </div>
            )}

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(product.id)}
              className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{
                backgroundColor: favorites.includes(product.id) ? "#8B1538" : "rgba(250, 248, 245, 0.9)",
              }}
            >
              <Heart
                className="w-4 h-4"
                style={{
                  color: favorites.includes(product.id) ? "#FAF8F5" : "#8B5A2B",
                  fill: favorites.includes(product.id) ? "#FAF8F5" : "none",
                }}
              />
            </button>
          </div>

          {/* Content */}
          <div className="p-3 md:p-4">
            <h3 className="font-semibold text-sm md:text-base mb-1 line-clamp-2" style={{ color: "#2C1810" }}>
              {product.name}
            </h3>

            <p className="text-xs mb-2 line-clamp-1" style={{ color: "#8B5A2B" }}>
              {product.seller}
            </p>

            <div className="flex items-center gap-1 mb-2">
              <MapPin className="w-3 h-3" style={{ color: "#4A3728" }} />
              <span className="text-xs line-clamp-1" style={{ color: "#4A3728" }}>
                {product.location}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <Star className="w-4 h-4 fill-current" style={{ color: "#C9A66B" }} />
              <span className="text-sm font-semibold" style={{ color: "#2C1810" }}>
                {product.rating}
              </span>
              <span className="text-xs" style={{ color: "#4A3728" }}>
                ({product.reviews})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-base md:text-lg" style={{ color: "#2C1810" }}>
                ₦{product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-xs line-through" style={{ color: "#8B5A2B" }}>
                  ₦{product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
