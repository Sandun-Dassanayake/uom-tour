# University Tour web map - Orientation Programme 2026

A phone-friendly web map for the campus tour. Students open one link, tap **Start tour**, and as they walk into range of a stop its photo pops up. All stops are also shown as numbered pins on the campus map and in a list.

Everything here is free: Leaflet (map library, included in `lib/`), OpenStreetMap (base map), and any free static host such as GitHub Pages.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The app. You should not need to edit it. |
| `places.js` | Settings and the list of 27 stops. This is the file you edit. |
| `photos/` | One photo per stop, named as listed in `places.js`. |
| `lib/` | The Leaflet map library. |

## Getting it live - 4 steps

### 1. Put it online (free)

Location only works on `https://` pages, and the base map only loads from a hosted page, so host it first.

GitHub Pages:
1. Create a free GitHub account and a new **public** repository, for example `campus-tour`.
2. Upload the contents of this folder (Add file > Upload files; drag everything in, including the `lib` and `photos` folders).
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute the site is at `https://YOUR-USERNAME.github.io/campus-tour/`.

Netlify Drop and Cloudflare Pages work the same way if you prefer them.

### 2. Pin the 27 stops

Open `https://YOUR-USERNAME.github.io/campus-tour/#setup` (or Stops > Staff setup).

- Use the arrows to choose a stop, then **tap the map** where it is. Drag a pin to fine-tune it.
- Or walk the route with a phone and press **Pin at my GPS position** at each stop. This is the most reliable way to match what students' phones will report.
- **Test mode** lets you tap the map to pretend you are standing there, to check that the right photo appears.
- When done, press **Download places.js** and upload that file to the repository, replacing the old one.

Setup mode only changes the copy in your own browser. Nothing changes for students until you upload the new `places.js`.

### 3. Add the photos

Save one photo per stop into `photos/` using the file names in `places.js` (listed in `photos/README.txt`). Resize them to about 1200 px wide and under roughly 300 KB so they load fast on mobile data. A stop without a photo shows "Photo coming soon".

To add a line of text under a stop's name (opening hours, floor, what to do there), fill in its `"note"` in `places.js`.

### 4. Share the link

Send students the link or print it as a QR code on the orientation handout. Ask them to allow location when the browser asks.

## Settings (top of `places.js`)

- `center`, `zoom` - where the map opens before any stops are pinned. Once stops are pinned the map fits itself to them.
- `radius` - how close, in metres, a student must be for a stop to trigger (default 30). Add `"radius": 15` to an individual stop to override.
- `lockPhotos` - set to `true` to hide each photo until the student has actually reached that stop.

## Things worth knowing

- **GPS accuracy.** Phones are usually accurate to 5-15 m outdoors and much worse indoors or between tall buildings. Pin each stop at its entrance, not in the middle of the building. A fix worse than 60 m is ignored and the student sees a "weak GPS" message.
- **Stops in the same building.** When several stops fall inside the same radius (for example departments sharing a building), they arrive together in one card with arrows to flip through them.
- **Manual fallback.** Any stop can be opened from the map or list and ticked with "Mark as visited", so a student with poor GPS is not stuck.
- **Progress** is saved on each student's own phone. Nothing is sent anywhere and there is no login.
- **Mobile data** is needed for the base map and photos.
- **Base map.** The map tiles come from OpenStreetMap's volunteer-run servers. Keep the attribution in the corner of the map. If a building is missing or wrong on the map, anyone can fix it at openstreetmap.org.
- **Public repository.** On a free GitHub account the repository, including the photos, is public.
