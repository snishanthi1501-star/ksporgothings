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
        <div className="max-w