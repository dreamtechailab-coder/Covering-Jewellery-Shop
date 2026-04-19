"use client";

import { useState } from "react";
import ProductCard, { Product } from "@/components/products/ProductCard";
import ProductDetailView from "@/components/products/ProductDetailView";

const products: Product[] = [
  {
    id: "1",
    name: "American Diamond Ony",
    category: "Bangles",
    price: 900,
    originalPrice: 1000,
    discount: "9%",
    image: "/assets/img1 (1).jpg",
    images: ["/assets/img1 (1).jpg", "/assets/img1 (2).jpg", "/assets/img1 (3).jpg", "/assets/img1 (4).jpg"],
    description: "One gram gold covering wedding combo bangles crafted with American Diamond stones. Perfect for bridal and traditional occasions.",
    subtitle: "One Gram Gold Covering - Wedding Combo",
    details: {
      color: "Gold",
      stone: "American Diamond",
      type: "Wedding Combo",
      coating: "One Gram Gold"
    }
  },
  {
    id: "2",
    name: "Small Gold Chain",
    category: "Chains",
    price: 200,
    originalPrice: 210,
    discount: "3%",
    image: "/assets/img1 (2).jpg",
    images: ["/assets/img1 (2).jpg", "/assets/img1 (1).jpg", "/assets/img1 (3).jpg"],
    description: "Elegant small gold chain for daily wear. High-quality polish ensures long-lasting shine.",
    subtitle: "Daily Wear Collection",
    details: {
      color: "Gold",
      material: "Premium Alloy",
      type: "Daily Wear",
      coating: "High Polish"
    }
  },
  {
    id: "3",
    name: "Large Necklace Set",
    category: "Necklaces",
    price: 350,
    originalPrice: 380,
    discount: "5%",
    image: "/assets/img1 (3).jpg",
    images: ["/assets/img1 (3).jpg", "/assets/img1 (4).jpg", "/assets/img1 (5).jpg"],
    description: "Stunning large necklace set for grand events. Traditional design with a modern touch.",
    subtitle: "Festive Collection",
    details: {
      color: "Gold",
      stone: "Semi-Precious",
      type: "Festive Wear",
      coating: "Matt Finish"
    }
  },
  {
    id: "4",
    name: "Classic Bangle Pair",
    category: "Bangles",
    price: 450,
    originalPrice: 500,
    discount: "10%",
    image: "/assets/img1 (4).jpg",
    images: ["/assets/img1 (4).jpg", "/assets/img1 (1).jpg"],
    description: "Classic pair of bangles with intricate carvings. Ideal for ethnic outfits.",
    subtitle: "Traditional Heritage",
    details: {
      color: "Gold",
      stone: "None",
      type: "Ethnic Wear",
      coating: "Antique Gold"
    }
  },
  {
    id: "5",
    name: "Intricate Pendant",
    category: "Pendants",
    price: 150,
    originalPrice: 165,
    discount: "9%",
    image: "/assets/img1 (5).jpg",
    images: ["/assets/img1 (5).jpg", "/assets/img1 (2).jpg"],
    description: "Delicately designed pendant with floral patterns. Lightweight and beautiful.",
    subtitle: "Minimalist Charm",
    details: {
      color: "Gold",
      stone: "Zircon",
      type: "Casual Wear",
      coating: "Smooth Finish"
    }
  }
];

import AboutOwner from "@/components/home/AboutOwner";

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      {/* Fixed full-screen overlay — escapes MainLayout padding & scroll */}
      {selectedProduct && (
        <div className="fixed top-20 left-0 md:left-64 right-0 bottom-0 z-30 bg-white">
          <ProductDetailView
            product={selectedProduct}
            onBack={() => setSelectedProduct(null)}
          />
        </div>
      )}

      <div className="space-y-8 animate-in fade-in duration-500">

      {/* Hero Section per Wireframe */}
      <section className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4 space-x-4">
        <div className="bg-[#0B1120] text-[#E1B15B] text-xs font-bold px-3 py-1 rounded uppercase tracking-wider shrink-0 mt-1">
          About our shop
        </div>
        <p className="text-gray-600 leading-relaxed font-light text-sm md:text-base">
          Welcome to <strong className="font-serif text-[#0B1120] font-semibold">MA Covering Jewelry Shop</strong>, where elegance meets affordability. We offer a wide range of beautifully crafted covering jewelry.
        </p>
      </section>

      {/* Today's Offers Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-extrabold text-[#0B1120] tracking-[0.2em] uppercase flex items-center gap-3 leading-none">
            <span className="w-2 h-2 bg-[#0B1120] rotate-45 shrink-0"></span>
            <span className="translate-y-[0.2px]">Today's Offers</span>
          </h2>
          <button className="bg-[#0B1120] text-[#E1B15B] text-xs font-bold px-3 py-1 rounded uppercase tracking-wider shrink-0 mt-1 cursor-pointer hover:opacity-90 transition-opacity">
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={setSelectedProduct}
            />
          ))}
        </div>
      </section>
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-extrabold text-[#0B1120] tracking-[0.2em] uppercase flex items-center gap-3 leading-none">
            <span className="w-2 h-2 bg-[#0B1120] rotate-45 shrink-0"></span>
            <span className="translate-y-[0.2px]">About Shop Owner</span>
          </h2>
        </div>
      {/* About Shop Owner Section */}
      <AboutOwner />
      </section>
      </div>
    </>
  );
}

