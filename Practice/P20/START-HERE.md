# Gate Pass — Forms homework

Styling is ready in `style.css`. Your job is to build the form HTML in `index.html`.

## Files

- `index.html` (build the form inside `<form class="form">`)
- `style.css` (ready — read it to see which classes to use)

## Do these

1. Wrap the form fields in `<form class="form">`
2. Add each field inside `<div class="field">`:
   - label + text input (Guest name)
   - label + email input (Email) **and** label + select (Seats) inside `<div class="row">`
   - label + textarea (Note, 3 rows)
3. Add a checkbox inside `<label class="check">` — `Email this pass instead`
4. Add `<button class="btn" type="submit">Hold my spot</button>`
5. Connect every `label` to its field with `for="..."` and a matching `id`
6. Use the placeholders:
   - Guest name: `مینا خان`
   - Email: `mina@example.com`
   - Note: `درخواست آهنگ، نیازهای دسترسی…`

## Check yourself

Open `index.html`:

- Click each label — the matching field should focus
- Click into each field — an amber focus ring should appear
- The Email + Seats row sits side by side on wider screens
- The checkbox stays small (not full width)
- The button should submit the form
