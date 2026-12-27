# Newsletter Card — Build this page

Look at `preview.png`. That is your goal.

You will make the page yourself.

## Step 1 — Files

This folder already has:

- `index.html` (empty starter)
- `style.css` (short notes)
- `img/illustration-desktop.png` (right side image)
- `preview.png` (final look)

You still need to:

1. Fill in `index.html`
2. Fill in `style.css`

In the HTML `<head>`, link your CSS:

```html
<link rel="stylesheet" href="style.css" />
```

Also add the Poppins font from Google Fonts.

## Step 2 — Page content (use this text)

### Title
Stay updated!

### Text under the title
Join 60,000+ product managers receiving monthly updates on:

### List
1. Product discovery and building what matters
2. Measuring to ensure updates are a success
3. And much more!

### Form
- Label: Email address
- Input placeholder: email@company.com
- Button: Subscribe to monthly newsletter

### Image
Use this image on the right side:

```html
<img src="img/illustration-desktop.png" alt="" />
```

## Step 3 — Build the HTML

Use simple tags:

- One big card wrapper (`div` or `main`)
- Left side: heading, paragraph, list, form
- Right side: the image from the `img` folder
- `ul` / `li` for the checklist
- `form`, `label`, `input`, `button` for the signup

Helpful class names: `card`, `content`, `list`, `art`.

## Step 4 — Style it

Colors you can use:

- Page background: `#36384D`
- Card background: `#ffffff`
- Dark text / button: `#242742`
- Soft text: `#9294A0`
- Orange accent: `#FF6155`
- Input border: `#C4C4CD`

Do these things:

1. Center the card on the dark page
2. Make the card white with big rounded corners
3. Put content on the left and image on the right (flex or grid)
4. Style the list with orange circle checks
5. Style the email input and dark button
6. On phone, stack the layout (image on top is fine)

## Done when

- Your page looks close to `preview.png`
- The form layout is clear
- It still looks okay when you resize the browser
