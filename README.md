# Indian Food Nutrition Reference — Expanded Icon & Emoji Edition (v4)

This branch backs on-demand food search in **My NutriFit AI** with **3,213** Indian food and recipe records (IFCT 2017 Ingredients, Oils & Fats, Prepared Foods, Published Recipes, Research-Estimated Regional Recipes, and Northeast India Regional Foods).

## What Changed in v4
- Kept all **1,613** v3 base records byte-for-byte unchanged (`528` IFCT ingredients, `14` oils/fats, `1,014` Anuvaad INDB prepared foods, and `57` Northeast India study records).
- Added **1,600** missing records extracted from the expanded Indian Food & Recipe Reference PDF:
  - **287** publisher-reported recipe variants (`perServing` nutrition + direct `sourceUrl` from Dassana's Veg Recipes, Swasthi's Recipes, Ministry of Curry, and Vegan Richa).
  - **1,270** IndicRecipeNutri research-estimated regional recipes (`per100g` modeled estimates + direct `sourceUrl`; marked `nutritionEstimated: true`).
  - **43** Northeast India regional recipe-name references (`Archana's Kitchen` / Jain 2020; marked `nutritionVerified: false` with `NR` nutrition).
- Assigned a custom `images/icons/<slug>.png` icon (from the 90 existing clay-style `256×256` icons) and a per-item Unicode `emoji` to every single record using a dish-specific classifier rather than copying placeholder PDF icons.

## Licensing & Reuse Notice
- **IndicRecipeNutri (Badgujar, Borde & Gurav, 2026)** entries are **CC BY-NC-SA 4.0** (modeled noncommercial research estimates, not laboratory-measured Indian composition). Retain attribution and do not redistribute commercially without appropriate permission.
- Publisher recipe metadata and Archana's Kitchen recipe-name links remain subject to their respective source terms.
- Original IFCT 2017, Anuvaad INDB 2024.11, and Northeast India study records retain their original citations and reuse terms.

## Files
- `indian_foods.json` — Full v4 catalog (`version: 4`, `visualStyle: "icon"`, `photoCount: 0`, `totalFoods: 3213`, `iconCount: 3213`, `uniqueIcons: 90`, `uniqueEmojis: 92`).
- `images/icons/*.png` — 90 cohesive `256×256` food icons on a warm cream `#F7F5F0` background.
