"use client"

import { useState, useMemo } from "react"
import { ArrowLeft, Heart, Star, MapPin, SlidersHorizontal, ChevronDown, X, Check } from "lucide-react"
import Link from "next/link"

type SortOption = "price-low" | "price-high" | "rating" | "newest"
type Category = "all" | "agricultural" | "handicrafts" | "foods" | "herbal" | "services" | "cultural"

const allProducts = [
  {
    id: 1,
    name: "Benin Bronze Leopard Head",
    seller: "Master Osaze Bronze Works",
    location: "Igun Street, Benin City",
    price: 450000,
    rating: 4.9,
    reviews: 127,
    image: "/benin-bronze-leopard-sculpture-authentic.jpg",
    verified: true,
    category: "handicrafts",
  },
  {
    id: 2,
    name: "Premium Yam Tubers (50kg)",
    seller: "Okoro Farms",
    location: "Etsako West",
    price: 35000,
    rating: 4.7,
    reviews: 234,
    image: "/fresh-nigerian-yam-tubers-pile.jpg",
    verified: true,
    category: "agricultural",
  },
  {
    id: 3,
    name: "Ogbono Soup (Apon) - Ready Made",
    seller: "Mama Eki Kitchen",
    location: "Uselu, Benin City",
    price: 8500,
    rating: 4.8,
    reviews: 89,
    image: "/ogbono-soup-nigerian-traditional-food.jpg",
    verified: true,
    category: "foods",
  },
  {
    id: 4,
    name: "Igbu Ododo Hand-Woven Cloth",
    seller: "Mama Egbe Weavers",
    location: "Igarra, Akoko-Edo",
    price: 85000,
    rating: 4.8,
    reviews: 89,
    image: "/african-traditional-woven-cloth-colorful-pattern.jpg",
    verified: true,
    category: "handicrafts",
  },
  {
    id: 5,
    name: "Fresh Palm Oil (5L)",
    seller: "Ogiso Farms",
    location: "Oredo",
    price: 12000,
    rating: 4.6,
    reviews: 156,
    image: "/red-palm-oil-bottle-nigerian.jpg",
    verified: true,
    category: "agricultural",
  },
  {
    id: 6,
    name: "Ewu-Ivie Royal Coral Beads Set",
    seller: "House of Ivie",
    location: "Ring Road, Benin City",
    price: 280000,
    rating: 5.0,
    reviews: 56,
    image: "/red-coral-bead-necklace-nigerian-traditional.jpg",
    verified: true,
    category: "cultural",
  },
  {
    id: 7,
    name: "Herbal Bitters (Agbo)",
    seller: "Esan Natural Remedies",
    location: "Uromi, Esan North-East",
    price: 3500,
    rating: 4.5,
    reviews: 78,
    image: "/nigerian-herbal-medicine-bottle-traditional.jpg",
    verified: true,
    category: "herbal",
  },
  {
    id: 8,
    name: "Black Soup (Omoebe) - Family Size",
    seller: "Taste of Edo",
    location: "GRA, Benin City",
    price: 15000,
    rating: 4.9,
    reviews: 45,
    image: "/nigerian-black-soup-traditional-edo-food.jpg",
    verified: true,
    category: "foods",
  },
  {
    id: 9,
    name: "Traditional Tailoring Service",
    seller: "Chief Omoruyi Stitches",
    location: "New Benin",
    price: 25000,
    rating: 4.7,
    reviews: 112,
    image: "/african-traditional-clothing-tailor-sewing.jpg",
    verified: true,
    category: "services",
  },
  {
    id: 10,
    name: "Plantain Bunches (10 hands)",
    seller: "Mama Osas Farm",
    location: "Ekpoma",
    price: 18000,
    rating: 4.4,
    reviews: 67,
    image: "/fresh-plantain-bunches-nigerian.jpg",
    verified: false,
    category: "agricultural",
  },
  {
    id: 11,
    name: "Bronze Oba Mask Replica",
    seller: "Aigbe Art Studio",
    location: "Igun Street, Benin City",
    price: 175000,
    rating: 4.8,
    reviews: 34,
    image: "/benin-bronze-oba-mask-african-art.jpg",
    verified: true,
    category: "cultural",
  },
  {
    id: 12,
    name: "Groundnut Soup Paste",
    seller: "Edo Flavors",
    location: "Sapele Road",
    price: 4500,
    rating: 4.6,
    reviews: 98,
    image: "/groundnut-soup-paste-nigerian-cooking.jpg",
    verified: true,
    category: "foods",
  },
]

