"use client";

import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  tamilName: string;
  weight: string;
  price: number;
  benefit: string;
  emoji: string;
  image: string; // Appuram neenga natural photos potta udane use pannikalam
}

const products: Product[] = [
  {
    id: 1,
    name: "Maruthani (Henna Leaves)",
    tamilName: "மருதாணி இலை",
    weight: "100g",
    price: 80,
    benefit: "Natural hair conditioning, cooling & rich color",
    emoji: "🌿",
    image: "/maruthani.jpg",
  },
  {
    id: 2,
    name: "Avarampoo (Tanner's Cassia)",
    tamilName: "ஆவாரம்பூ",
    weight: "100g",
    price: 120,
    benefit: "Glowing skin & traditional herbal tea wellness",
    emoji: "🌼",
    image: "/avarampoo.jpg",
  },
  {
    id: 3,
    name: "Sembaruthi (Hibiscus Flowers)",
    tamilName: "செம்பருத்தி பூ",
    weight: "100g",
    price: 110,
    benefit: "Promotes hair growth & reduces hair fall",
    emoji: "🌺",
    image: "/sembaruthi.jpg",
  },
  {
    id: 4,
    name: "Adathoda (Malabar Nut Leaves)",
    tamilName: "ஆடாதொடை இலை",
    weight: "100g",
    price: 90,
    benefit: "Traditional respiratory & throat care",
    emoji: "🍃",
    image: "/adathoda.jpg",
  },
  {
    id: 5,
    name: "Nattu Nannari Root",
    tamilName: "நாட்டு நன்னாரி வேர்",
    weight: "100g",
    price: 140,
    benefit: "Natural body coolant & blood purifier",
    emoji: "🌱",
    image: "/nannari.jpg",
  },
];

