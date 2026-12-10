"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "./ProductCard";

export default function ShopSection() {
  const { totalItems, openCart } = useCart();
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <section
      id="shop"
      className="py-24 md:py-32 bg-transparent border-b border-[#E6EAE2]/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3">
            <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
              Curated Essentials
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
              Tools for Your Daily Routine.
            </h2>
            <p className="text-base text-[#4A564A] leading-relaxed font-normal">
              Minimalist training hardware, kitchen portion tools, and clean nutrition built to pair directly with your meal and workout plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E8EFE6] text-forest-800 border border-[#C3D9C0] text-xs font-semibold hover:bg-[#C3D9C0]/60 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Bag ({totalItems})</span>
              </button>
            )}
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#E6EAE2] text-xs font-semibold text-[#192019] hover:border-[#C3D9C0] hover:bg-[#FBF9F5] transition-all"
            >
              <span>Explore Full Shop</span>
              <ArrowRight className="w-3.5 h-3.5 text-forest-800" />
            </Link>
          </div>
        </div>

        {/* Featured Grid or Honest Coming Soon State */}
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-[#E6EAE2] shadow-sm text-center max-w-3xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
              Coming Soon
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#192019] tracking-tight">
              Curated Storefront Preparing for Launch.
            </h3>
            <p className="text-sm sm:text-base text-[#4A564A] leading-relaxed max-w-xl mx-auto">
              We are finalizing verified nutrition staples, kitchen portion tools, and minimalist training hardware. Real product listings and photography will appear here at launch.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
