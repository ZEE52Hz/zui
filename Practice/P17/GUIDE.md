# Project 4 — Recipe Card (English)

Goal: recreate the English recipe card from `preview.jpg` using only HTML and CSS.

Everything you write on the page should be in English.

## Final preview
Open `preview.jpg` and match the layout as closely as you can.

## Colors
| Role | Hex |
|------|-----|
| Page background | `#EEF4EF` to `#F7F3EB` (soft sage-to-cream feel) |
| Card | `#FFFFFF` |
| Main text | `#1E2A24` |
| Secondary text | `#6B776F` |
| Accent / label | `#3F7A5A` |
| Button | `#1E2A24` |
| Button text | `#FFFFFF` |
| Card shadow | `rgba(30, 42, 36, 0.12)` |

## Fonts
- Recipe title: `Fraunces` or `Playfair Display` — weight 700, about `1.6rem`
- Body / meta: `Manrope` or `Poppins` — weight 400–500, about `0.92rem`
- Button: same body font — weight 600

```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet" />
```

## Copy to use (English)
- Label: `Breakfast · 15 min`
- Title: `Avocado Toast Bowl`
- Description: `Creamy avocado on toasted sourdough with soft eggs and chili flakes.`
- Meta items: `15 min` · `2 servings` · `Easy`
- Button: `Save Recipe`

## Steps
1. Set `lang="en"` on the HTML page.
2. Center a white card on the soft background (about `340px` wide).
3. Put the food image from `assets/toast.svg` at the top of the card.
4. Add the green label, then the title and description.
5. Create a row of three meta items using the icons in `assets/`.
6. Add a full-width dark `Save Recipe` button.
7. Use clean spacing and a soft shadow.
8. Compare with `preview.jpg`.

## Suggested HTML structure
```
body
  └── .recipe-card
        ├── img.photo
        ├── p.label
        ├── h1
        ├── p.desc
        ├── .meta (3 items)
        └── button
```

## Tips
- Keep all visible text in English.
- The photo can be edge-to-edge at the top of the card.
- Meta icons should sit in one horizontal row with equal spacing.
