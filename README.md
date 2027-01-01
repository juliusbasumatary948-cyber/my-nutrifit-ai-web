# Australian Food & Nutrition Reference — Clean Real Photos + Icons & Emojis (AUSNUT 2023, v4)

This branch backs on-demand Australian food search in **My NutriFit AI** with **3,741** FSANZ AUSNUT 2023 records across **24** food groups.

## What Changed in v4
- Added **2,437 (65%)** visually verified, clean, free-licensed (CC0 / CC-BY / Public Domain) real food photographs under `images/photos/` (**495** unique `480×360` progressive JPEGs, **13.31 MB** total):
  - **1,281** exact food/dish matches
  - **1,156** dish-family matches
- Every unique photo passed automated license, resolution (`≥ 500×340`), aspect-ratio, brightness/contrast checks **plus** manual contact-sheet visual review to exclude plants/flowers, live animals, botanical drawings, branded packaging/logos, lab vials, carcasses, and mismatched photos.
- Preserved **757** universal soft 3D clay icons (`images/icons/`) and **547** exact Unicode emoji items for supplements, infant formulas, exotic game, dry mixes, and any food without a clean verified photo (`iconFallback` kept on photo items).
- Preserved **100%** of all 58 source nutrient components + calculated `kcal` unchanged (`nutDrift = 0`).

## Source Attribution
- Food nutrient data: FSANZ AUSNUT 2023 (CC BY 4.0).
- Food photography: Individual `photoCredit`, `photoLicense`, and `photoSourceUrl` metadata stored per item from Wikipedia / Wikimedia Commons.
