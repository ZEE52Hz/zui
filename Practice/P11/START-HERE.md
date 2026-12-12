# Concert poster — Build this page

Look at `preview.png`. That is your goal.

You will make the page yourself.

## Step 1 — Files

This folder already has:

- `index.html` (empty starter)
- `style.css` (short notes)
- `img/art-stage.svg` (stage art at the bottom of the poster)
- `img/icon-pin.svg`
- `img/icon-calendar.svg`
- `img/icon-clock.svg`
- `img/icon-ticket.svg`
- `img/deco-star.svg`
- `img/deco-bolt.svg`
- `preview.png` (final look)

You still need to:

1. Fill in `index.html`
2. Fill in `style.css`

In the HTML `<head>`, link your CSS:

```html
<link rel="stylesheet" href="style.css" />
```

Also add **Bebas Neue** and **Outfit** from Google Fonts.

## Step 2 — Page content (use this text)

### Overline
Live in Karachi

### Title
Nova Wave

### Line under the title
One night. Full volume.

### Info rows
- Icon `img/icon-pin.svg` — The Hollow, Boat Basin
- Icon `img/icon-calendar.svg` — Sat 12 Dec
- Icon `img/icon-clock.svg` — Doors 8:00 PM

### Button
Get tickets — use `img/icon-ticket.svg` inside the button

### Extra images
- `img/deco-star.svg` and `img/deco-bolt.svg` near the title
- `img/art-stage.svg` at the bottom of the poster

```html
<img src="img/art-stage.svg" alt="" />
```

## Step 3 — Build the HTML

Use simple tags:

- Centered poster (`main` or `div`)
- Small overline text
- Huge title
- Three info rows (icon + text)
- Ticket link/button
- Stage illustration last

Helpful class names: `poster`, `overline`, `title`, `tagline`, `meta`, `row`, `cta`, `stage`.

## Step 4 — Style it

Colors you can use:

- Page: `#07060B`
- Poster: `#12081C`
- Magenta: `#FF4FD8`
- Cyan: `#5CE1FF`
- Lime: `#C8FF4D`
- Soft text: `#C9C3D6`
- Button: `#C8FF4D` with dark text `#0B0B12`

Do these things:

1. Center the poster on the dark page
2. Poster is tall (like a real flyer), rounded corners, thin magenta border
3. Huge stacked title (Bebas Neue)
4. Info rows: icon on the left, text on the right (flex)
5. Full-width lime ticket button
6. Stage SVG at the bottom, full poster width

## Done when

- Your page looks close to `preview.png`
- All icons from `img/` are used
- It still looks okay when you resize the browser
