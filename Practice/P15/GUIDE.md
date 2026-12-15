# Project 2 — Cafe Landing Page “Novo Coffee”

Goal: build a full-bleed hero landing page that matches `preview.jpg`.

## Final preview
Open `preview.jpg` and recreate the same warm, minimal feel.

## Colors
| Role | Hex |
|------|-----|
| Brand brown | `#5C4033` |
| Cream button / light text | `#F5E6D3` |
| Pure white | `#FFFFFF` |
| Dark overlay on photo | `rgba(40, 24, 16, 0.45)` |
| Soft hero text | `rgba(245, 230, 211, 0.9)` |

## Fonts
- Brand / main headline: `Playfair Display` or `Poppins` weight 700 — large (`3rem`–`4rem`)
- Supporting text: `Poppins` weight 400 — about `1.05rem`
- Top nav: `Poppins` weight 500 — about `0.95rem`

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@400;500;700&display=swap" rel="stylesheet" />
```

## Steps
1. Build a simple header: logo on the left, three nav links on the right (Home, Menu, Contact).
2. Make the hero full-width and nearly full viewport height.
3. Set the background image from `assets/hero-bg.svg` and add a semi-transparent dark overlay.
4. Center the brand name `Novo Coffee` as a large headline.
5. Add one short supporting sentence under the title.
6. Add a cream CTA button with the text `Order Online`.
7. Tighten spacing on mobile.
8. Compare with `preview.jpg`.

## Suggested HTML structure
```
body
  └── header
  └── main.hero
        ├── h1 (Novo Coffee)
        ├── p (short sentence)
        └── a.btn (Order Online)
```

## Tips
- Keep the hero edge-to-edge — no cards or rounded boxes in the hero.
- Only one CTA in the first viewport.
- Use `background-size: cover` and `background-position: center`.
