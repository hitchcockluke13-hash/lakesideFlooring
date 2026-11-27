# Changes

One change per line. For each one, say where it is (page or section) and what you want. Claude works from top to bottom.

## Site-wide (do these first)

- [x] Fonts: unify them. Use at most two font families, one for headings and one for body text, and remove every other font. Give all h1, h2, h3 and body text consistent sizes and weights across the page.
      Note: kept Fraunces for headings and Work Sans for body. Removed Satoshi (wordmark + hero title) and Outfit (stat number) and set consistent clamp-based sizes for h1, h2, h3, body.
- [x] Buttons: give every button one consistent style, with the same height, padding, corner radius, font and weight, plus matching hover and focus states. Make sure every button links somewhere that works (no dead `#` links).
      Note: all `.btn` now share 48px min-height, 0 26px padding, Work Sans 15px/500/0.02em, 0 radius, matched hover + focus-visible states. Primary = ink fill, Secondary = ink border. Contact band buttons inverted for contrast. Hero "Get in touch" switched from text link to btn-secondary for consistency. Replaced `.btn--ink` with `.btn btn-primary` in HTML. Nav contact button kept as compact bordered variant. No dead `#` links.
- [x] Section headers: shorten all of them. Change "RECENT WORK: Projects around Taupo" to "Projects", and simplify the other headers the same way (one or two words, e.g. "Services", "About", "Contact"). Use one consistent header style in every section.
      Note: Services, Projects, Contact now use single-word headers. About keeps "From Antarctica to Taupo" per CLAUDE.md. All titles share the `.section-title` class (Fraunces 300, fluid clamp). Removed the old services decorative "SERVICES" label + "Done once, and done properly." headline and gave Services a short lead-in paragraph.
- [x] Transitions between sections: soften the hard cuts. Use consistent vertical spacing and gentle tonal shifts or soft gradients between section backgrounds instead of abrupt color jumps. Fade each section up gently as it scrolls into view, and turn the motion off for visitors with `prefers-reduced-motion`.
      Note: unified all eggshell backgrounds to `--paper`, added 64px paper-to-transparent gradient bridges at the top/bottom of the ink services band and top of the contact band. Rebuilt the contact gradient as a diagonal `ink → navy`. Added a `.reveal` class with 24px fade-up and IntersectionObserver wiring. Reveal and gradient motion disabled under `prefers-reduced-motion`.

## Sections (top of page to bottom)

- [x] Hero: color-grade the hero image to match the brand palette, a little warmer and more cinematic, with a dark overlay so the headline reads clearly. Do it in CSS (filters or an overlay) and don't edit the original image file.
      Note: pushed the CSS filter warmer (`sepia(0.14) hue-rotate(-6deg)`), darker (`brightness(0.82)`) and higher contrast; deepened the bottom-fade overlay and vignette so the species/project label reads clearly on the image. Original image file untouched.
- [x] "What we do" section: make every item uniform, with the same card size, icon or image style, heading length and spacing, lined up in a clean grid. Add subtle animation: cards fade in one after another on scroll and lift slightly on hover. Respect `prefers-reduced-motion`.
      Note: converted the list into a 2x2 grid of equal-height cards (min-height 220px, 28px 24px padding, hairline border, subtle paper tint). Each card uses the numeric marker as its identity instead of an icon (sticks to the no-generic-icons rule). Cards fade/stagger in via `.services.is-visible` with 100 ms steps and lift 4 px on hover. Stacks to one column on mobile. All motion disabled under `prefers-reduced-motion`.
- [x] About section: change the experience line to "10+ years in the building industry".
- [x] Projects section: put every photo in one aligned grid with the same aspect ratio and even gaps, cropping with `object-fit: cover` so nothing stretches. Add every project photo from the folder `PHOTO-FOLDER-HERE`. Make the grid work on mobile.
      Note: `PHOTO-FOLDER-HERE` was an unresolved placeholder, so I assumed the `images/` folder's project photos — every `Messenger_creation_*`, `20260218_*`, `20260501_*`, plus `herringboneFinal.jpg` and the one Messenger screenshot. Skipped Antarctica (about), hero, services, logo, map and the duplicate `_135045 copy.jpeg`. All 18 photos now share a 4:3 aspect-ratio tile, `object-fit: cover`, a single `.gallery-grid` (1 col mobile, 2 cols ≥600px, 3 cols ≥900px) with uniform gaps.
- [x] CTA section: change the background to a gradient in the brand colors, and check that the text and button still contrast clearly against it.
      Note: contact band is now a brand gradient — diagonal `ink → navy` with a navy radial highlight. Paper text and paper-filled/bordered buttons against this remain well above AA contrast.
- [x] Footer: fix the layout. Use clear columns (logo, contact details, links), aligned with even spacing, that stack cleanly on mobile.
      Note: three-column grid — logo + wordmark + tagline, Contact (call/text link + location), Navigate (Services/Projects/About/Contact). Aligned at a shared max-width with even gaps. Single column on mobile and a hairline-separated copyright strip underneath. Tap-to-call link still uses the placeholder number; the real one is dropped in by item 11.
- [x] Phone number: replace the phone number everywhere it appears (header, contact section, footer and every `tel:` link) with ` 021 0230 7394`.
      Note: displayed as `021 0230 7394` and encoded as `tel:+642102307394` / `sms:+642102307394` (standard NZ mobile international). Added a visible phone chip in the header nav, a large tappable number in the contact section, and `021 0230 7394` in the footer Contact column. All 5 `tel:`/`sms:` placeholder URLs updated.
