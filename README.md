# Sarvani — Dance, Culture & Connection

Bilingual (English / Dutch) portfolio for Sarvani and **Indian Beats The Hague / Den Haag**.
Plain HTML, CSS and JavaScript. No build step. Works by double-clicking `index.html` and on any static host.

## Run it
- Double-click `index.html`, or run `python -m http.server 8000` in this folder and open http://localhost:8000

## Publish on GitHub Pages (free, HTTPS)
1. Upload everything in this folder (not the folder itself) to the repository.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Leave **Custom domain empty** until you own a real domain. Tick **Enforce HTTPS** once it is available.
4. Live address: https://jagadeeshd3.github.io/IndianBeatsDenHague/
   (If the repository is renamed, update the two `https://jagadeeshd3.github.io/...` addresses in `index.html`: the `canonical` and `og:image` lines.)

## Things you can edit
| What | Where |
|---|---|
| YouTube channel, WhatsApp number | `config.js` |
| Hero photos (Sarvani only) | `assets/hero-1.webp`, `assets/hero-2.webp` (and the `<img>` lines in the `hero` section of `index.html`) |
| Ambassador honours | `#honours` section in `index.html` |
| Gallery | `#galleryGrid` in `index.html` |
| WhatsApp / link preview image | `assets/og-image.jpg` (1200×630) |

### Adding the second Ambassador honour
1. Save the photo as `assets/award-ambassador-2.webp` (about 1400 px wide).
2. In `index.html`, find the comment `Occasion II` and copy the `<li>` above it, changing the text.
3. Copy the `<button class="honour-photo ...">` block in `.honours-media`, point it at the new file.

### Changing the YouTube films
Edit the `data-yt="VIDEO_ID"` values and titles in the `#films` section of `index.html`. They play only when the site is online; from a double-clicked file they open YouTube in a new tab.

### Adding a Sarvani-only hero video later
Put a short clip in `assets/` and replace the two `hero-*.webp` slides with a `<video autoplay muted loop playsinline>` inside `.arch`.

## Notes
- The photos with baked-in dates and "YouCam" marks were cut into clean panels (`panel-*.webp`).
- Videos in the gallery are short previews; the YouTube channel is promoted for full quality.
- Get permission before publishing identifiable children in photos and videos.
