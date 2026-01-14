"use client"

export function TrustBadgeExplainer() {
  return (
    <section className="px-4 py-6" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: "#2D5016" }}
            >
              <span className="text-xl">✓</span>
            </div>
            <div>
              <h3 className="font-semibold text-base" style={{ color: "#2C1810" }}>
                Edo-Certified Trust Badge
              </h3>
              <p className="text-sm" style={{ color: "#4A3728" }}>
                Government-verified authentic Edo products
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🏺</span>
              <span style={{ color: "#4A3728" }}>1,200+ Verified Artisans</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🛡️</span>
              <span style={{ color: "#4A3728" }}>Buyer Protection</span>
            </div>
            <button className="font-semibold hover:underline" style={{ color: "#8B5A2B" }}>
              How it works →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
