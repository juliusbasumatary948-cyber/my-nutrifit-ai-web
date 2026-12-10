"use client";

import React, { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductVisual from "./ProductVisual";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-[#E6EAE2] shadow-sm hover:border-[#C3D9C0] hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Product Illustration Box */}
        <div
          onClick={onQuickView ? () => onQuickView(product) : undefined}
          className={`relative h-44 rounded-2xl bg-[#F7F5F0] border border-[#E6EAE2]/80 flex items-center justify-center mb-4 overflow-hidden ${
            onQuickView ? "cursor-pointer group" : ""
          }`}
        >
          {product.badge && (
            <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8EFE6] text-forest-800 border border-[#C3D9C0]/60">
              {product.badge}
            </span>
          )}
          <ProductVisual
            type={product.illustration}
            className="w-28 h-28 transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Category + Price Row */}
        <div className="flex items-center justify-between text-[11px] mb-1.5">
          <span className="uppercase tracking-[0.12em] font-semibold text-[#526B4E]">
            {product.category}
          </span>
          <span className="text-sm font-semibold text-[#192019] tabular-nums">
            ${product.price}
          </span>
        </div>

        {/* Name + Tagline */}
        <h3 className="text-base font-semibold text-[#192019] tracking-tight leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-[#4A564A] leading-relaxed mt-1.5">
          {product.tagline}
        </p>
      </div>

      {/* Actions */}
      <div className="pt-4 mt-4 border-t border-[#E6EAE2]/70 flex items-center gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-semibold transition-all ${
            justAdded
              ? "bg-[#E8EFE6] text-forest-800 border border-[#C3D9C0]"
              : "bg-forest-800 text-white hover:bg-forest-700 active:scale-[0.98]"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </>
          )}
        </button>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="px-3.5 py-2.5 rounded-full bg-[#F7F5F0] text-[#192019] text-xs font-medium hover:bg-[#E8EFE6] transition-colors"
          >
            Details
          </button>
        )}
      </div>
    </div>
  );
}
