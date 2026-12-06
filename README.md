# FitReset 30

A 30-day home training, nutrition and habit tracker: dumbbells, a skipping rope and Indian non-vegetarian meals. It's one static page with no build step and no backend. It works offline and can be installed as an app (PWA). Your data stays in your browser.

**Live:** https://Md-Shameem-Dev.github.io/fitreset-30/

## Features

- **Auto day tracking**: set a start date and the app opens on today's challenge day. A 30-day heatmap shows how consistent you've been.
- **Personal targets**: calories, protein, fat, carbs and water come from your weight, height, age and activity (Mifflin–St Jeor). You can also set the calorie target by hand.
- **Workout tab**: 7-day split with form cues for each exercise. Log your sets ("3×12 @ 7 kg") and next week the app shows **last time's numbers** for you to beat.
- **Rest and interval timer**: beeps and vibrates. A floating mini-timer stays visible while you switch tabs.
- **Food log**: 20 one-tap Indian food presets (chicken curry, fish, dal, rice, chapati, idli, dosa and more), plus custom entries, fat tracking, "copy previous day" and grouping by meal.
- **Habits**: 6 daily habits, a water glass counter and a journal (energy, sleep, notes). Some habits tick themselves: finishing the workout ticks the workout habit, and 8 glasses ticks the water habit.
- **Progress**: dated weight and waist entries, total change and kg/week rate.
- **Analytics**: weight chart with a moving average, calories-per-day chart against your target, streaks, weekly and per-habit consistency.
- **Data**: export and import a JSON backup, or erase everything. Data saved by earlier versions (v1/v2) is migrated automatically.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works. Offline mode and installing need http(s).

## Changes from the original

- Fixed: food names were inserted as raw HTML (XSS), checkboxes could store duplicates, analytics counted empty days, and weight logs used locale date strings that couldn't be sorted.
- Replaced blocking `alert()`s with toasts. Charts are now sharp on high-DPI screens. Tabs stick to the top, and the layout and tap targets work better on phones.

> Calorie figures are estimates, not medical advice.
