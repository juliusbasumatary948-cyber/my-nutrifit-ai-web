# Indian Food Nutrition Reference — Icon & Emoji Edition (v3)

This branch backs on-demand food search in **My NutriFit AI** with **1,613** Indian food nutrition records across **23** categories (IFCT 2017 Ingredients, Oils & Fats, Prepared Foods, and Northeast India Regional Foods).

## What Changed in v3
- Removed all real/third-party photographs from the live branch tip (`images/`).
- Replaced them with **90 custom soft 3D clay-style `256×256` food icons** under `images/icons/<slug>.png` plus an accurate per-item Unicode `emoji` fallback on every one of the **1,613** food records.
- Preserved **100%** of nutrition profiles (`per100g`, `perServing`, `fattyAcidPct`) unchanged.

## Files
- `indian_foods.json` — Full v3 catalog (`version: 3`, `visualStyle: "icon"`, `photoCount: 0`, `iconCount: 1613`, `uniqueIcons: 90`).
- `images/icons/*.png` — 90 cohesive `256×256` food icons on a warm cream `#F7F5F0` background.
