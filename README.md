# MyNutriFitAI 19-Countries Food Composition — Icon & Emoji Edition (v1)

This orphan data branch stores the **MyNutriFitAI 19-Countries Food Composition** PDF (`3,060` pages) alongside structured per-country JSON catalogs covering **11,520** foods and products across **19 countries/markets** and **27 source groups**.

## Files
- `manifest.json` — Master index (`version: 1`, `totalFoods: 11520`, `totalCountries: 19`, `totalSources: 27`, `per100mLCount: 59`, `photoCount: 0`, `visualStyle: "icon"`, `uniqueIcons: 70`, `uniqueEmojis: 86`).
- `countries/<cc>.json` — **19** compact per-country JSON catalogs (`20.10 MB` total) for fast on-demand loading.
- `images/icons/*.png` — **70** cohesive soft 3D clay-style `256×256` food icons on a warm cream (`#F7F5F0`) background.
- `pdfs/MyNutriFitAI-19-Countries-Icons.pdf` — Original 3,060-page reference PDF stored verbatim (`16,103,732` bytes).

## Countries & Markets (19 Countries, 11,520 Records)
| Code | Country / Market | JSON File | Records | 100 mL Drinks | Size |
| :--- | :--- | :--- | ---: | ---: | ---: |
| `BR` | Brazil | `countries/br.json` | 483 | 0 | 936.7 KB |
| `CN` | China | `countries/cn.json` | 1,428 | 0 | 2439.0 KB |
| `FR` | France | `countries/fr.json` | 2,438 | 0 | 5173.5 KB |
| `ID` | Indonesia | `countries/id.json` | 912 | 0 | 1406.8 KB |
| `IE` | Ireland | `countries/ie.json` | 70 | 0 | 93.1 KB |
| `IT` | Italy | `countries/it.json` | 800 | 0 | 1074.8 KB |
| `JP` | Japan | `countries/jp.json` | 2,280 | 0 | 4625.0 KB |
| `MY` | Malaysia | `countries/my.json` | 169 | 0 | 250.2 KB |
| `MX` | Mexico | `countries/mx.json` | 29 | 0 | 39.1 KB |
| `NZ` | New Zealand | `countries/nz.json` | 540 | 0 | 1023.8 KB |
| `NG` | Nigeria | `countries/ng.json` | 36 | 0 | 70.7 KB |
| `PH` | Philippines | `countries/ph.json` | 168 | 0 | 271.4 KB |
| `SA` | Saudi Arabia | `countries/sa.json` | 25 | 0 | 38.7 KB |
| `SG` | Singapore | `countries/sg.json` | 153 | 0 | 214.7 KB |
| `ZA` | South Africa | `countries/za.json` | 37 | 0 | 53.3 KB |
| `KR` | South Korea | `countries/kr.json` | 427 | 0 | 593.2 KB |
| `ES` | Spain | `countries/es.json` | 88 | 0 | 117.5 KB |
| `TH` | Thailand | `countries/th.json` | 1,418 | 59 | 2132.8 KB |
| `AE` | United Arab Emirates | `countries/ae.json` | 19 | 0 | 26.7 KB |

## Sources & Reuse Terms (27 Source Groups)
> **Important:** Keep `sourcePrefix`, `sourceUrl`, and `licenseTerms` with every record. `NR` in `licenseTerms` means reuse permission is unconfirmed (`6,972 / 11,520` records). Separate restricted records from commercial builds and confirm current source terms before release.

