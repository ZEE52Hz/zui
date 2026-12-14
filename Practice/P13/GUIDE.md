# Project 1 — Personal Profile Card

Goal: look at the final image (`preview.jpg`) and rebuild the same profile card with HTML and CSS.

## Final preview
Open `preview.jpg` and match that layout as closely as you can.

## Colors
| Role | Hex |
|------|-----|
| Page background | `#E8F3EF` to `#D4E8E0` (soft gradient) |
| Card | `#FFFFFF` |
| Main text | `#1F2A2E` |
| Secondary text | `#6B7C83` |
| Accent | `#2A9D8F` |
| Card shadow | `rgba(31, 42, 46, 0.12)` |

## Fonts
- Name / headings: `Inter` or `Poppins` — weight 700
- Body text: `Inter` or `Poppins` — weight 400
- Name size: about `1.5rem`
- Job title size: about `0.95rem`
- Bio size: about `0.9rem` with line-height `1.7`

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap" rel="stylesheet" />
```

## Steps
1. Set up the page with English `lang="en"` and the font above.
2. Place a white card in the center (about `320px` wide).
3. Show the profile photo from `assets/avatar.svg` as a circle.
4. Add the name `Sara Ahmed` and the title `UI Designer`.
5. Add a short 2–3 line bio.
6. Line up the three social icons from `assets` and give them an accent hover.
7. Add a soft shadow, rounded corners (`16px`–`24px`), and clean spacing.
8. Compare your result with `preview.jpg` and fix the gaps.

## Suggested HTML structure
```
body
  └── .card
        ├── img.avatar
        ├── h1 (name)
        ├── p.role (job title)
        ├── p.bio
        └── .socials (icon links)
```

## Tips
- Center the card with Flexbox.
- Use `border-radius: 50%` for the avatar.
- Keep spacing consistent (`12px` / `16px` / `24px`).
