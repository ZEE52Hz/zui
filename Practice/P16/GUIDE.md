# Project 3 — Store Product Card

Goal: build a headphones product card that matches `preview.jpg`.

## Final preview
Open `preview.jpg` and match the layout, spacing, and text hierarchy.

## Colors
| Role | Hex |
|------|-----|
| Page background | `#ECEAE6` |
| Card | `#FFFFFF` |
| Image area | `#F3EEE6` |
| Main text | `#2B2B2B` |
| Secondary text | `#7A7A7A` |
| Price (forest green) | `#1B7A4E` |
| Button | `#2B2B2B` |
| Button text | `#FFFFFF` |

## Fonts
- Product name: `Poppins` weight 700 — about `1.25rem`
- Price: `Poppins` weight 700 — about `1.1rem`
- Description: `Poppins` weight 400 — about `0.9rem`
- Button: `Poppins` weight 600 — about `0.95rem`

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
```

## Steps
1. Make the page light gray and center the card (about `300px`–`340px` wide).
2. Place the product image from `assets/headphones.svg` at the top of the card.
3. Add the product name: `Nova Wireless Headphones`.
4. Add the price in green: `$149.00`.
5. Add a short two-line description.
6. Add a full-width `Add to Cart` button at the bottom.
7. Keep inner padding tidy and use a very soft shadow.
8. Compare with `preview.jpg` and refine the details.

## Suggested HTML structure
```
body
  └── .product-card
        ├── .media > img
        ├── h2 (name)
        ├── p.price
        ├── p.desc
        └── button
```

## Tips
- Keep the card as a simple interaction container — no extra decorations.
- The button should be the clearest interactive element.
- On hover, slightly lighten the button or lift it a little.
