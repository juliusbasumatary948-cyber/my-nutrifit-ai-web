"use client";

import React, { useState, useMemo } from "react";
import { Search, ShoppingBag, X, Check, Plus } from "lucide-react";
import { products, productCategories, type Product, type ProductCategory } from "../data/products";
import { useCart } from "../context/CartContext";
import InteractiveCanvas from "./InteractiveCanvas";
import Header from "./Header";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import ProductVisual from "./ProductVisual";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const { totalItems, openCart, addItem } = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!searchQuery.trim()) return matchesCat;
      const q = searchQuery.toLowerCase();
      return (
        matchesCat &&
        (item.name.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="relative min-h-screen flex flex-col bg-[#FBF9F5] selection:bg-sage selection:text-forest-900">
      <InteractiveCanvas />

      <div className="relative z-10 flex flex-col flex-1">
        <Header />

        {/* Minimal Storefront Header */}
        <section className="pt-9 pb-8 border-b border-[#E6EAE2]/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-2.5">
                <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
                  My NutriFit Ai Store
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
                  Gear &amp; Nutrition Essentials.
                </h1>
                <p className="text-sm sm:text-[15px] text-[#4A564A] leading-relaxed">
                  Clean kitchen portion tools, minimalist home strength equipment, and unflavored staples designed for consistency.
                </p>
              </div>

              {products.length > 0 && (
                <button
                  type="button"
                  onClick={openCart}
                  className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C3D9C0]" />
                  <span>View Bag ({totalItems})</span>
                </button>
              )}
            </div>

            {products.length > 0 && (
              /* Search & Category Filter Row */
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  {productCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                        selectedCategory === cat
                          ? "bg-forest-800 text-white shadow-sm"
                          : "bg-white/90 text-[#4A564A] border border-[#E6EAE2] hover:bg-[#E8EFE6]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#707E70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-8 py-2 rounded-full bg-white/90 border border-[#E6EAE2] text-xs text-[#192019] placeholder-[#707E70] focus:outline-none focus:ring-2 focus:ring-forest-800"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707E70] hover:text-[#192019]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Product Catalog Grid or Clean Coming Soon Notice */}
        <section className="py-10 md:py-12 flex-1">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {products.length === 0 ? (
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 sm:p-10 text-center border border-[#E6EAE2] shadow-sm space-y-4 max-w-xl mx-auto">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
                  Coming Soon
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                  Our Product Catalog Is Launching Soon.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#4A564A] leading-relaxed">
                  We have cleared all placeholder listings while we finalize real photography, verified gear specs, and clean nutrition staples for launch.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="/#features"
                    className="px-5 py-2.5 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors"
                  >
                    Explore Features
                  </a>
                  <a
                    href="/support#contact"
                    className="px-5 py-2.5 rounded-full bg-[#F7F5F0] text-[#192019] border border-[#E6EAE2] text-xs font-semibold hover:bg-[#E8EFE6] transition-colors"
                  >
                    Contact Team
                  </a>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white/90 rounded-3xl p-12 text-center border border-[#E6EAE2] space-y-3 max-w-md mx-auto">
                <div className="text-base font-semibold text-[#192019]">
                  No products found
                </div>
                <p className="text-xs text-[#4A564A]">
                  Try clearing your search or selecting a different category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="px-4 py-2 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setActiveProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <Footer />
      </div>

      {/* Quick View Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192019]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="bg-[#FBF9F5] w-full max-w-lg rounded-3xl border border-[#E6EAE2] shadow-2xl p-6 sm:p-8 relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close product details"
              className="absolute top-5 right-5 p-2 rounded-full bg-[#E8EFE6] text-forest-800 hover:bg-[#C3D9C0] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-48 rounded-2xl bg-white border border-[#E6EAE2] flex items-center justify-center">
              <ProductVisual type={activeProduct.illustration} className="w-32 h-32" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#526B4E]">
                  {activeProduct.category}
                </span>
                <span className="text-lg font-semibold text-[#192019] tabular-nums">
                  ${activeProduct.price}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-[#192019] tracking-tight">
                {activeProduct.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A564A] leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            <ul className="space-y-1.5 pt-2 border-t border-[#E6EAE2]">
              {activeProduct.specs.map((spec, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-[#3E4A3E]">
                  <Check className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                addItem(activeProduct, 1);
                setActiveProduct(null);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Bag — ${activeProduct.price}</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
