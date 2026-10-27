# Lakeside Flooring — redesign the Service Areas section (line map of Lake Taupō)

Redesign the Service Areas section, which sits between About and the Get in Touch CTA. Fix the two small issues around it as well. Keep the rest of the site working as it is. First, look through the project to find:
- the Service Areas section,
- the About section above it,
- the CTA section below it,
- the global tokens, and how fonts are loaded.

Adapt the reference code to the project's framework and conventions rather than pasting it in raw.

I've attached **`lake-taupo-map.svg`**, a minimal line map of Lake Taupō with the five towns marked. Copy it into the project's assets/components folder. **Inline its markup into the component** rather than using `<img src>`, so its text picks up the site's fonts and its colours come from the CSS below. Don't redraw or edit the lake outline.

## What to change

1. **Layout:** a two-column section on the warm off-white background.
   - Left (~45%): the section header and copy.
   - Right (~55%): the map, max about 520px wide, vertically centred.
   - On phones they stack: text first, then the map at full width.
2. **Section header:** a small tracked label and a serif statement line. Remove the old "Service Areas" title and its navy underline that bleeds off the left edge. If the site already has a shared section-header component from the other sections, use it.
3. **Town list:** a horizontal list in Work Sans, separated by small brand-navy dots. It wraps on narrow screens. Put "Taupō" first, in 500 weight, as the base.
4. **"Just ask" line:** a short line under the list, with a text link to the contact section, so jobs just outside the list aren't turned away.
5. **Spacing:**
   - Remove the large empty space above the old title.
   - Use the same vertical padding as other sections, about `clamp(72px, 9vw, 128px)`.
   - Use the same horizontal gutter as the hero, `clamp(20px, 4vw, 56px)`, so left edges line up down the page.
