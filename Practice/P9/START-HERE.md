# Results Summary — Build this page

Build **mobile first**.

1. First match `preview-mobile.png`
2. Then add desktop styles to match `preview-desktop.png`

## Step 1 — Files

This folder already has:

- `index.html` (empty starter)
- `style.css` (short notes)
- `img/` (4 category icons)
- `preview-mobile.png` (phone goal)
- `preview-desktop.png` (desktop goal)

You still need to:

1. Fill in `index.html`
2. Fill in `style.css`

In the HTML `<head>`, link your CSS:

```html
<link rel="stylesheet" href="style.css" />
```

Also add the **Hanken Grotesk** font from Google Fonts.

## Step 2 — Page content (use this text)

### Result panel

- Title: Your Result
- Score: **76**
- Under the score: of 100
- Big word: Great
- Text: You scored higher than 65% of the people who have taken these tests.

### Summary panel

| Category | Score | Icon file |
| --- | --- | --- |
| Reaction | 80 / 100 | `img/icon-reaction.svg` |
| Memory | 92 / 100 | `img/icon-memory.svg` |
| Verbal | 61 / 100 | `img/icon-verbal.svg` |
| Visual | 73 / 100 | `img/icon-visual.svg` |

### Button

Continue

## Step 3 — Build the HTML

Use simple tags:

- One big card wrapper (`div` or `main`)
- Result panel: title, score circle, “Great”, and the short paragraph
- Summary panel: “Summary”, a list of 4 category rows, and the Continue button
- `ul` / `li` for the category rows
- Each row: icon image + category name + score

Helpful class names: `card`, `result`, `score`, `summary`, `row`, `reaction`, `memory`, `verbal`, `visual`.

Example icon:

```html
<img src="img/icon-reaction.svg" alt="" />
```

## Step 4 — Style it (mobile first)

Colors you can use:

- Page background: `#ECF2FF`
- Card / white: `#FFFFFF`
- Dark text: `#303B59`
- Soft text: `#7B8190` or light lavender `#CAC9FF`
- Result gradient: `#7857FF` → `#2E2BE9`
- Score circle gradient: `#4E21CA` → transparent / darker blue
- Reaction: `#FF5555`
- Memory: `#FFB21E`
- Verbal: `#00BD91`
- Visual: `#1125D4`
- Button: `#303B59`
rgba(255, 85, 85, 0.08)
rgba(255, 178, 30, 0.08)
rgba(0, 189, 145, 0.08)
rgba(17, 37, 212, 0.08)

### Phone first (no media query yet)

1. Stack the card in **one column**
2. Result panel on top, summary below
3. Purple gradient result panel with score circle
4. 4 colored summary rows + pill button
5. Match `preview-mobile.png`

### Then desktop (`min-width: 700px`)

1. Put result and summary **side by side**
2. Add rounded card corners + soft shadow
3. Center the card on the page
4. Match `preview-desktop.png`

## Done when

- Phone view matches `preview-mobile.png`
- Desktop view matches `preview-desktop.png`
- You used mobile-first CSS (`min-width`, not `max-width`)
