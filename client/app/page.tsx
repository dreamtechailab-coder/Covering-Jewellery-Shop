"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { DUMMY_PRODUCTS } from "@/data/dummyProducts";
import ProductCard, { Product } from "@/components/products/ProductCard";
import ProductDetailView from "@/components/products/ProductDetailView";



import HeroCarousel from "@/components/home/HeroCarousel";
import { useStore } from "@/components/providers/StoreContext";

export default function Home() {
  const { search, setSearch, category, setCategory, subcategory } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    api.products()
      // Fall back to the local catalogue when the API is empty or unreachable
      .then((list) => { if (!cancelled) setProducts(list.length > 0 ? list : DUMMY_PRODUCTS); })
      .catch(() => { if (!cancelled) setProducts(DUMMY_PRODUCTS); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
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
        <div className="fixed top-[128px] md:top-[72px] left-0 md:left-60 right-0 bottom-[calc(56px+env(safe-area-inset-bottom))] md:bottom-0 z-20 bg-white">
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

          {filtered && !loading && (
            <p className="mb-5 text-sm text-[#0D182E]/60">
              {visibleProducts.length} {visibleProducts.length === 1 ? "result" : "results"}
              {category && <> in <strong className="text-[#0D182E]">{subcategory ? `${category} › ${subcategory}` : category}</strong></>}
              {query && <> for “<strong className="text-[#0D182E]">{search.trim()}</strong>”</>}
            </p>
          )}

          {loading ? (
            <p className="py-16 text-center text-[#0D182E]/60">Loading jewellery…</p>
          ) : visibleProducts.length > 0 ? (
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
              <p className="text-xl font-semibold text-[#0D182E] mb-2">No pieces found</p>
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
