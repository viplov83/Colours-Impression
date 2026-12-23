# Image assets

Drop the real image files into this folder using these exact filenames. The site
picks them up automatically — no code changes needed.

| Filename | Used by | Notes |
|---|---|---|
| `logo.png` | Header + footer logo | Transparent PNG. Replaces the built-in SVG fallback as soon as it exists. ~2x resolution recommended (e.g. 400x100px). |
| `banner-1.jpg` | Hero slide 1 — Self Ink Stamps | Landscape, ideally 1600x900 or wider. |
| `banner-2.jpg` | Hero slide 2 — Authorised Trodat Range | Landscape, ideally 1600x900 or wider. |
| `banner-3.jpg` | Hero slide 3 — Embossing Seals | Landscape, ideally 1600x900 or wider. |
| `banner-4.jpg` | Hero slide 4 — Printy 4912 | Landscape, ideally 1600x900 or wider. |

## How the fallbacks work

- **Logo:** `main.js` probes for `assets/img/logo.png`. If it loads, `.has-logo` is
  added to every `.brand` and the CSS swaps the SVG mark + text for the image.
  If it is missing, the SVG mark stays visible — nothing breaks.
- **Banner:** each `.hero-slide` contains an `<img>` layered over a branded
  gradient panel. If an image fails to load, `main.js` removes the `<img>` and the
  gradient panel with its product label shows through.

## Replacing the banner slides

To add, remove or reorder slides, edit the `.hero-slides` block in `index.html`.
Each slide is:

```html
<div class="hero-slide">
  <img src="assets/img/banner-1.jpg" alt="" width="1600" height="900" loading="lazy">
  <div class="hero-slide-fallback">
    <svg ...></svg>
    <span>Slide label</span>
  </div>
</div>
```

Add one `.hero-dot` button per slide inside `.hero-controls` — the carousel
wires itself up from the DOM, so no JavaScript changes are required.