export default function Home() {
  const whatsappNumber = "919789778476";
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const addToCart = (id: number) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id] > 1) {
        updated[id] -= 1;
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const totalAmount = Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = products.find((p) => p.id === Number(id));
    return sum + (product ? product.price * qty : 0);
  }, 0);

  const handleCheckout = () => {
    if (totalItems === 0) return;

    let orderLines = "";
    Object.entries(cart).forEach(([id, qty], index) => {
      const product = products.find((p) => p.id === Number(id));
      if (product) {
        orderLines += `${index + 1}. ${product.name} (${product.weight}) x ${qty} = ₹${
          product.price * qty
        }\n`;
      }
    });

    const message = `🌿 *New Order - KSP Orgothings* 🌿\n\n*Items Ordered:*\n${orderLines}\n*Total Amount:* ₹${totalAmount} (+ Delivery)\n\n*Customer Name:* ${
      customerName || "Not provided"
    }\n*Delivery Address:* ${customerAddress || "Will share in chat"}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#f6f8f5] text-stone-800 font-sans">
      {/* Header / Navbar */}
      <header className="bg-emerald-900 text-white py-4 px-6 shadow-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">KSP Orgothings</h1>
            <p className="text-xs text-emerald-200">Pure Village Herbs • Farm to Home</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="#products" className="hidden sm:inline text-sm hover:text-amber-300">
              Herbs
            </a>
            <a href="#about" className="hidden sm:inline text-sm hover:text-amber-300">
              Our Story
            </a>
            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-bold px-4 py-2 rounded-full text-sm transition flex items-center gap-2 cursor-pointer"
            >
              🛒 Cart ({totalItems})
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-emerald-950/50 text-emerald-200 text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Pure & Shade-Dried Organic Herbs
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">
            Authentic Organic Herbs Straight From Our Village
          </h2>
          <p className="text-emerald-100 text-base md:text-lg mb-8">
            Handpicked, naturally shade-dried, and hygienically packed raw herbal leaves, flowers, and roots with no added preservatives.
          </p>
          <a
            href="#products"
            className="inline-block bg-white text-emerald-900 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-emerald-50 transition"
          >
            Shop Herbal Collection ↓
          </a>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-6xl mx-auto px-6 -mt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-emerald-100 text-center">
          <div>
            <p className="font-bold text-emerald-900">🌾 Direct Village Harvest</p>
            <p className="text-sm text-stone-500">Sourced fresh without middlemen</p>
          </div>
          <div>
            <p className="font-bold text-emerald-900">☀️ Naturally Shade-Dried</p>
            <p className="text-sm text-stone-500">Retains natural color, aroma & nutrients</p>
          </div>
          <div>
            <p className="font-bold text-emerald-900">🚚 Pan-Tamil Nadu & India Shipping</p>
            <p className="text-sm text-stone-500">Fast courier dispatch after confirmation</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-emerald-950">Our Pure Herbal Collection</h3>
          <p className="text-stone-600 mt-2">
            Add your required herbs to the cart and checkout easily via WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => {
            const qty = cart[item.id] || 0;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {/* Image Placeholder (Appuram natural photos inga varum) */}
                  <div className="h-40 bg-emerald-50 rounded-xl flex flex-col items-center justify-center mb-4">
                    <span className="text-6xl">{item.emoji}</span>
                    <span className="text-[11px] text-emerald-700 mt-2">
                      Natural Photo Coming Soon
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-stone-900">{item.name}</h4>
                      <p className="text-sm text-emerald-700 font-medium">{item.tamilName}</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-md">
                      {item.weight}
                    </span>
                  </div>
                  <p className="text-sm text-stone-600 mt-3">{item.benefit}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-emerald-950">₹{item.price}</span>

                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(item.id)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2 rounded-xl text-sm transition cursor-pointer"
                    >
                      + Add to Cart
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-emerald-900 font-bold text-lg px-1 cursor-pointer"
                      >
                        −
                      </button>
                      <span className="font-bold text-emerald-950">{qty}</span>
                      <button
                        onClick={() => addToCart(item.id)}
                        className="text-emerald-900 font-bold text-lg px-1 cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About / Process Section */}
      <section id="about" className="bg-emerald-900/5 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-emerald-950 mb-4">
            Why KSP Orgothings?
          </h3>
          <p className="text-stone-700 leading-relaxed mb-8">
            Born in a rural village in Tamil Nadu, KSP Orgothings brings pure, unadulterated raw herbs directly from local farms to your doorstep. Every batch of leaves, flowers, and roots is carefully cleaned, shade-dried to preserve natural potency, and packed fresh upon order.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            <div className="bg-white p-5 rounded-xl border border-emerald-100">
              <span className="text-emerald-700 font-bold text-sm">STEP 1</span>
              <h4 className="font-bold text-stone-900 mt-1">Handpicked Fresh</h4>
              <p className="text-xs text-stone-600 mt-1">
                Harvested cleanly from pesticide-free village surroundings.
              </p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-emerald-100">
              <span className="text-emerald-700 font-bold text-sm">STEP 2</span>
              <h4 className="font-bold text-stone-900 mt-1">Hygienic Shade Drying</h4>
              <p className="text-xs text-stone-600 mt-1">
                Dried naturally away from dust and harsh UV rays.
              </p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-emerald-100">
              <span className="text-emerald-700 font-bold text-sm">STEP 3</span>
              <h4 className="font-bold text-stone-900 mt-1">Freshly Packed</h4>
              <p className="text-xs text-stone-600 mt-1">
                Sealed in moisture-proof pouches and shipped to your home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 py-10 px-6 text-center text-sm">
        <p className="font-bold text-white text-lg">KSP Orgothings</p>
        <p className="mt-1">Pure Village Herbs & Natural Botanicals • Tamil Nadu, India</p>
        <div className="mt-4">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-block bg-emerald-700 hover:bg-emerald-600 text-white px-5 py-2 rounded-full text-xs font-semibold transition"
          >
            💬 Chat With Us on WhatsApp
          </a>
        </div>
        <p className="mt-6 text-xs text-emerald-400">
          © 2026 KSP Orgothings. All rights reserved.
        </p>
      </footer>

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex justify-between items-center border-b pb-4">
                <h3 className="text-xl font-bold text-emerald-950">Your Herbal Cart</h3>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-stone-500 hover:text-stone-900 text-2xl font-bold cursor-pointer"
                >
                  ×
                </button>
              </div>

              {totalItems === 0 ? (
                <p className="text-stone-500 text-center py-12">
                  Your cart is empty. Add some pure herbs! 🌿
                </p>
              ) : (
                <div className="mt-4 space-y-4">
                  {Object.entries(cart).map(([id, qty]) => {
                    const item = products.find((p) => p.id === Number(id));
                    if (!item) return null;
                    return (
                      <div
                        key={item.id}
                        className="flex justify-between items-center bg-stone-50 p-3 rounded-xl"
                      >
                        <div>
                          <p className="font-bold text-sm text-stone-900">{item.name}</p>
                          <p className="text-xs text-stone-500">
                            ₹{item.price} × {qty} = ₹{item.price * qty}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="bg-stone-200 px-2.5 py-0.5 rounded font-bold cursor-pointer"
                          >
                            −
                          </button>
                          <span className="font-bold text-sm">{qty}</span>
                          <button
                            onClick={() => addToCart(item.id)}
                            className="bg-stone-200 px-2.5 py-0.5 rounded font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}

                  <div className="pt-4 border-t space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Delivery Address & Pincode
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Enter your city / pincode"
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {totalItems > 0 && (
              <div className="border-t pt-4 mt-6">
                <div className="flex justify-between font-bold text-lg text-emerald-950 mb-4">
                  <span>Subtotal</span>
                  <span>₹{totalAmount}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
                >
                  Place Order via WhatsApp →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}