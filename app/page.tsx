"use client";

import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  tamilName: string;
  category: "Skin & Hair" | "Immunity & Wellness";
  benefitTag: string;
  description: string;
  weight: string;
  image: string;
}

const WHATSAPP_NUMBER = "919500302534"; // Appa's WhatsApp Number

const products: Product[] = [
  {
    id: 1,
    name: "Pure Henna (Maruthani) Powder",
    tamilName: "மருதாணி பொடி",
    category: "Skin & Hair",
    benefitTag: "Natural Hair Conditioning & Cooling",
    description:
      "Hand-picked village maruthani leaves naturally shade-dried and finely milled for rich natural color, scalp cooling, and silky hair.",
    weight: "100g / 250g",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Pure Avarampoo Powder",
    tamilName: "ஆவாரம்பூ பொடி",
    category: "Skin & Hair",
    benefitTag: "Natural Skin Glow & Body Cooling",
    description:
      "Sun-cured golden Avaram flowers that brighten skin tone naturally, reduce blemishes, and keep the body cool and refreshed.",
    weight: "100g / 250g",
    image:
      "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Pure Hibiscus (Sembaruthi) Powder",
    tamilName: "செம்பருத்தி பொடி",
    category: "Skin & Hair",
    benefitTag: "Hair Growth & Premature Grey Care",
    description:
      "Pure red hibiscus flowers and leaves dried under shade to nourish hair roots, prevent hair fall, and add natural shine.",
    weight: "100g / 250g",
    image:
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Pure Adathoda Leaf Powder",
    tamilName: "ஆடாதொடை பொடி",
    category: "Immunity & Wellness",
    benefitTag: "Respiratory & Throat Relief",
    description:
      "Traditional Tamil herbal leaf powder valued for soothing cough, cold, and supporting healthy breathing naturally.",
    weight: "100g / 250g",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Pure Keezhanelli Powder",
    tamilName: "கீழாநெல்லி பொடி",
    category: "Immunity & Wellness",
    benefitTag: "Liver Care & Natural Detox",
    description:
      "Naturally shade-dried whole Keezhanelli plant powder traditionally used for liver wellness, digestion, and internal body balance.",
    weight: "100g / 250g",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  const getWhatsAppLink = (productName?: string) => {
    const message = productName
      ? `Vanakkam KSP Orgothings! I would like to know the price and order *${productName}*.`
      : `Vanakkam KSP Orgothings! I would like to enquire about your organic herbal products.`;
    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <div className="min-h-screen bg-[#f7faf6] text-stone-800 font-sans">
      {/* Top Announcement Bar */}
      <div className="bg-emerald-950 text-emerald-100 text-xs sm:text-sm py-2 px-4 text-center tracking-wide">
        🌿 Pure Village Herbs • Naturally Shade-Dried • Direct WhatsApp Ordering
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-emerald-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-emerald-800 text-amber-300 flex items-center justify-center font-bold text-lg shadow">
              KSP
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-emerald-950 tracking-tight leading-none">
                KSP ORGOTHINGS
              </h1>
              <p className="text-[11px] sm:text-xs text-emerald-700 font-medium">
                Pure Village Herbs & Organic Powders
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow transition"
          >
            <span>💬</span>
            <span className="hidden sm:inline">Order on WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-800 text-white py-14 sm:py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 bg-emerald-800/80 border border-emerald-600/50 text-amber-300 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full">
            ✨ Direct from Tamil Nadu Villages
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            Pure, Hand-Sorted <span className="text-amber-300">Organic Herbs</span> for Daily Wellness
          </h2>
          <p className="max-w-2xl mx-auto text-emerald-100 text-sm sm:text-lg leading-relaxed">
            No preservatives, no artificial colors, and no chemicals. Naturally shade-dried traditional herbs packed fresh for your skin, hair, and immunity.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href="#products"
              className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-6 py-3 rounded-full shadow-lg transition"
            >
              Explore Our Herbs
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-full transition inline-flex items-center gap-2"
            >
              📞 Chat with Us
            </a>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-6xl mx-auto px-4 -mt-7">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-md border border-emerald-100 flex items-center gap-3.5">
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-xl">
              🌿
            </div>
            <div>
              <h3 className="font-bold text-emerald-950 text-sm sm:text-base">Pure & Natural</h3>
              <p className="text-xs text-stone-500">Single-ingredient authentic village herbs</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-md border border-emerald-100 flex items-center gap-3.5">
            <div className="p-3 bg-amber-100 text-amber-800 rounded-xl text-xl">
              🛡️
            </div>
            <div>
              <h3 className="font-bold text-emerald-950 text-sm sm:text-base">Zero Chemicals</h3>
              <p className="text-xs text-stone-500">No added colors, scents, or preservatives</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-md border border-emerald-100 flex items-center gap-3.5">
            <div className="p-3 bg-green-100 text-green-800 rounded-xl text-xl">
              ✅
            </div>
            <div>
              <h3 className="font-bold text-emerald-950 text-sm sm:text-base">Freshly Packed</h3>
              <p className="text-xs text-stone-500">Shade-dried to lock natural nutrients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-6xl mx-auto px-4 py-14">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-emerald-950">
            Our Herbal Collection
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Tap <strong>Chat on WhatsApp</strong> below any herb to enquire price, pack sizes, and place your order directly.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["All", "Skin & Hair", "Immunity & Wellness"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "bg-emerald-800 text-white shadow"
                    : "bg-white text-emerald-900 border border-emerald-200 hover:bg-emerald-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-emerald-100 transition-all duration-300 flex flex-col"
            >
              {/* Product Image */}
              <div className="relative h-60 w-full overflow-hidden bg-emerald-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-950/85 text-amber-300 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                  {product.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-white/95 text-emerald-950 text-xs font-bold px-2.5 py-1 rounded-lg shadow">
                  {product.weight}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md mb-2">
                    ✨ {product.benefitTag}
                  </span>
                  <h3 className="text-lg font-bold text-emerald-950 leading-snug">
                    {product.name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700 mt-0.5">
                    {product.tamilName}
                  </p>
                  <p className="text-sm text-stone-600 mt-2.5 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Chat on WhatsApp Button */}
                <a
                  href={getWhatsAppLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white font-semibold py-3 px-4 rounded-xl shadow-sm transition"
                >
                  <span>💬</span>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Simple How to Order Strip */}
      <section className="bg-emerald-900 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold">How to Place Your Order</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-emerald-950/60 p-5 rounded-2xl border border-emerald-700/50">
              <span className="text-amber-300 font-extrabold text-lg">01. Choose Your Herbs</span>
              <p className="text-sm text-emerald-100 mt-1">
                Browse our pure village powders and tap <strong>Chat on WhatsApp</strong> on the product you need.
              </p>
            </div>
            <div className="bg-emerald-950/60 p-5 rounded-2xl border border-emerald-700/50">
              <span className="text-amber-300 font-extrabold text-lg">02. Confirm Quantity</span>
              <p className="text-sm text-emerald-100 mt-1">
                Tell us your pack size (100g / 250g / bulk) and delivery address directly on WhatsApp.
              </p>
            </div>
            <div className="bg-emerald-950/60 p-5 rounded-2xl border border-emerald-700/50">
              <span className="text-amber-300 font-extrabold text-lg">03. Fast Doorstep Delivery</span>
              <p className="text-sm text-emerald-100 mt-1">
                We freshly pack your order with care and dispatch it straight to your home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 py-8 px-4 border-t border-emerald-900">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-bold text-white text-base">KSP ORGOTHINGS</p>
            <p className="text-xs text-emerald-300">Pure Village Herbs • Tamil Nadu, India</p>
          </div>
          <div className="text-center sm:text-right">
            <p>WhatsApp Orders & Support: <strong className="text-white">+91 95003 02534</strong></p>
            <p className="text-xs text-emerald-400 mt-1">© 2026 KSP Orgothings. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Bottom Right) */}
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 transition hover:scale-105"
      >
        <span className="text-xl">💬</span>
        <span className="hidden md:inline font-semibold text-sm pr-1">Chat with Us</span>
      </a>
    </div>
  );
}