# Lakeside Flooring Website

## Overview
Premium one-page website for Lakeside Flooring, a high-end timber flooring business in Taupo, New Zealand, run by a sole tradesperson. Goal: make the phone ring. The site should look and feel as considered as his work. The owner is not technical, so the site must need little to no maintenance. Static site, no backend.

## Target Clients
40-65 year olds building new houses or doing renovations. Core service: premium timber flooring.

## Brand

### Fonts
- Headings: sharp serif
- Body: clean, simple font

### Colours
- Background: eggshell
- Text: charcoal
- Accent (buttons/links): deep walnut brown

### Tagline
"Timber floors, laid properly."

### Style
Minimalist, photo-led, plain-spoken. Gallery or design-studio feel where the photos do the selling. Generous white space. Motion is subtle and purposeful, never flashy.

### Tone
Confident, rugged, plain-spoken. Sounds like a real tradie, not a corporation.

### Avoid
"AI slop": loud or multi-colour gradients, glossy stock photos, generic icons, buzzwords like "elevate your space" or "unparalleled craftsmanship". A subtle tonal gradient in the brand colours (e.g. walnut to a deeper walnut) is fine where asked for, such as the CTA.

## Page Structure (single scrolling page)

1. **Hero**: full-width timber photo, wordmark, tagline, call + text buttons.
2. **Services**: Floor Preparation, Installation, Uplifting, Maintenance.
3. **Projects**: grid of his own job photos, easy to add more later.
4. **About**: heading "From Antarctica to Taupo" (keep this heading even when other section headers are simplified). Short story about the owner, leading with his time as a contracted flooring layer at the American base in Antarctica. Include a photo from there if available.
5. **Service areas**: Taupo and surrounds (confirm exact areas with owner).
6. **Contact**: phone and text only (no email focus).

## Contact Features

- Tap-to-call button using a dedicated work number.
- Tap-to-text button with a pre-filled message, e.g. "Hi, I'm after a quote for timber flooring in ..."
- On mobile, call/text buttons stay fixed and visible while scrolling.
- Owner will set up a Google Business Profile separately.

## Technical

- Static site, fast, mobile-first.
- Hosting: Netlify or Cloudflare Pages.
- Domain: .co.nz (e.g. lakesideflooring.co.nz, check availability).
- Basic local SEO: page title, meta description, Taupo in headings.
- Any animation respects `prefers-reduced-motion`.

## To Confirm With Owner

- [x] Exact services offered
- [ ] Service area towns
- [ ] Work phone number

---

# Working rules for Claude

## The change list
My change requests live in `CHANGES.md`. When I ask you to work through it, do the whole list on your own without stopping to ask me questions. Everything above (brand, tone, structure) applies to every change.

For each unchecked item, top to bottom:

1. Find the files involved.
2. Make the change. For anything visual (layout, typography, colour, spacing, components), use the impeccable skill and follow `PRODUCT.md` and `DESIGN.md`.
3. Check your work. If `package.json` has a build or lint script, run it and fix anything you broke. Fix any issues the Impeccable design hook reports.
4. Commit only that item: `git commit -m "CHANGES: <short description>"`.
5. Tick the item in `CHANGES.md` (`- [x]`). If you had to make a judgment call, add a one-line note under it.

If an item is ambiguous, take the most reasonable reading that fits the brand above, do it, and write your assumption in the note.
If an item can't be done (it needs an image, copy, a phone number or anything else you don't have), mark it `- [!]` with the reason and move on.
If an item in `CHANGES.md` conflicts with the brand rules above, the item wins, but keep it as close to the brand as you can and note the conflict.

## Don't
- Don't push to GitHub or deploy. I review and push myself.
- Don't delete pages or files unless an item asks for it.
- Don't add npm packages unless an item needs one. If you add one, say so in the note.
- Don't change anything that isn't on the list. No refactors on the side.

## When you finish
End with a short summary: what changed, which items you flagged or skipped, and what I should check in the browser.
