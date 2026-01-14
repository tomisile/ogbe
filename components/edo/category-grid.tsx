"use client"

const categories = [
  {
    id: "agricultural",
    name: "Agricultural Produce",
    culturalName: "Ẹmwẹn-Ọka",
    icon: "🌾",
    description: "Fresh yams, cassava, plantains",
    color: "#4A7C59",
    items: "2,340 items",
  },
  {
    id: "foods",
    name: "Traditional Foods",
    culturalName: "Ẹvbarie",
    icon: "🍲",
    description: "Ogbono, Owo, Black soup",
    color: "#C65D3B",
    items: "890 items",
  },
  {
    id: "handicrafts",
    name: "Handicrafts & Artifacts",
    culturalName: "Ẹmwẹn-Ọwọ",
    icon: "🏺",
    description: "Bronze art, Igbu Ododo cloth",
    color: "#8B5A2B",
    items: "1,567 items",
  },
  {
    id: "herbal",
    name: "Herbal & Medicinal",
    culturalName: "Ẹsẹtin",
    icon: "🌿",
    description: "Indigenous herbs & remedies",
    color: "#2D5016",
    items: "456 items",
  },
  {
    id: "services",
    name: "Local Services",
    culturalName: "Iyọbọ",
    icon: "🤝",
    description: "Tailoring, event planning",
    color: "#5B4B8A",
    items: "234 services",
  },
  {
    id: "cultural",
    name: "Cultural Items",
    culturalName: "Uwa n' Edo",
    icon: "🎭",
    description: "Festival wear, traditional attire",
    color: "#8B1538",
    items: "1,123 items",
  },
]

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {categories.map((category) => (
        <button
          key={category.id}
          className="group relative overflow-hidden rounded-2xl p-4 md:p-6 text-left transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E0D5" }}
        >
          {/* Icon Background */}
          <div
            className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2 transition-transform group-hover:scale-110"
            style={{ backgroundColor: category.color }}
          />

          <div className="relative">
            <span className="text-4xl md:text-5xl mb-3 block">{category.icon}</span>
            <h3 className="font-semibold text-base md:text-lg mb-1" style={{ color: "#2C1810" }}>
              {category.name}
            </h3>
            <p className="text-xs mb-2" style={{ color: category.color }}>
              {category.culturalName}
            </p>
            <p className="text-sm hidden md:block mb-2" style={{ color: "#4A3728" }}>
              {category.description}
            </p>
            <span className="text-xs font-medium" style={{ color: "#8B5A2B" }}>
              {category.items}
            </span>
          </div>
        </button>
      ))}
    </div>
  )
}
