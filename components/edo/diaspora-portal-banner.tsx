"use client"

export function DiasporaPortalBanner() {
  return (
    <section className="px-4 py-8">
      <div
        className="max-w-6xl mx-auto rounded-3xl overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #8B1538 0%, #5D3A1A 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute bottom-0 right-0 w-64 h-64 md:w-96 md:h-96"
            style={{
              backgroundImage: "url('/benin-bronze-mask-decorative-pattern.jpg')",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "bottom right",
            }}
          />
        </div>

        <div className="relative p-6 md:p-12 flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: "rgba(201, 166, 107, 0.3)" }}
            >
              <span className="text-xl">🌍</span>
              <span className="text-sm font-semibold" style={{ color: "#C9A66B" }}>
                Kponmwen Portal
              </span>
            </div>

            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4" style={{ color: "#FAF8F5" }}>
              Send Love Home
            </h2>

            <p className="text-base md:text-lg mb-6 max-w-lg" style={{ color: "#E8E0D5" }}>
              Living abroad? Send authentic Edo goods, fresh produce, and meaningful gifts to your family back home. Pay
              in any currency, deliver in Naira.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button
                className="px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
                style={{ backgroundColor: "#C9A66B", color: "#2C1810" }}
              >
                🎁 Send a Gift-Ready Package
              </button>
              <button
                className="px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95"
                style={{
                  backgroundColor: "transparent",
                  color: "#FAF8F5",
                  border: "2px solid rgba(250, 248, 245, 0.4)",
                }}
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="hidden md:grid grid-cols-2 gap-3 max-w-xs">
            {[
              { icon: "🧺", label: "Traditional Packaging" },
              { icon: "🚚", label: "Doorstep Delivery" },
              { icon: "💱", label: "Multi-Currency" },
              { icon: "✅", label: "Verified Sellers" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ backgroundColor: "rgba(250, 248, 245, 0.1)" }}
              >
                <span className="text-xl">{feature.icon}</span>
                <span className="text-xs font-medium" style={{ color: "#FAF8F5" }}>
                  {feature.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
