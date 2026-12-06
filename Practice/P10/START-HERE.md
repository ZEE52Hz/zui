# Order Summary — Build this page

Look at `preview.png`. That is your goal.

You will make the page yourself.

## Step 1 — Files

This folder already has:

- `index.html` (empty starter)
- `style.css` (short notes)
- `img/Business solution-rafiki.svg` (hero art at the top of the card)
- `img/icon-music.svg` (small music icon)
- `preview.png` (final look)

You still need to:

1. Fill in `index.html`
2. Fill in `style.css`

In the HTML `<head>`, link your CSS:

```html
<link rel="stylesheet" href="style.css" />
```

Also add the **Red Hat Display** font from Google Fonts.

## Step 2 — Page content (use this text)

### Title
Order Summary

### Text under the title
You can now listen to millions of songs, audiobooks, and podcasts on any device anywhere you like!

### Plan row
- Plan name: Annual Plan
- Price: $59.99/year
- Link: Change
- Icon: `img/icon-music.svg`

### Buttons
- Proceed to Payment
- Cancel Order

### Image
Use this image at the top of the card:

```html
<img src="img/Business solution-rafiki.svg" alt="" />
```

## Step 3 — Build the HTML

Use simple tags:

- One big card wrapper (`div` or `main`)
- Top: illustration image
- Middle: heading + paragraph
- Plan box: icon + plan name + price + Change link
- Primary button + Cancel link

Helpful class names: `card`, `hero`, `plan`, `plan-icon`, `pay`, `cancel`.

## Step 4 — Style it

Colors you can use:

- Page background: `#12141F`
- Card: `#1C2033`
- Light text: `#F4F6FF`
- Soft text: `#9AA3C4`
- Plan box: `#262B42`
- Icon circle: `#343B5C`
- Button: `#5B6CFF`
- Change link: `#AAB4FF`
- Button hover: `#7B88FF`

Do these things:

1. Center the card on the dark page
2. Make the card a slightly lighter dark with rounded corners and a soft shadow
3. Put the illustration on top (full card width, top corners rounded)
4. Center the title and paragraph
5. Style the plan row: icon on the left, Change on the right
6. Full-width purple payment button
7. Muted Cancel text under the button

## Done when

- Your page looks close to `preview.png`
- The plan row is easy to read
- It still looks okay when you resize the browser
