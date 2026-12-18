# MyNutriFitAI workout demo pack

**Contents:** 415 exercises, 409 labeled for gym use, 796 frames, 176 linked videos across 92 exercises. Categories can overlap because several muscles can be primary for the same movement.

## Add it to your Flutter app

1. Extract this ZIP. Copy `assets/workouts/` into the Flutter project root. Keep this README and the `licenses/` folder with the assets in GitHub.
2. Add these entries under the existing `flutter:` key in `pubspec.yaml` (merge with any existing `assets:` list):
   ```yaml
   flutter:
     assets:
       - assets/workouts/catalog.json
       - assets/workouts/images/
   ```
3. Run `flutter pub get`. Load the catalog with `rootBundle.loadString('assets/workouts/catalog.json')` (import `package:flutter/services.dart`). Decode it with `jsonDecode` from `dart:convert`. Use `exercises` for the list, `showInGym` for the gym filter, `bodyGroups` for filtering, and `groups` for the category cards. To show a card visual, use `Image.asset(group['cover'] as String, fit: BoxFit.contain)`.
4. For an exercise detail page, display the paths in `images` in the order listed in `frames`. Use `Image.asset`. Label them Start, Mid, End or Hold as applicable. These are pose references, not recorded movement. If an exercise has no verified image, use its category cover only on the category page; on the detail page say “Demo not available” instead of showing a different exercise.

Everything in the primary pack works offline; there is no runtime API, key, or GitHub hotlink. The CSV index is for reviewing coverage, not required by the app. For updates to the visual feed, keep the stable exercise IDs or add an explicit mapping.

## Artwork and review

The bundled art and source metadata are by Marvin Nazari, under CC0 1.0; see `licenses/MarvinNazari-CC0.txt`. [Pinned source](https://github.com/MarvinNazari/exercise-images/tree/2786aefa4b36a08faeca8114e0d1eb0af3ef6732). This pack downsizes the WebP files, flattens their paths for Flutter, and adds gym filters/category cards. A sample of the art was inspected and all file references were checked. The upstream illustrations are AI-generated and are not coach-reviewed. Do not call them video or promise correct form from the images alone. Have a trainer check the movements and equipment positions before release, starting with free-weight and machine exercises. Review the first supported exercise list on both Android and iOS.

## Optional: actual movement clips

`optional-wger-videos.csv` is a separate index, not bundled video. It contains Goulart clips from [wger’s video catalog](https://wger.de/api/v2/video/), with the original exercise page, direct MP4 and license. Angles can repeat exercises. Check each selected clip on its exercise page and match equipment/variation manually before connecting it to a catalog ID. Do not automatically match just by muscle group. The clips are not claimed to use the same character as the primary pack. Reusing or distributing a clip requires creator/source/license credit, noting any changes, and using the same license for shared adaptations. Those terms are distinct from CC0. See [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). These URLs are source references; you can download selected clips once and bundle them separately instead of making the Flutter app call wger.
