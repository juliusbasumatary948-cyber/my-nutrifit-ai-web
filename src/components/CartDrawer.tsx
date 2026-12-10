"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import ProductVisual from "./ProductVisual";

const FREE_SHIPPING_THRESHOLD = 75;

export default function CartDrawer() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    updateQuantity,
    removeItem,
    clearCart,
    openCart,
    closeCart,
  } = useCart();

  const [orderPlacedId, setOrderPlacedId] = useState<string | null>(null);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutPreview = () => {
    const id = "MNF-" + Math.floor(100000 + Math.random() * 900000);
    setOrderPlacedId(id);
    clearCart();
  };

  const handleClose = () => {
    setOrderPlacedId(null);
    closeCart();
  };

  return (
    <>
      {/* Bottom-right floating bag trigger shown only when cart has items & drawer is closed */}
      {totalItems > 0 && !isOpen && (
        <button
          type="button"
          onClick={openCart}
          aria-label={`Open shopping bag with ${totalItems} items`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-forest-800 text-white text-xs font-semibold shadow-lg hover:bg-forest-700 active:scale-95 transition-all border border-[#C3D9C0]/30"
        >
          <ShoppingBag className="w-4 h-4 text-[#C3D9C0]" />
          <span>Bag ({totalItems})</span>
          <span className="text-white/70 tabular-nums">&bull; ${subtotal.toFixed(0)}</span>
        </button>
      )}

      {/* Slide-Over Bag Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#192019]/35 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          onClick={handleClose}
        >
          <div
            className="w-full max-w-md bg-[#FBF9F5] h-full border-l border-[#E6EAE2] shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E6EAE2] flex items-center justify-between bg-white/80">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-forest-800" />
                <h2 className="text-base font-semibold text-[#192019]">
                  Your Bag{" "}
                  <span className="text-xs font-normal text-[#707E70] tabular-nums">
                    ({totalItems})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="p-2 rounded-full text-[#4A564A] hover:bg-[#E8EFE6] hover:text-forest-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            {!orderPlacedId && (
              <div className="px-6 py-3 bg-[#F7F5F0] border-b border-[#E6EAE2] space-y-1.5">
                <div className="text-[11px] font-medium text-[#3E4A3E] flex items-center justify-between">
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Add <strong className="text-forest-800 tabular-nums">${remainingForFreeShipping.toFixed(0)}</strong> for complimentary shipping
                    </span>
                  ) : (
                    <span className="text-forest-800 font-semibold">
                      Complimentary shipping unlocked
                    </span>
                  )}
                  <span className="text-[10px] text-[#707E70] tabular-nums">
                    {Math.round(progressPct)}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#E6EAE2] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-forest-800 rounded-full transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {orderPlacedId ? (
                <div className="bg-white rounded-2xl p-6 border border-[#C3D9C0] space-y-3 text-center my-8">
                  <div className="w-11 h-11 rounded-full bg-[#E8EFE6] text-forest-800 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#192019]">
                    Order Preview Confirmed
                  </h3>
                  <p className="text-xs text-[#4A564A] leading-relaxed">
                    Reference <strong className="text-[#192019] tabular-nums">{orderPlacedId}</strong> has been prepared in this storefront preview. Live payment processing can be connected directly to Stripe or Shopify checkout links.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#E8EFE6] text-forest-800 mx-auto flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div className="text-sm font-semibold text-[#192019]">
                    Your bag is currently empty
                  </div>
                  <p className="text-xs text-[#707E70] max-w-xs mx-auto leading-relaxed">
                    Add daily training gear, hydration essentials, or kitchen prep tools tailored to your My NutriFit Ai routine.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl p-3.5 border border-[#E6EAE2] flex items-center gap-3.5"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#F7F5F0] border border-[#E6EAE2] flex items-center justify-center flex-shrink-0">
                      <ProductVisual type={product.illustration} className="w-12 h-12" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-semibold text-[#192019] leading-snug truncate">
                          {product.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#707E70] hover:text-rose-700 transition-colors p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-[#707E70] mt-0.5">
                        {product.category}
                      </div>

                      <div className="flex items-center justify-between mt-2.5">
                        <div className="inline-flex items-center border border-[#E6EAE2] rounded-full bg-[#FBF9F5]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#4A564A] hover:text-forest-800"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold tabular-nums text-[#192019]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#4A564A] hover:text-forest-800"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-semibold text-[#192019] tabular-nums">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Checkout Actions */}
            {items.length > 0 && !orderPlacedId && (
              <div className="p-6 border-t border-[#E6EAE2] bg-white space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#4A564A]">
                    <span>Shipping</span>
                    <span className="tabular-nums">
                      {remainingForFreeShipping === 0 ? "Free" : "$6.00"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#192019] pt-1 border-t border-[#E6EAE2]">
                    <span>Estimated Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckoutPreview}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 active:scale-[0.99] transition-all shadow-sm"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
