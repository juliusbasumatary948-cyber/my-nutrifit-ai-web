# My NutriFit AI — Australia Food & Nutrition Reference Data

- **`australia_foods.json`**: **3741** structured **FSANZ AUSNUT 2023** food records with all 58 source nutrient components per 100 g edible portion plus calculated kcal (`kJ / 4.184`).
- **`images/`**: **640** unique verified photo files covering **3454 / 3741** (92.3%) foods:
  - 61 embedded reference photos extracted from the source PDF (the 4 publisher-copyrighted Good Food UK photos for Crumpet, Scone, Lasagne, and Sausage roll were intentionally excluded and replaced with free-licensed Wikipedia photos).
  - Free-licensed Wikipedia / Wikimedia Commons food photos (attribution & license stored per record in `photoCredit`, `photoLicense`, and `photoSourceUrl`).
- **Search links preserved**: Unverified Google Image Search URLs from the source PDF are preserved in `imageSearchUrl` without scraping.

## Attribution & Rights
- Nutrient data: © Food Standards Australia New Zealand (AUSNUT 2023), generally licensed under CC BY 4.0. Independent compilation; no endorsement by FSANZ.
- Photos: Per-item attribution and licenses are included in `australia_foods.json`. Review individual third-party photo licenses before commercial redistribution.
