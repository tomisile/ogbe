"use client"

import { useState } from "react"
import { Search, Menu, X } from "lucide-react"

interface EdoHeaderProps {
  isLiteMode: boolean
  onToggleLiteMode: () => void
}

export function EdoHeader({ isLiteMode, onToggleLiteMode }: EdoHeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderBottom: "1px solid #E8E0D5" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#8B5A2B" }}
            >
              <span className="text-xl">🏛️</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-serif font-bold text-lg" style={{ color: "#2C1810" }}>
                Edo Market
              </h1>
              <p className="text-xs" style={{ color: "#8B5A2B" }}>
                Digital Exchange
              </p>
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#8B5A2B" }} />
              <input
                type="text"
                placeholder="Search for bronze art, yams, cloth..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 focus:outline-none transition-all"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderColor: "#E8E0D5",
                  color: "#2C1810",
                }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Lite Mode Toggle */}
            <button
              onClick={onToggleLiteMode}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all"
              style={{
                backgroundColor: isLiteMode ? "#8B5A2B" : "transparent",
                color: isLiteMode ? "#FAF8F5" : "#8B5A2B",
                border: "1px solid #8B5A2B",
              }}
            >
              <span className="text-base">📶</span>
              Edo-Lite
            </button>

            {/* Mobile Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              <Search className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            </button>

            {/* Ekete (Cart) */}
            <button className="relative p-2 rounded-lg" style={{ backgroundColor: "#F5F0E8" }}>
              <span className="text-xl">🧺</span>
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center"
                style={{ backgroundColor: "#8B1538", color: "#FAF8F5" }}
              >
                3
              </span>
            </button>

            {/* Ogbe (Profile) */}
            <button className="p-2 rounded-lg hidden sm:block" style={{ backgroundColor: "#F5F0E8" }}>
              <span className="text-xl">🎭</span>
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ backgroundColor: "#F5F0E8" }}
            >
              {menuOpen ? (
                <X className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              ) : (
                <Menu className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Expanded */}
        {searchOpen && (
          <div className="mt-3 md:hidden">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#8B5A2B" }} />
              <input
                type="text"
                placeholder="Search for bronze art, yams, cloth..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 focus:outline-none"
                style={{
                  backgroundColor: "#F5F0E8",
                  borderColor: "#E8E0D5",
                  color: "#2C1810",
                }}
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Mobile Menu Expanded */}
        {menuOpen && (
          <nav className="mt-3 md:hidden py-4 border-t" style={{ borderColor: "#E8E0D5" }}>
            <ul className="space-y-2">
              {[
                "All Categories",
                "Agricultural Produce",
                "Traditional Foods",
                "Handicrafts",
                "Herbal Products",
                "Local Services",
                "Cultural Items",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="block px-4 py-3 rounded-lg font-medium transition-colors"
                    style={{ color: "#2C1810" }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
