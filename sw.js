// Offline cache for FitReset 30. Bump VERSION whenever files change.
const VERSION = "fitreset30-v4.5.0";
const CORE = ["./", "./index.html", "./guide.js", "./exercises.js", "./manifest.webmanifest", "./icon.svg"];
// Exercise photos (~0.9 MB) so the guides work offline during workouts.
const IMAGES = ["./img/ex/Bent_Over_Two-Dumbbell_Row/0.jpg", "./img/ex/Bent_Over_Two-Dumbbell_Row/1.jpg", "./img/ex/Bodyweight_Squat/0.jpg", "./img/ex/Bodyweight_Squat/1.jpg", "./img/ex/Butt_Lift_Bridge/0.jpg", "./img/ex/Butt_Lift_Bridge/1.jpg", "./img/ex/Cat_Stretch/0.jpg", "./img/ex/Cat_Stretch/1.jpg", "./img/ex/Dead_Bug/0.jpg", "./img/ex/Dead_Bug/1.jpg", "./img/ex/Dumbbell_Bicep_Curl/0.jpg", "./img/ex/Dumbbell_Bicep_Curl/1.jpg", "./img/ex/Dumbbell_Floor_Press/0.jpg", "./img/ex/Dumbbell_Floor_Press/1.jpg", "./img/ex/Dumbbell_Rear_Lunge/0.jpg", "./img/ex/Dumbbell_Rear_Lunge/1.jpg", "./img/ex/Dumbbell_Shoulder_Press/0.jpg", "./img/ex/Dumbbell_Shoulder_Press/1.jpg", "./img/ex/Dumbbell_Squat/0.jpg", "./img/ex/Dumbbell_Squat/1.jpg", "./img/ex/Goblet_Squat/0.jpg", "./img/ex/Goblet_Squat/1.jpg", "./img/ex/One-Arm_Dumbbell_Row/0.jpg", "./img/ex/One-Arm_Dumbbell_Row/1.jpg", "./img/ex/Plank/0.jpg", "./img/ex/Plank/1.jpg", "./img/ex/Reverse_Crunch/0.jpg", "./img/ex/Reverse_Crunch/1.jpg", "./img/ex/Rope_Jumping/0.jpg", "./img/ex/Rope_Jumping/1.jpg", "./img/ex/Side_Bridge/0.jpg", "./img/ex/Side_Bridge/1.jpg", "./img/ex/Standing_Dumbbell_Calf_Raise/0.jpg", "./img/ex/Standing_Dumbbell_Calf_Raise/1.jpg", "./img/ex/Standing_Dumbbell_Triceps_Extension/0.jpg", "./img/ex/Standing_Dumbbell_Triceps_Extension/1.jpg", "./img/ex/Stiff-Legged_Dumbbell_Deadlift/0.jpg", "./img/ex/Stiff-Legged_Dumbbell_Deadlift/1.jpg", "./img/ex/Worlds_Greatest_Stretch/0.jpg", "./img/ex/Worlds_Greatest_Stretch/1.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    await c.addAll(CORE);
    await Promise.allSettled(IMAGES.map(u => c.add(u)));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // food API calls go straight to network
  if (req.mode === "navigate") { // network-first so updates show up
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put("./index.html", copy)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