6. **Macrons everywhere:** Taupō, Wairākei, Tūrangi. Kinloch and Acacia Bay have none.
7. **Fix: the white box in the About section.** Something in About (top right, next to the photos) has a pure white `#FFFFFF` background against the off-white page. Change it to the page background, or remove it if it's an empty wrapper.
8. **Fix: the CTA background.** Replace the black-to-navy gradient on the Get in Touch section with flat brand navy `var(--brand)` (#1F3B5E). Remove the underline under "Get in Touch". Text stays off-white.

## Copy (use exactly)

- Label: `SERVICE AREAS`
- Statement: `Based in Taupō, working <em>around</em> the lake.` (the word "around" in Fraunces italic)
- List: `Taupō` · `Acacia Bay` · `Kinloch` · `Wairākei` · `Tūrangi`
- Line under the list: `Somewhere else nearby? ` + link `Just ask →` (to the contact section)

## Reference markup + CSS

```html
<section class="areas" id="areas" aria-labelledby="areas-title">
  <div class="areas__inner">
    <div class="areas__text">
      <p class="label">SERVICE AREAS</p>
      <h2 class="areas__title" id="areas-title">Based in Taupō, working <em>around</em> the lake.</h2>
      <ul class="areas__list">
        <li class="is-base">Taupō</li>
        <li>Acacia Bay</li>
        <li>Kinloch</li>
        <li>Wairākei</li>
        <li>Tūrangi</li>
      </ul>
      <p class="areas__ask">Somewhere else nearby? <a href="#contact">Just ask →</a></p>
    </div>

    <figure class="areas__map">
      <!-- paste the full contents of lake-taupo-map.svg here (inline) -->
    </figure>
  </div>
</section>
```

```css
/* tokens: reuse the existing ones; listed here for reference */
:root {
  --brand: #1F3B5E;
  --paper: #F4F1EA;
  --ink: #1C1C1A;
  --muted: #5E5A52;
  --font-display: 'Fraunces', Georgia, serif;
  --font-body: 'Work Sans', system-ui, sans-serif;
  --gutter: clamp(20px, 4vw, 56px);
}

.areas {
  background: var(--paper);
  color: var(--ink);
  font-family: var(--font-body);
  padding: clamp(72px, 9vw, 128px) var(--gutter);
}
.areas__inner {
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(40px, 6vw, 96px);
}
.areas__text {
  flex: 1 1 380px; min-width: 0;
  display: flex; flex-direction: column; gap: 22px;
  max-width: 560px;
}
.label { margin: 0; font-size: 12px; font-weight: 500; letter-spacing: .24em; color: var(--brand); }
.areas__title {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 300;
  font-size: clamp(34px, 4vw, 56px);
  line-height: 1.06;
  letter-spacing: -.02em;
  text-wrap: balance;
}
.areas__title em { font-style: italic; }

.areas__list {
  list-style: none; margin: 8px 0 0; padding: 0;
  display: flex; flex-wrap: wrap; gap: 10px 0;
  font-size: 17px;
}
.areas__list li { display: inline-flex; align-items: center; }
.areas__list li:not(:last-child)::after {
  content: "";
  width: 4px; height: 4px; border-radius: 50%;
  background: var(--brand);
  margin: 0 14px;
}
.areas__list .is-base { font-weight: 500; }

.areas__ask { margin: 0; font-size: 15px; color: var(--muted); }
.areas__ask a { color: var(--brand); text-underline-offset: 5px; }

.areas__map {
  flex: 1.2 1 360px; min-width: 0;
  margin: 0;
  display: flex; justify-content: center;
}

/* map styling (classes are already in the SVG) */
.lakemap { width: 100%; max-width: 520px; height: auto; display: block; overflow: visible; }
.lakemap__lake { fill: rgba(31,59,94,.07); stroke: var(--brand); stroke-width: 1.5; stroke-linejoin: round; }
.lakemap__water { font-family: var(--font-display); font-style: italic; font-size: 20px; fill: rgba(31,59,94,.6); }
.lakemap__dot { fill: var(--brand); }
.lakemap__ring { fill: none; stroke: var(--brand); stroke-width: 1; }
.lakemap__label { font-family: var(--font-body); font-size: 15px; fill: var(--ink); letter-spacing: .02em; }
.lakemap__label--base { font-weight: 500; }
.lakemap__rule { fill: none; stroke: var(--muted); stroke-width: 1; }
.lakemap__small { font-family: var(--font-body); font-size: 11px; fill: var(--muted); letter-spacing: .12em; }

/* the SVG scales down on phones, so enlarge its text (in SVG units) to stay ~13px on screen */
@media (max-width: 640px) {
  .lakemap__label { font-size: 21px; }
  .lakemap__water { font-size: 26px; }
  .lakemap__small { font-size: 17px; }
}

/* optional: dots fade in one by one when the section scrolls into view */
@media (prefers-reduced-motion: no-preference) {
  .areas.is-visible .lakemap__dot,
  .areas.is-visible .lakemap__ring,
  .areas.is-visible .lakemap__label { animation: lakemap-in .6s ease both; }
  @keyframes lakemap-in { from { opacity: 0; } to { opacity: 1; } }
}
```

For the optional fade-in, toggle `is-visible` on the section with an IntersectionObserver, firing once. Skip it if the site has no other scroll animations; the map works fine static.

## Requirements

- Keep the section's existing `id`/anchor if the nav or footer links to it.
- The inline SVG already contains a `<title>` with `role="img"` and `aria-labelledby` for screen readers. If the component framework needs unique ids, keep that id unique.
- In React/JSX, convert `class` to `className` and `text-anchor` to `textAnchor`, and remove the `xmlns` attribute if the linter complains.
- No new dependencies. Don't change sections other than About (white box fix) and the CTA (flat navy, no underline).

## Before you finish

Run the dev server and check the homepage at 375px, 768px and 1440px wide:
- The map's labels render in Work Sans and "Lake Taupō" in Fraunces italic. If they fall back to a default font, the SVG isn't inlined.
- Map labels are readable at 375px and don't collide.
- The left edge of this section lines up with the sections above and below.
- The About section has no white box, and the CTA is flat #1F3B5E with no underline under its title.
- Text contrast passes 4.5:1. The muted grey and navy given above already do on the off-white.

Tell me what files you changed and anything you couldn't match.
