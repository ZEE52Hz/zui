# Recipe card — Build this page

Look at `preview.png`. That is your goal.

You will make the page yourself.

## Step 1 — Files

This folder already has:

- `index.html` (empty starter)
- `style.css` (short notes)
- `img/art-glass.svg` (drink art at the top of the card)
- `img/icon-clock.svg`
- `img/icon-servings.svg`
- `img/icon-level.svg`
- `img/deco-leaf.svg`
- `preview.png` (final look)

You still need to:

1. Fill in `index.html`
2. Fill in `style.css`

In the HTML `<head>`, link your CSS:

```html
<link rel="stylesheet" href="style.css" />
```

Also add **Sora** and **Outfit** from Google Fonts.

## Step 2 — Page content (use this text)

### Overline
Weekend drink

### Title
Mint Lime Cooler

### Meta chips
- Icon `img/icon-clock.svg` — 10 min
- Icon `img/icon-servings.svg` — 2 glasses
- Icon `img/icon-level.svg` — Easy

### Ingredients
- 10 mint leaves
- 1 lime, cut in wedges
- 1 tbsp sugar
- Sparkling water
- Ice

### Steps
1. Muddle mint, lime, and sugar in a glass.
2. Fill with ice.
3. Top with sparkling water and stir once.

### Extra images
- `img/art-glass.svg` at the top of the card
- `img/deco-leaf.svg` near the title

```html
<img src="img/art-glass.svg" alt="" />
```

## Step 3 — Build the HTML

Use simple tags:

- Centered card (`main` or `div`)
- Art on top
- Small overline + title
- Three meta chips (icon + text)
- Ingredients (`ul`)
- Steps (`ol`)

Helpful class names: `card`, `art`, `overline`, `title`, `meta`, `chip`, `section`, `leaf`.

## Step 4 — Style it

Colors you can use:

- Page: `#071614`
- Card: `#12352F`
- Mint: `#7DFFC7`
- Lime: `#B8F25A`
- Soft text: `#B7CBC4`
- Soft panel: `#0E2A25`

Do these things:

1. Center the card on the dark teal page
2. Card max-width ~380px, rounded corners, thin mint border
3. Clear title (Sora)
4. Meta chips in a row (flex)
5. Ingredients and steps with readable spacing
6. Glass SVG full card width at the top

## Done when

- Your page looks close to `preview.png`
- All icons from `img/` are used
- Lists are easy to scan
- It still looks okay when you resize the browser
