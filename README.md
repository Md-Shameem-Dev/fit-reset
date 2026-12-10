# FitReset 30

A 30-day home training, nutrition and habit tracker: dumbbells, a skipping rope and Indian non-vegetarian meals. It's one static page with no build step and no backend. It works offline and can be installed as an app (PWA). Your data stays in your browser.

**Live:** https://md-shameem-dev.github.io/fit-reset/

## Features

- **Auto day tracking**: set a start date and the app opens on today's challenge day. A 30-day heatmap shows how consistent you've been.
- **Personal targets**: calories, protein, fat, carbs and water come from your weight, height, age and activity (Mifflin–St Jeor). You can also set the calorie target by hand.
- **Workout tab**: 7-day split with form cues and a **How to** guide for each exercise: start and finish photos plus numbered steps. Photos are cached so they work offline. Log your sets ("3×12 @ 7 kg") and next week the app shows **last time's numbers** for you to beat.
- **Rest and interval timer**: beeps and vibrates. A floating mini-timer stays visible while you switch tabs.
- **Food search** ([Open Food Facts](https://world.openfoodfacts.org), free, no key): search packaged foods by name or **scan a barcode** with your phone camera. Pick the grams you ate and the macros are filled in.
- **Steps**: enter your daily steps from your phone's step counter. Includes a step goal (set it in Settings), a progress bar and a steps chart.
- **Food log**: 20 one-tap Indian food presets (chicken curry, fish, dal, rice, chapati, idli, dosa and more), plus custom entries, fat tracking, "copy previous day" and grouping by meal.
- **Habits**: 6 daily habits, a water glass counter and a journal (energy, sleep, notes). Some habits tick themselves: finishing the workout ticks the workout habit, and 8 glasses ticks the water habit.
- **Progress**: dated weight and waist entries, total change and kg/week rate.
- **Analytics**: weight chart with a moving average, calories-per-day chart against your target, streaks, weekly and per-habit consistency.
- **Data**: export and import a JSON backup, or erase everything. Data saved by earlier versions (v1/v2) is migrated automatically.

## APIs and data

| What | Source | Notes |
|---|---|---|
| Food search | `search.openfoodfacts.org` | Called only when you tap Search (it's rate-limited). |
| Barcode lookup | `world.openfoodfacts.org/api/v2/product/{code}` | Camera scanning uses the browser's `BarcodeDetector` (Chrome on Android). Other browsers can type the number. |
| Exercise photos and steps | [free-exercise-db](https://github.com/yuhonas/free-exercise-db) | Public domain (Unlicense). Stored in `img/ex/` and `guide.js`. |

**Why there's no automatic step sync:** phone-only step data on Android lives in Health Connect, which only native Android apps can read, not websites. Google Fit's API shuts down at the end of 2026, and the old Fitbit Web API was retired in September 2026. Automatic sync would need a native Android wrapper around this app that reads Health Connect.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works. Offline mode and installing need http(s).

## Changes from the original

- Fixed: food names were inserted as raw HTML (XSS), checkboxes could store duplicates, analytics counted empty days, and weight logs used locale date strings that couldn't be sorted.
- Replaced blocking `alert()`s with toasts. Charts are now sharp on high-DPI screens. Tabs stick to the top, and the layout and tap targets work better on phones.

> Calorie figures are estimates, not medical advice.
