import React from "react";
import type { ProductIllustrationId } from "../data/products";

export default function ProductVisual({
  type,
  className = "w-24 h-24",
}: {
  type: ProductIllustrationId;
  className?: string;
}) {
  switch (type) {
    case "core-roller":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="44" width="68" height="8" rx="4" fill="#2B342B" />
          <rect x="33" y="45" width="30" height="6" rx="2" fill="#A9B5A9" />
          <ellipse cx="42" cy="48" rx="9" ry="26" fill="#192019" stroke="#C3D9C0" strokeWidth="1.5" />
          <ellipse cx="54" cy="48" rx="9" ry="26" fill="#1B4329" stroke="#C3D9C0" strokeWidth="1.5" />
          <circle cx="54" cy="48" r="4" fill="#FBF9F5" />
        </svg>
      );

    case "jump-rope":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <path
            d="M28 54 C24 80, 72 80, 68 54"
            stroke="#1B4329"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M32 54 C30 72, 66 72, 64 54"
            stroke="#8EA98A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />
          <rect x="24" y="24" width="10" height="32" rx="4" transform="rotate(-12 24 24)" fill="#192019" />
          <rect x="62" y="22" width="10" height="32" rx="4" transform="rotate(12 62 22)" fill="#192019" />
          <circle cx="29" cy="24" r="3" fill="#236836" />
          <circle cx="67" cy="24" r="3" fill="#236836" />
        </svg>
      );

    case "hydration-bottle":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <path d="M40 16 C40 10, 56 10, 56 16" stroke="#C68E4E" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="38" y="18" width="20" height="8" rx="2.5" fill="#D4A36A" />
          <rect x="34" y="26" width="28" height="54" rx="8" fill="#E8EFE6" stroke="#1B4329" strokeWidth="1.8" />
          <rect x="34" y="40" width="28" height="34" rx="6" fill="#6BB33B" fillOpacity="0.85" />
          <line x1="40" y1="48" x2="56" y2="48" stroke="#E8EFE6" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="57" x2="56" y2="57" stroke="#E8EFE6" strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="66" x2="56" y2="66" stroke="#E8EFE6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "food-scale":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="26" width="60" height="46" rx="10" fill="#FFFFFF" stroke="#1B4329" strokeWidth="2" />
          <circle cx="48" cy="43" r="13" fill="#F7F5F0" stroke="#C3D9C0" strokeWidth="1.5" />
          <rect x="33" y="60" width="30" height="7" rx="2" fill="#192019" />
          <rect x="37" y="62.5" width="14" height="2" rx="1" fill="#C3D9C0" />
          <circle cx="48" cy="43" r="4" fill="#236836" />
        </svg>
      );

    case "meal-containers":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="20" y="46" width="56" height="26" rx="5" fill="#E8EFE6" stroke="#1B4329" strokeWidth="1.8" />
          <rect x="18" y="42" width="60" height="6" rx="3" fill="#D4A36A" />
          <rect x="24" y="24" width="48" height="18" rx="4" fill="#FFFFFF" stroke="#236836" strokeWidth="1.8" />
          <rect x="22" y="20" width="52" height="5" rx="2.5" fill="#D4A36A" />
          <line x1="48" y1="48" x2="48" y2="70" stroke="#C3D9C0" strokeWidth="1.5" />
        </svg>
      );

    case "protein-pouch":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <path d="M28 20 L68 20 L72 74 C72 77 69 79 66 79 L30 79 C27 79 24 77 24 74 Z" fill="#F7F5F0" stroke="#1B4329" strokeWidth="1.8" />
          <line x1="28" y1="27" x2="68" y2="27" stroke="#C3D9C0" strokeWidth="1.8" />
          <rect x="33" y="38" width="30" height="26" rx="4" fill="#1B4329" />
          <circle cx="48" cy="48" r="5" fill="#C3D9C0" />
          <rect x="39" y="57" width="18" height="2" rx="1" fill="#FBF9F5" />
        </svg>
      );
  }
}
