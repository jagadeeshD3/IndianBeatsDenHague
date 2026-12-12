# Sarvani — Dance, Culture & Connection

A responsive English/Dutch dance portfolio for Sarvani, based in the Netherlands.

## Preview locally
Open `index.html` in a modern browser, or run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Visual direction
- Saffron-led palette anchored by `#F4C430`, warm ivory, deep wine and charcoal.
- Editorial display typography paired with a clean sans-serif.
- Frosted-glass navigation and contact panel, rounded controls, soft grain, restrained motion and asymmetrical editorial spacing.
- Responsive mobile navigation and compact two-column media gallery.
- Scroll reveal, category filters, full-screen image/video lightbox and English/Dutch language switch.

## Video edit
The hero loop is a newly assembled 30-second, muted 1280×720 reel made from selected footage of community dance, workshops and performances. The teal/blue-outfit clip (`highlight-2`) has been excluded from the website package and the hero reel. Four additional still photographs have been extracted from the supplied community and teaching videos for the gallery. Existing short highlights remain available for the gallery. The hero video autoplays muted and loops; visitors can play videos with sound in the gallery/lightbox.

## Before publishing
1. Add Sarvani's WhatsApp number in `config.js` in international format, digits only (for example `31612345678`). The example is illustrative only.
2. Verify biographical dates and descriptions with Sarvani before publishing.
3. Confirm permission to publish identifiable children and other participants in photos/videos.
4. Host the full folder on a static host (Netlify, Vercel, GitHub Pages, or a web server). Keep `assets` beside `index.html`.

## Contact form
The contact form is a client-side demo. Once the WhatsApp number is configured, it opens a prefilled WhatsApp message. It does not store form data or submit it to a server.
