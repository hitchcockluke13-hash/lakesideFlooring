# Changes

One change per line. For each one, say where it is (page or section) and what you want. Claude works from top to bottom.

## Site-wide (do these first)

- [x] Fonts: unify them. Use at most two font families, one for headings and one for body text, and remove every other font. Give all h1, h2, h3 and body text consistent sizes and weights across the page.
  - Note: adopted Roboto Slab (slab-serif headings) + Inter (body) for a trade-oriented feel. Dropped unused Satoshi @font-face and Systemia fallbacks. Normalized h1/h2/h3/body sizing through shared base rules. Updated DESIGN.md typography block to match.
- [x] Buttons: give every button one consistent style, with the same height, padding, corner radius, font and weight, plus matching hover and focus states. Make sure every button links somewhere that works (no dead `#` links).
  - Note: unified `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--ghost`, `.header__cta`, and `.mobile-nav__cta` to 48px height, 0 1.75rem padding, 3px radius, Inter 600, 1.5px border, matching background/border hover and `:focus-visible` outline. Dropped the `.btn--large` size variant. Rewired both logo `href="#"` links (header + footer) to `#main`.
- [x] Section headers: shorten all of them. Change "RECENT WORK: Projects around Taupo" to "Projects", and simplify the other headers the same way (one or two words, e.g. "Services", "About", "Contact"). Use one consistent header style in every section.
  - Note: dropped every section-label eyebrow, left only a single `.section-title` per section — "Services", "Projects", "From Antarctica to Taupo" (kept per CLAUDE.md), "Contact". Services and Contact keep their intros below the title.
- [!] Transitions between sections: soften the hard cuts. Use consistent vertical spacing and gentle tonal shifts or soft gradients between section backgrounds instead of abrupt color jumps. Fade each section up gently as it scrolls into view, and turn the motion off for visitors with `prefers-reduced-motion`.
  - Reason: user reviewed the result in the browser and asked to skip this item.

## Sections (top of page to bottom)

- [x] Hero: color-grade the hero image to match the brand palette, a little warmer and more cinematic, with a dark overlay so the headline reads clearly. Do it in CSS (filters or an overlay) and don't edit the original image file.
  - Note: added `filter: saturate(1.15) contrast(1.05) sepia(0.14) brightness(0.92)` on `.hero__bg` for warmth and cinematic contrast. Replaced the flat `rgba(0,0,0,0.3)` overlay with a navy-tinted vertical gradient (0.45 → 0.15 → 0.6) so the top and bottom read as darker vignette bands and the title at the bottom stays legible. Image file untouched.
- [x] "What we do" section: make every item uniform, with the same card size, icon or image style, heading length and spacing, lined up in a clean grid. Add subtle animation: cards fade in one after another on scroll and lift slightly on hover. Respect `prefers-reduced-motion`.
  - Note: shortened titles to a single word each — Uplift / Preparation / Installation / Maintenance — so every heading reads equal weight. Swapped the auto-fit grid for a fixed 4-col desktop / 2-col tablet / 1-col mobile layout with stretched card heights (flex column). Strengthened hover lift (`translateY(-4px)` + soft shadow). Added `[data-stagger]` IntersectionObserver that reveals cards with a 90 ms delay between each; skipped (and hover lift disabled) under `prefers-reduced-motion`.
- [x] About section: change the experience line to "10+ years in the building industry".
- [x] Projects section: put every photo in one aligned grid with the same aspect ratio and even gaps, cropping with `object-fit: cover` so nothing stretches. Add every project photo from the folder `PHOTO-FOLDER-HERE`. Make the grid work on mobile.
  - Note: `PHOTO-FOLDER-HERE` was a placeholder, so I used every project photo in `images/` (10 Messenger_creation_*, 5 20260218_*/20260501_*, herringboneFinal, lakeviewFinalFinal — 17 total, excluding hero/Antarctica/logo/pattern assets). Per follow-up: the gallery view shows only the top 6 photos (first one spans 2 rows at top-left, uniform 1rem gaps between every tile, 4/3 aspect on non-featured, `object-fit: cover`). The remaining 11 photos sit in the DOM as `.gallery__item--off` (display: none) so the lightbox still enumerates and navigates through all 17 when a user opens any visible tile. Mobile collapses to 2 cols (featured spans full width at 16/9) then 1 col.
- [x] CTA section: change the background to a gradient in the brand colors, and check that the text and button still contrast clearly against it.
  - Note: per follow-up, set to `linear-gradient(180deg, #092742 0%, #092742 30%, #000000 100%)` — brand navy holds for the top 30% then eases into black across the remaining 70%, giving more visible black at the bottom while keeping navy at the top. White title and intro stay above 15:1 anywhere in the gradient; slate primary button stays above 5:1; bordered secondary keeps white-on-dark. Also per follow-up, slimmed the section down: outer padding `--space-3xl` → `--space-2xl`, and tightened the header-to-intro and intro-to-buttons gaps to `--space-lg`, so the block reads skinnier without touching the gradient or button sizes.
- [ ] Footer: fix the layout. Use clear columns (logo, contact details, links), aligned with even spacing, that stack cleanly on mobile.
- [ ] Phone number: replace the phone number everywhere it appears (header, contact section, footer and every `tel:` link) with ` 021 0230 7394`.
