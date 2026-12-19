"use client";

import { useState } from "react";
import ProductCard, { Product } from "@/components/products/ProductCard";
import ProductDetailView from "@/components/products/ProductDetailView";

const products: Product[] = [
  {
    id: "1",
    name: "American Diamond Ony",
    category: "Bangles",
    subcategory: "American Diamond",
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
    subcategory: "Daily Wear Chains",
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
    subcategory: "Short Necklaces",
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
    subcategory: "Antique Bangles",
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
    subcategory: "Fashion Pendants",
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

import HeroCarousel from "@/components/home/HeroCarousel";
import { useStore } from "@/components/providers/StoreContext";

export default function Home() {
  const { search, setSearch, category, setCategory, subcategory } = useStore();
  // Remember which filter the detail view was opened under, so changing the
  // search or category naturally returns to the grid.
  const filterKey = `${category ?? ""}|${subcategory ?? ""}|${search}`;
  const [selected, setSelected] = useState<{ product: Product; key: string } | null>(null);
  const selectedProduct = selected && selected.key === filterKey ? selected.product : null;

  const query = search.trim().toLowerCase();
  const visibleProducts = products.filter((p) => {
    if (category && p.category.toLowerCase() !== category.toLowerCase()) return false;
    if (subcategory && p.subcategory !== subcategory) return false;
    if (!query) return true;
    return [p.name, p.category, p.subtitle ?? "", p.description].some((f) => f.toLowerCase().includes(query));
  });
  const filtered = Boolean(category || subcategory || query);

  const shopCategory = (name: string) => {
    setSearch("");
    setCategory(name);
    document.getElementById("offers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFilters = () => {
    setSearch("");
    setCategory(null);
  };

  return (
    <>
      {/* Fixed overlay below the navbar and beside the sidebar */}
      {selectedProduct && (
        <div className="fixed top-[128px] md:top-[72px] left-0 md:left-60 right-0 bottom-0 z-20 bg-white">
          <ProductDetailView product={selectedProduct} onBack={() => setSelected(null)} />
        </div>
      )}

      <div className="space-y-10 animate-in fade-in duration-500">
        <HeroCarousel onShop={shopCategory} />

        {/* Today's Offers */}
        <section id="offers" className="scroll-mt-[150px] md:scroll-mt-24">
          <div className="flex items-center justify-between mb-6 gap-4">
            <h2 className="flex items-center gap-3 text-xl md:text-2xl font-extrabold text-[#0D182E] uppercase tracking-tight">
              <svg className="w-7 h-7 text-[#D4AF37] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" viewBox="0 0 24 24">
                <path d="M6.5 4h11L22 9.5 12 21 2 9.5 6.5 4z" />
                <path d="M2 9.5h20M9 4l-2 5.5L12 21l5-11.5L15 4" />
              </svg>
              {subcategory ?? category ?? "Today's Offers"}
            </h2>
            <button
              onClick={clearFilters}
              className="px-5 py-2.5 rounded-full bg-[#112240] text-white text-xs md:text-sm font-semibold uppercase tracking-wide hover:bg-[#1E365C] transition-colors cursor-pointer"
            >
              View All
            </button>
          </div>

          {filtered && (
            <p className="mb-5 text-sm text-[#0D182E]/60">
              {visibleProducts.length} {visibleProducts.length === 1 ? "result" : "results"}
              {category && <> in <strong className="text-[#0D182E]">{subcategory ? `${category} › ${subcategory}` : category}</strong></>}
              {query && <> for “<strong className="text-[#0D182E]">{search.trim()}</strong>”</>}
            </p>
          )}

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-5">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={(p) => setSelected({ product: p, key: filterKey })}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-white rounded-2xl border border-[#EFE9DA]">
              <p className="font-serif text-xl text-[#0D182E] mb-2">No pieces found</p>
              <p className="text-sm text-[#0D182E]/60 mb-5">Try another search or browse a different collection.</p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 rounded-full bg-[#0D182E] text-white text-sm font-medium hover:bg-[#1E365C] transition-colors cursor-pointer"
              >
                Show all jewellery
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
