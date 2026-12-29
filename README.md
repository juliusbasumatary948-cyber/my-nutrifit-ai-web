# MyNutriFitAI World Fruit Reference — Icon & Emoji Edition (v1)

This orphan data branch stores the **MyNutriFitAI World Fruit Reference** PDF alongside a structured JSON catalog of **531** raw edible fruit profiles (`FR-0001`–`FR-0531`) compiled from **18** regional/national food composition tables and peer-reviewed studies.

## Files
- `world_fruits.json` — Full structured catalog (`version: 1`, `totalFoods: 531`, `totalSources: 18`, `photoCount: 0`, `visualStyle: "icon"`, `iconCount: 531`, `uniqueIcons: 14`, `uniqueEmojis: 21`).
- `images/icons/*.png` — **14** cohesive soft 3D clay-style `256×256` fruit icons on a warm cream (`#F7F5F0`) background.
- `pdfs/MyNutriFitAI-World-Fruit-Reference.pdf` — Original 545-page reference PDF stored verbatim (`2,310,479` bytes).

## Source Collections (18 Sources, 531 Profiles)
| Key | Source | Entries |
| :--- | :--- | ---: |
| `TW` | Taiwan / TFDA 2015 | 104 |
| `US` | United States / USDA SR28 | 102 |
| `ID` | Indonesia / TKPI 2020 | 69 |
| `JP` | Japan / MEXT 2020 | 39 |
| `PH` | Philippines / PhilFCT | 38 |
| `BR` | Brazil / TACO 4 | 36 |
| `IN` | India / IFCT 2017 | 35 |
| `AU` | Australia / AFCD release 1 | 22 |
| `WA` | Western Africa / FAO/INFOODS 2019 | 20 |
| `AF` | Africa / World Agroforestry | 19 |
| `DT` | West Asia / Fresh dates (Rutab stage) | 12 |
| `BD` | Bangladesh / FCTB 2013 | 11 |
| `UK` | United Kingdom / CoFID | 11 |
| `AN` | Australia / Native fruit review | 7 |
| `NZ` | New Zealand / Concise tables | 3 |
| `PI` | Pacific Islands / FAO | 1 |
| `NO` | Norway / Matvaretabellen | 1 |
| `PE` | Peru / Camu-camu pulp | 1 |

## Reading Guide & Data Conventions
- **Serving basis:** Every profile refers to **100 g of raw/fresh edible portion**.
- **`NR` (Not Reported):** Missing, ambiguous, or unavailable values are **never** converted to `0`.
- **`Tr` (Trace):** Preserved verbatim in `sourceNutrients` and listed in `flags.traceFields`.
- **`*` (Converted kcal):** Marks kcal converted from kJ (`÷ 4.184`, rounded to 1 decimal); flagged via `flags.convertedCaloriesFromKj`.
- **Ranges & upper bounds (`<`):** Preserved verbatim in `sourceNutrients`, `flags.rangeFields`, and `flags.upperBoundFields` (not collapsed into scalar numbers in `per100g`).
- **Original units preserved:** Exact source units (`μg RAE`, `μg RE`, `μg equiv.`, `mg`, `mg α-TE`, `μg K1`, `mg` vs `g` fatty acids, `μg` vs `mg` copper, `g` vitamin C, `%` sugars/starch/pectin) are kept in `sourceNutrients` and `additionalComponents`; only unambiguous unit conversions are normalized into numeric `per100g`.
- **Carbohydrate basis:** `carbs_g` stores total carbohydrate (`flags.carbohydrateBasis: "total"`); `available_carbs_g` stores available carbohydrate (`flags.carbohydrateBasis: "available"`).
- **Discrepancy flags:** 8 profiles (`FR-0027`, `FR-0063`, `FR-0223`, `FR-0265` copper reconciliation notes; `FR-0313`, `FR-0371`, `FR-0413`, `FR-0448` fatty acids exceeding total fat) carry `flags.hasDiscrepancyWarning: true` along with the original footer `note`.
- **Icons & emojis:** Every record carries both `image` (`images/icons/<slug>.png`) and a standard Unicode `emoji` (21 distinct fruit emojis).

## Nutrient Coverage (Non-NR Profiles)
Calories `517/531` · Carbohydrate `518/531` · Protein `530/531` · Total fat `513/531` · Dietary fibre `467/531` · Total sugars `215/531` · Added sugars `23/531` · Sugar alcohols `2/531` · Vitamin C `492/531` · Biotin `51/531` · Selenium `128/531` · Water `524/531`.
