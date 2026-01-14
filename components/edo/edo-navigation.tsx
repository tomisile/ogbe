"use client"

import { useState } from "react"

export function EdoNavigation() {
  const [active, setActive] = useState("home")

  const navItems = [
    { id: "home", icon: "🏛️", label: "Home", culturalLabel: "Ogbe" },
    { id: "search", icon: "🔍", label: "Search", culturalLabel: "Wa" },
    { id: "categories", icon: "📦", label: "Categories", culturalLabel: "Ẹgbẹ" },
    { id: "cart", icon: "🧺", label: "Cart", culturalLabel: "Ekete" },
    { id: "profile", icon: "🎭", label: "Profile", culturalLabel: "Ẹmi" },
  ]

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 md:hidden z-50"
      style={{ backgroundColor: "#FAF8F5", borderTop: "1px solid #E8E0D5" }}
    >
      <div className="flex items-center justify-around py-2 px-4 safe-area-bottom">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all min-w-[64px]"
            style={{
              backgroundColor: active === item.id ? "rgba(139, 90, 43, 0.1)" : "transparent",
            }}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs font-medium" style={{ color: active === item.id ? "#8B5A2B" : "#4A3728" }}>
              {item.culturalLabel}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}