const categories = [
  { id: "all", name: "All Products", icon: "📦" },
  { id: "agricultural", name: "Ẹmwẹn-Ọka", subtext: "Agricultural", icon: "🌾" },
  { id: "foods", name: "Ẹvbarie", subtext: "Traditional Foods", icon: "🍲" },
  { id: "handicrafts", name: "Ọwọ-Emwin", subtext: "Handicrafts", icon: "🏺" },
  { id: "herbal", name: "Ẹtin", subtext: "Herbal", icon: "🌿" },
  { id: "services", name: "Isis-Ẹmwẹn", subtext: "Services", icon: "🛠️" },
  { id: "cultural", name: "Uki-Edo", subtext: "Cultural", icon: "👑" },
]

const sortOptions = [
  { id: "price-low", name: "Price: Low to High", icon: "↑" },
  { id: "price-high", name: "Price: High to Low", icon: "↓" },
  { id: "rating", name: "Highest Rated", icon: "⭐" },
  { id: "newest", name: "Newest First", icon: "🆕" },
]

export function BrowseScreen() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all")
  const [sortBy, setSortBy] = useState<SortOption>("price-low")
  const [showFilters, setShowFilters] = useState(false)
  const [showSort, setShowSort] = useState(false)
  const [favorites, setFavorites] = useState<number[]>([])
  const [verifiedOnly, setVerifiedOnly] = useState(false)

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...allProducts]

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Filter by verified
    if (verifiedOnly) {
      result = result.filter((p) => p.verified)
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        result.sort((a, b) => b.id - a.id)
        break
    }

    return result
  }, [selectedCategory, sortBy, verifiedOnly])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const currentSortLabel = sortOptions.find((s) => s.id === sortBy)?.name || "Sort"

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#FAF8F5" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderBottom: "1px solid #E8E0D5" }}
      >
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-xl transition-colors" style={{ backgroundColor: "#F5F0E8" }}>
              <ArrowLeft className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            </Link>
            <div className="flex-1">
              <h1 className="font-serif font-bold text-xl" style={{ color: "#2C1810" }}>
                Browse Products
              </h1>
              <p className="text-xs" style={{ color: "#8B5A2B" }}>
                {filteredAndSortedProducts.length} items found
              </p>
            </div>
            <Link href="/ekete" className="relative p-2 rounded-lg" style={{ backgroundColor: "#F5F0E8" }}>
              <span className="text-xl">🧺</span>
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center"
                style={{ backgroundColor: "#8B1538", color: "#FAF8F5" }}
              >
                3
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Category Pills - Horizontal Scroll */}
      <div
        className="sticky top-[73px] z-40 py-3 overflow-x-auto scrollbar-hide"
        style={{ backgroundColor: "#FAF8F5", borderBottom: "1px solid #E8E0D5" }}
      >
        <div className="flex gap-2 px-4 min-w-max">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as Category)}
              className="flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all"
              style={{
                backgroundColor: selectedCategory === cat.id ? "#8B5A2B" : "#FFFFFF",
                color: selectedCategory === cat.id ? "#FAF8F5" : "#2C1810",
                border: "1px solid #E8E0D5",
              }}
            >
              <span>{cat.icon}</span>
              <span className="font-medium text-sm">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="px-4 py-3 flex items-center justify-between gap-3" style={{ backgroundColor: "#F5F0E8" }}>
        <button
          onClick={() => setShowFilters(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium"
          style={{ backgroundColor: "#FFFFFF", color: "#2C1810", border: "1px solid #E8E0D5" }}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm">Filters</span>
          {verifiedOnly && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#8B5A2B" }} />}
        </button>

        <button
          onClick={() => setShowSort(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium flex-1 justify-between"
          style={{ backgroundColor: "#FFFFFF", color: "#2C1810", border: "1px solid #E8E0D5" }}
        >
          <span className="text-sm truncate">{currentSortLabel}</span>
          <ChevronDown className="w-4 h-4 flex-shrink-0" />
        </button>
      </div>

      {/* Active Filter Chips */}
      {(verifiedOnly || selectedCategory !== "all") && (
        <div className="px-4 py-2 flex gap-2 flex-wrap">
          {verifiedOnly && (
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: "rgba(45, 80, 22, 0.1)", color: "#2D5016" }}
            >
              <Check className="w-3 h-3" />
              Edo-Certified Only
              <button onClick={() => setVerifiedOnly(false)}>
                <X className="w-3 h-3 ml-1" />
              </button>
            </span>
          )}
          {selectedCategory !== "all" && (
            <span
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: "rgba(139, 90, 43, 0.1)", color: "#8B5A2B" }}
            >
              {categories.find((c) => c.id === selectedCategory)?.name}
              <button onClick={() => setSelectedCategory("all")}>
                <X className="w-3 h-3 ml-1" />
              </button>
            </span>
          )}
        </div>
      )}

      {/* Product Grid */}
      <main className="px-4 py-4 pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredAndSortedProducts.map((product) => (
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
                    <Check className="w-3 h-3" />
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
                <div className="flex items-center justify-between">
                  <span className="font-bold text-base md:text-lg" style={{ color: "#2C1810" }}>
                    ₦{product.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredAndSortedProducts.length === 0 && (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="font-serif text-xl font-bold mb-2" style={{ color: "#2C1810" }}>
              No products found
            </h3>
            <p style={{ color: "#4A3728" }}>Try adjusting your filters or search</p>
          </div>
        )}
      </main>

      {/* Sort Modal */}
      {showSort && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowSort(false)} />
          <div className="relative w-full max-w-lg rounded-t-3xl p-6" style={{ backgroundColor: "#FAF8F5" }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl font-bold" style={{ color: "#2C1810" }}>
                Sort By
              </h3>
              <button
                onClick={() => setShowSort(false)}
                className="p-2 rounded-full"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <X className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              </button>
            </div>
            <div className="space-y-2">
              {sortOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => {
                    setSortBy(option.id as SortOption)
                    setShowSort(false)
                  }}
                  className="w-full flex items-center justify-between p-4 rounded-xl transition-all"
                  style={{
                    backgroundColor: sortBy === option.id ? "rgba(139, 90, 43, 0.1)" : "#FFFFFF",
                    border: sortBy === option.id ? "2px solid #8B5A2B" : "1px solid #E8E0D5",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{option.icon}</span>
                    <span className="font-medium" style={{ color: "#2C1810" }}>
                      {option.name}
                    </span>
                  </div>
                  {sortBy === option.id && <Check className="w-5 h-5" style={{ color: "#8B5A2B" }} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
          <div
            className="relative w-full max-w-lg rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto"
            style={{ backgroundColor: "#FAF8F5" }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl font-bold" style={{ color: "#2C1810" }}>
                Filters
              </h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 rounded-full"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <X className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              </button>
            </div>

            {/* Verified Only Toggle */}
            <div
              className="flex items-center justify-between p-4 rounded-xl mb-4"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">✓</span>
                <div>
                  <p className="font-medium" style={{ color: "#2C1810" }}>
                    Edo-Certified Only
                  </p>
                  <p className="text-xs" style={{ color: "#4A3728" }}>
                    Show verified authentic products
                  </p>
                </div>
              </div>
              <button
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className="w-14 h-8 rounded-full transition-all relative"
                style={{ backgroundColor: verifiedOnly ? "#2D5016" : "#D4C5B5" }}
              >
                <div
                  className="absolute top-1 w-6 h-6 rounded-full bg-white transition-all"
                  style={{ left: verifiedOnly ? "calc(100% - 28px)" : "4px" }}
                />
              </button>
            </div>

            {/* Category Selection */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3" style={{ color: "#2C1810" }}>
                Category
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as Category)}
                    className="flex items-center gap-2 p-3 rounded-xl transition-all text-left"
                    style={{
                      backgroundColor: selectedCategory === cat.id ? "rgba(139, 90, 43, 0.1)" : "#FFFFFF",
                      border: selectedCategory === cat.id ? "2px solid #8B5A2B" : "1px solid #E8E0D5",
                    }}
                  >
                    <span className="text-xl">{cat.icon}</span>
                    <div>
                      <p className="font-medium text-sm" style={{ color: "#2C1810" }}>
                        {cat.name}
                      </p>
                      {cat.subtext && (
                        <p className="text-xs" style={{ color: "#4A3728" }}>
                          {cat.subtext}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Apply Button */}
            <button
              onClick={() => setShowFilters(false)}
              className="w-full py-4 rounded-xl font-bold text-lg"
              style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
