"use client"

import { useState } from "react"
import {
  Settings,
  ChevronRight,
  Package,
  Heart,
  Clock,
  CreditCard,
  HelpCircle,
  LogOut,
  Bell,
  Shield,
} from "lucide-react"
import Link from "next/link"

export function DashboardScreen() {
  const [isVerified] = useState(true)

  const menuItems = [
    { icon: Package, label: "My Orders", culturalLabel: "Ẹra mi", badge: "3", href: "#" },
    { icon: Heart, label: "Saved Items", culturalLabel: "Ẹmwẹn mi", badge: "12", href: "#" },
    { icon: Clock, label: "Recently Viewed", culturalLabel: "Ọghẹ gha rre", href: "#" },
    { icon: CreditCard, label: "Payment Methods", culturalLabel: "Iguẹ", href: "#" },
    { icon: Bell, label: "Notifications", culturalLabel: "Ẹkọ", badge: "5", href: "#" },
    { icon: Shield, label: "Security", culturalLabel: "Ada n' Eben", href: "#" },
    { icon: HelpCircle, label: "Help & Support", culturalLabel: "Iyọbọ", href: "#" },
  ]

  return (
    <div className="min-h-screen pb-24 md:pb-8" style={{ backgroundColor: "#FAF8F5" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md px-4 py-3"
        style={{ backgroundColor: "rgba(250, 248, 245, 0.95)", borderBottom: "1px solid #E8E0D5" }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <h1 className="font-serif text-xl font-bold" style={{ color: "#2C1810" }}>
            Ogbe (My Home)
          </h1>
          <button className="p-2 rounded-lg" style={{ backgroundColor: "#F5F0E8" }}>
            <Settings className="w-5 h-5" style={{ color: "#8B5A2B" }} />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-4 space-y-6">
        {/* Profile Card */}
        <div className="p-6 rounded-2xl" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden" style={{ border: "3px solid #C9A66B" }}>
                <img src="/nigerian-woman-portrait-smiling.jpg" alt="Profile" className="w-full h-full object-cover" />
              </div>
              {isVerified && (
                <div
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#2D5016", border: "2px solid #FAF8F5" }}
                >
                  <span className="text-xs text-white">✓</span>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h2 className="font-serif text-xl font-bold mb-1" style={{ color: "#2C1810" }}>
                Ehi Okonkwo
              </h2>
              <p className="text-sm mb-2" style={{ color: "#4A3728" }}>
                Member since 2023
              </p>

              {isVerified ? (
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
                  style={{ backgroundColor: "rgba(45, 80, 22, 0.1)" }}
                >
                  <span className="text-xs font-semibold" style={{ color: "#2D5016" }}>
                    ✓ Verified Seller
                  </span>
                </div>
              ) : (
                <button className="text-sm font-semibold" style={{ color: "#8B5A2B" }}>
                  Become a Verified Seller →
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "23", label: "Orders", icon: "📦" },
            { value: "₦2.4M", label: "Spent", icon: "💰" },
            { value: "4.9", label: "Rating", icon: "⭐" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl text-center"
              style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
            >
              <span className="text-2xl mb-2 block">{stat.icon}</span>
              <span className="font-bold text-lg block" style={{ color: "#2C1810" }}>
                {stat.value}
              </span>
              <span className="text-xs" style={{ color: "#4A3728" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            className="p-4 rounded-xl text-center transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: "#8B5A2B", color: "#FAF8F5" }}
          >
            <span className="text-2xl mb-2 block">📝</span>
            <span className="font-semibold text-sm">Sell on Edo Market</span>
          </button>
          <button
            className="p-4 rounded-xl text-center transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: "#8B1538", color: "#FAF8F5" }}
          >
            <span className="text-2xl mb-2 block">🎁</span>
            <span className="font-semibold text-sm">Send a Gift Home</span>
          </button>
        </div>

        {/* Menu Items */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
        >
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-4 p-4 transition-colors hover:bg-muted/50"
              style={{ borderBottom: index < menuItems.length - 1 ? "1px solid #E8E0D5" : "none" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "#F5F0E8" }}
              >
                <item.icon className="w-5 h-5" style={{ color: "#8B5A2B" }} />
              </div>
              <div className="flex-1">
                <span className="font-medium block" style={{ color: "#2C1810" }}>
                  {item.label}
                </span>
                <span className="text-xs" style={{ color: "#8B5A2B" }}>
                  {item.culturalLabel}
                </span>
              </div>
              {item.badge && (
                <span
                  className="px-2 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: "#8B1538", color: "#FAF8F5" }}
                >
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-5 h-5" style={{ color: "#8B5A2B" }} />
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl transition-all"
          style={{ backgroundColor: "transparent", border: "2px solid #E8E0D5", color: "#8B1538" }}
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Sign Out</span>
        </button>
      </main>

      {/* Mobile Navigation (reused) */}
      <nav
        className="fixed bottom-0 left-0 right-0 md:hidden z-50"
        style={{ backgroundColor: "#FAF8F5", borderTop: "1px solid #E8E0D5" }}
      >
        <div className="flex items-center justify-around py-2 px-4">
          {[
            { id: "home", icon: "🏛️", label: "Ogbe" },
            { id: "search", icon: "🔍", label: "Wa" },
            { id: "categories", icon: "📦", label: "Ẹgbẹ" },
            { id: "cart", icon: "🧺", label: "Ekete" },
            { id: "profile", icon: "🎭", label: "Ẹmi", active: true },
          ].map((item) => (
            <button
              key={item.id}
              className="flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all min-w-[64px]"
              style={{ backgroundColor: item.active ? "rgba(139, 90, 43, 0.1)" : "transparent" }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium" style={{ color: item.active ? "#8B5A2B" : "#4A3728" }}>
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
