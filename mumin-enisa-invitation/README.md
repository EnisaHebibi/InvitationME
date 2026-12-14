# Mumin & Enisa — Wedding E-Invitation

A luxury, six-page interactive wedding invitation. Pure **HTML5 + CSS3 + Vanilla JavaScript** — no frameworks, no build step, no external dependencies (fonts are bundled).

---

## 1. Run it locally

**Easiest:** double-click `index.html`. Everything works from the file system.

**Recommended (closer to real hosting):**
```bash
cd mumin-enisa-invitation
python3 -m http.server 8000
# open http://localhost:8000
```
To test on your phone, open `http://<your-computer-ip>:8000` on the same Wi-Fi.

**Publishing:** upload the whole folder to any static host (Netlify Drop, GitHub Pages, Cloudflare Pages, your own hosting) and share the link on WhatsApp.

---

## 2. Switch the opening mode (one setting)

Open **`js/config.js`** and change the first line:

```js
const OPENING_MODE = "css";    // animated CSS envelope (default)
const OPENING_MODE = "video";  // plays assets/videos/opening.mp4
```

| Mode | What happens when the guest taps the pearl |
|---|---|
| `"css"` | The lace flap swings open in 3D, the paper dissolves into champagne silk, page 2 appears. |
| `"video"` | Your `assets/videos/opening.mp4` plays full-screen; when it ends, page 2 appears automatically. Tapping the video skips it. |

- **CSS mode** starts with the CSS-built M E / lace / pearl envelope.
- **Video mode** starts with **your video's own first frame** — no CSS envelope is shown at all. The guest taps anywhere to play it; tapping again skips it.
- If `opening.mp4` is missing or cannot play, the CSS envelope is shown instead — guests never get stuck.

Optional video-mode settings in `js/config.js`:
- `videoHint: { x: "12%", y: "55%" }` — a pulsing ring placed over the pearl in *your* video (use `null` for no ring).
- `openingPoster: "assets/images/poster.jpg"` — an image (e.g. the video's first frame) shown instantly while the video loads, so there is never a blank screen.

**Video tips**
- Best format: **MP4, H.264, portrait 1080×1920** (9:16). It covers the screen without black borders (`object-fit: cover`); other ratios are cropped to fit.
- Keep it under ~8 MB for fast loading on WhatsApp/mobile. Optimise with:
  ```bash
  ffmpeg -i input.mov -vf "scale=1080:-2" -c:v libx264 -crf 24 -preset slow -movflags +faststart -an opening.mp4
  ```
- The video is silent by default so the music can keep playing. To use the video's own sound, set `openingVideoMuted: false` in `js/config.js`.

---

## 3. Everything you can customise — `js/config.js`

| I want to… | Change this in `js/config.js` |
|---|---|
| Change the opening mode | `OPENING_MODE` |
| Replace the opening video | replace `assets/videos/opening.mp4` (or change `openingVideo`) |
| Replace the background music | replace `assets/audio/wedding-music.mp3` (or change `backgroundMusic`); `musicEnabled: false` removes it |
| Replace silk / envelope backgrounds | replace the files in `assets/images/` (or change `images.silk`, `images.envelope`) |
| Change the names, all invitation text | `text: { … }` (page by page) |
| Change the initials on the envelope | `initials: ["M", "E"]` |
| Change the event date / countdown time | `eventDate`, `countdownTime`, `timezone` |
| Change the Google Maps destination | `mapsUrl` (and `text.mapsAddress` for the label) |
| Change the schedule | `schedule: [ { time, icon, text } … ]` — icons: `car`, `glass`, `rings`, `heart` |

Colours are CSS variables at the top of `css/style.css` (`--ivory`, `--champagne`, `--beige`, `--charcoal`, `--taupe` …).

---

## 4. Replacing illustrations

All artwork is SVG and lives in `assets/images/`:
`wedding-illustration.svg` (venue, page 4), `couple-illustration.svg` (page 3), `decorative-elements/flourish.svg` (page 2), `decorative-elements/rings-flourish.svg` (page 6). Replace a file (same name) to change it; if a file is missing the page still works.
Small icons (calendar, clock, pin, heart…) are inline in `index.html` (`<symbol>` sprite at the top).

---

## 5. Project structure

```
mumin-enisa-invitation/
├── index.html                 all six pages (markup + text hooks)
├── css/
│   ├── style.css              design system, envelope scene, pages
│   ├── animations.css         all motion + reduced-motion rules
│   └── responsive.css         small phones, tablets, desktops, landscape
├── js/
│   ├── config.js              ★ ALL settings and text live here
│   ├── countdown.js           Europe/Skopje-aware live countdown
│   ├── music.js               optional music + toggle
│   ├── scrolling.js           scroll reveals + scroll indicator
│   ├── opening.js             envelope scene, CSS mode, video mode
│   └── script.js              fills text from config, starts everything
└── assets/
    ├── images/                backgrounds + SVG illustrations
    ├── fonts/                 bundled (Cormorant Garamond, Great Vibes, Montserrat — SIL OFL)
    ├── videos/opening.mp4     ← your video (optional)
    └── audio/wedding-music.mp3← your music (optional)
```

---

## 6. Notes

- **Countdown** targets 28 Dec 2026, 13:00 in `Europe/Skopje` (computed with DST-safe timezone maths), updates every second, and shows `00` once the time has passed.
- **Music** starts only after the guest taps the pearl (browsers require a user gesture), keeps playing while scrolling, and can be paused/resumed with the round button (top-right).
- **Accessibility:** semantic HTML, keyboard-focusable pearl/links/buttons, `prefers-reduced-motion` respected (animations are shortened, content is shown immediately).
- **Scrolling** is the browser's native smooth scrolling — never locked. Mouse, touch, trackpad and keyboard (arrows, Space, Page Up/Down, Home/End) all work.
- The two Albanian labels not in your original text are in `config.js` and easy to edit: the countdown labels (`Ditë / Orë / Minuta / Sekonda`).