| Prefix | Source | Records | Reuse / License Terms | URL |
| :--- | :--- | ---: | :--- | :--- |
| `BR` | NEPA / UNICAMP, TACO, fourth edition, JSON transcription | 483 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/marcelosanto/tabela_taco) |
| `CN` | China Food Composition, sixth edition, OCR transcription | 1,428 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/Sanotsu/china-food-composition-data) |
| `FR` | ANSES Ciqual, English table via Open Food Facts, archived extract | 2,438 | Ciqual Open Licence. Verify archived edition and attribution before release. | [Link](https://github.com/openfoodfacts/openfoodfacts-server/blob/main/external-data/ciqual/ciqual/CIQUAL.csv) |
| `ID` | Indonesian TKPI 2020 transcription, source and page in record notes | 912 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/ancxlol/tkpi-2020-database) |
| `IE` | Tesco Ireland, product labels | 36 | NR. Confirm reuse rights with the source before distribution. | [Link](https://www.tesco.ie/) |
| `IE-V` | SuperValu Ireland, product labels | 32 | NR. Confirm reuse rights with the source before distribution. | [Link](https://shop.supervalu.ie/) |
| `IE-S` | Subway Ireland and shared UK / Ireland menus, archived panels | 2 | NR. Confirm reuse rights with the source before distribution. | [Link](https://www.subway.com/en-ie/) |
| `IT` | CREA, Tabelle di composizione degli alimenti, individual tables | 93 | Credit CREA. Commercial rights NR. Verify permission. | [Link](https://www.alimentinutrizione.it/tabelle-di-composizione-degli-alimenti) |
| `IT-F` | FoodLab, CREA-labelled macro extract, zero-based array index | 707 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/ManuRoma02/FoodLab/blob/master/app/src/main/assets/data/crea_foods.json) |
| `JP` | MEXT, Standard Tables of Food Composition 2020, 8th ed., transcription | 2,280 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/katoharu432/standards-tables-of-food-composition-in-japan) |
| `MY` | Ministry of Health, current MyFCD via food-nutrition raw JSON | 98 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/intanypurbasari/food-nutrition/blob/main/data_raw/myfcd_raw.json) |
| `MY-H` | Ministry of Health, MyFCD 1997, nutrient composition pages | 71 | NR. Confirm reuse rights with the source before distribution. | [Link](https://myfcd.moh.gov.my/) |
| `MX-P` | Profeco, Revista del Consumidor, November 2025, tortilla de maíz | 1 | NR. Confirm reuse rights with the source before distribution. | [Link](https://revistadelconsumidor.profeco.gob.mx/media/revistas/revista_2025_11_completo.pdf#page=28) |
| `MX` | Mission Foods México, product nutrition panels | 28 | NR. Confirm reuse rights with the source before distribution. | [Link](https://missionfoods.com.mx/) |
| `NZ` | Plant & Food Research and Ministry of Health, Concise NZ Tables, 11th ed. | 540 | Copyright 2015. All rights reserved. Check licensing before reuse. | [Link](https://www.foodcomposition.co.nz/downloads/concise-11-edition.pdf) |
| `NG` | FAO/INFOODS WAFCT 2019, Nigeria-linked subset via West African Foods | 34 | WAFCT CC BY-NC-SA 3.0 IGO. Commercial use requires separate clearance. | [Link](https://github.com/adechisomeje/west-african-foods) |
| `NG-R` | West African Foods, contributor estimates for Nigerian recipes | 2 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/adechisomeje/west-african-foods) |
| `PH` | DOST-FNRI, Philippine Food Composition Tables via fct-fnri-api | 168 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/nedpals/fct-fnri-api) |
| `SA` | Basaqr et al., Frontiers in Nutrition (2025), Tables 3 and 4, ESHA means | 25 | CC BY. Credit authors, link original and indicate changes. | [Link](https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2025.1658078/pdf) |
| `SG` | HealthXchange hawker serving data via hawker_stacked.csv | 56 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/hxchua/datadoubleconfirm/blob/master/datasets/hawker_stacked.csv) |
| `SG-F` | NTUC FairPrice Singapore, labelled 100 g servings | 97 | NR. Confirm reuse rights with the source before distribution. | [Link](https://www.fairprice.com.sg/) |
| `ZA` | KOO South Africa, as-packed panels | 37 | NR. Confirm reuse rights with the source before distribution. | [Link](https://www.koo.co.za/) |
| `KR` | Yorijori, nutrient.csv, 100 g rows only, secondary data | 427 | NR. Confirm reuse rights with the source before distribution. | [Link](https://github.com/gichangee/Yorijori/blob/main/bigdata/data/nutrient/nutrient.csv) |
| `ES` | Carrefour España, product nutrition panels | 88 | NR. Confirm reuse rights with the source before distribution. | [Link](https://www.carrefour.es/) |
| `TH` | Institute of Nutrition, Mahidol University, Thai FCD via ThaiFood_Data | 1,418 | Noncommercial with acknowledgement. Contact INMU for commercial use. | [Link](https://github.com/jxyluvcode/thaiFood_Data) |
| `AE` | Al Dhaheri et al., BMC Nutrition, Table 3, UAE test foods | 5 | NR. Confirm reuse rights with the source before distribution. | [Link](https://d-nb.info/1130966968/34#page=4) |
| `AE-A` | Near East food composition proceedings, UAE, Table 1 | 14 | NR. Confirm reuse rights with the source before distribution. | [Link](https://acnut.com/wp-content/uploads/educational_articles/Establishing%20Food%20Composition%20Data%20For%20The%20Near%20East.pdf#page=64) |

## Data Conventions
- **Basis:** Values are per **100 g** (`per100g`) except the **59** drinks explicitly marked per **100 mL** (`per100mL`, `basis: "100mL"`).
- **`NR` / `Tr` / Limits (`<`, `>`, `≤`, `≥`):** Preserved verbatim in `rawFields`, `flags.traceFields`, and `flags.limitFields` — never fabricated into numeric `0` or scalar numbers inside `per100g` / `per100mL`.
- **Vitamin conventions:** `A-RAE μg`, `A-RE μg`, and `A* μg` (unspecified table convention) are kept in separate keys.
- **Icons & emojis:** Every one of the **11,520** records carries both `image` (`images/icons/<slug>.png`) and a standard Unicode `emoji` (`0` missing assets, `0` photos).
