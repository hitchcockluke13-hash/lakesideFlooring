---
name: Lakeside Flooring
description: Premium timber flooring in Taupo. Timber floors, laid properly.
colors:
  ink: "#1C1C1A"
  paper: "#F4F1EA"
  muted: "#5E5A52"
  hairline: "#D9D3C7"
  lake-taupo-navy: "#1F3B5E"
typography:
  display:
    fontFamily: "'Satoshi', var(--font-display)"
    fontSize: "clamp(44px, 5vw, 76px)"
    fontWeight: 300
    lineHeight: 1.03
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Fraunces', Georgia, serif"
    fontSize: "clamp(36px, 4.4vw, 64px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Fraunces', Georgia, serif"
    fontSize: "clamp(24px, 2.4vw, 34px)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Work Sans', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Work Sans', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.24em"
rounded:
  none: "0"
spacing:
  xs: "0.5rem"
  sm: "1rem"
  md: "2rem"
  lg: "4rem"
  xl: "6rem"
  gutter: "clamp(20px, 4vw, 56px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.lake-taupo-navy}"
  button-bordered:
    backgroundColor: "transparent"
    textColor: "{colors.lake-taupo-navy}"
    padding: "10px 18px"
  button-bordered-hover:
    backgroundColor: "{colors.lake-taupo-navy}"
    textColor: "{colors.paper}"
---

# Design System: Lakeside Flooring

## Overview

**Creative North Star: "The Lake House Gallery"**

This design system embodies the quiet refinement of a lake house gallery: photo-led, naturally lit, with generous space that lets the work speak. The visual language is minimalist but warm, grounded in the earthy tones of timber and the calm depth of Lake Taupo's waters.

The personality is confident and plain-spoken—a tradie who does quality work and doesn't need to oversell it. Generous white space and careful typography create a gallery-like atmosphere where project photos become the focal point, not competing with decorative elements.

Motion is subtle and purposeful. The site respects prefers-reduced-motion throughout. There are no flashy transitions, loud gradients, or generic stock imagery—only real photos of real work, presented cleanly.

**Key Characteristics:**
- Photo-led: images are the proof, displayed large and uncluttered
- Warm minimalism: eggshell backgrounds, charcoal text, navy accent
- Sharp typography: serif headlines meet clean sans-serif body
- Sharp edges: no border-radius anywhere; square buttons, straight lines
- Plain-spoken: confident language without marketing fluff

## Colors

A restrained palette of natural warmth and lake-inspired depth. The eggshell paper provides a gallery-like backdrop; ink delivers readable text; Lake Taupo Navy anchors the brand.

### Primary
- **Lake Taupo Navy** (#1F3B5E): The brand accent. Used on the wordmark, section labels, underlines, buttons on hover, and the contact CTA gradient. Its depth ties to the lake and professional confidence.

### Neutral
- **Ink** (#1C1C1A): Primary text color and dark button backgrounds. Near-black with warmth.
- **Paper** (#F4F1EA): The page background. A warm eggshell that feels like gallery walls, not clinical white.
- **Muted** (#5E5A52): Secondary text, captions, and supporting copy. A warm grey with enough contrast to read but step back from ink.
- **Hairline** (#D9D3C7): Borders, dividers, and subtle separations. Visible but quiet.

### Named Rules
**The Single Accent Rule.** Lake Taupo Navy is the only accent. It appears on interactive elements, the wordmark, and section markers. Its restraint gives it authority; overuse would cheapen it.

## Typography

**Display Font:** Satoshi (with Fraunces fallback)
**Headline Font:** Fraunces (with Georgia fallback)
**Body Font:** Work Sans (with system-ui fallback)

**Character:** Satoshi brings a confident, modern weight to hero headlines—light but commanding. Fraunces adds sharp serif character to section titles, its optical sizing lending gravitas without stuffiness. Work Sans handles body copy with clean, readable geometry. Together they create hierarchy through contrast: the warmth of a serif paired with the clarity of a geometric sans.

### Hierarchy
- **Display** (Satoshi 300, clamp(44px–76px), line-height 1.03): Hero headlines only. The largest type on the page, used sparingly.
- **Headline** (Fraunces 300, clamp(36px–64px), line-height 1.05): Section titles like "Recent Work" and "Done once, and done properly." Italic emphasis for key words.
- **Title** (Fraunces 400, clamp(24px–34px), line-height 1.15): Service names and sub-headings within sections.
- **Body** (Work Sans 400, 17px, line-height 1.6): Running text, descriptions, and paragraphs.
- **Label** (Work Sans 500, 12px, letter-spacing 0.24em, uppercase): Section markers like "SERVICES" and "TAUPŌ, AOTEAROA". Small but prominent through tracking.

### Named Rules
**The Italic Emphasis Rule.** When a headline contains an emphasized word ("done *properly*", "working *around* the lake"), it's set in Fraunces italic. This is the only italicization; body text stays roman.

## Layout

The site uses a fluid gutter system: `clamp(20px, 4vw, 56px)` provides responsive horizontal padding that scales with viewport width. Content is constrained to max-width 1440px for readability on wide screens.

**Spatial rhythm:** Sections use vertical padding of `clamp(72px, 9vw, 128px)` for major breaks, with internal spacing following the `--space-*` scale (8px, 16px, 32px, 64px, 96px).

**Two-column splits:** Hero and services use an asymmetric split pattern—text on one side (~40–45%), imagery on the other (~55–60%). These flex-wrap to stack on mobile.

**Gallery grids:** Asymmetric masonry-style layouts where a large featured image spans two rows alongside smaller images. The second row uses three equal columns.

**Mobile behavior:** At 768px and below, splits stack vertically (text first, image second). Fixed call/text buttons appear at the bottom of the viewport. The header collapses to tighter padding and hides on scroll-down, reappearing on scroll-up.

## Elevation & Depth

This is a flat-by-default system. Surfaces sit on the page background without shadows. Depth is conveyed through:

- **Tonal layering:** Sections alternate between paper background and ink background (services section)
- **Image treatment:** The hero photo has a subtle overlay gradient for text legibility
- **Lightbox:** When activated, the lightbox uses a 92% black backdrop, the only true elevated surface

### Named Rules
**The Flat-Surface Rule.** No box-shadows on cards, buttons, or containers at rest. The header gains a subtle `box-shadow: 0 1px 0 rgba(0,0,0,.04)` only when scrolled; this is a state response, not a default elevation.

## Shapes

Sharp edges throughout. Buttons, images, sections—all use `border-radius: 0`. This square, honest geometry echoes timber planks and clean joinery.

**Borders:** Hairline (1px) borders in `--hairline` color separate sections and define contact buttons. The wordmark uses a branded border.

**Image clipping:** Gallery images fill their containers with `object-fit: cover` and no rounded corners.

### Named Rules
**The No-Radius Rule.** Zero border-radius everywhere. Softness comes from color warmth and generous spacing, not from rounded corners.

## Components

### Buttons
- **Shape:** Sharp square corners (0 radius)
- **Primary (`.btn--ink`):** Ink background, paper text, 48px min-height, 15px font, 500 weight, 0.02em tracking. Inline-flex with 10px gap for icon.
- **Hover:** Background shifts to Lake Taupo Navy; arrow icon translates 3px right.
- **Bordered (`.nav__contact`):** Transparent background, 1px Lake Taupo Navy border, navy text. On hover, fills with navy, text becomes paper.
- **Link underline:** Ink text with text-decoration underline, 6px offset. On hover, shifts to Lake Taupo Navy.

### Cards / Containers
- **Corner Style:** None (0 radius)
- **Background:** Paper for general content, ink for the services band
- **Shadow Strategy:** None; flat surfaces
- **Internal Padding:** Varies by context; typically `--space-md` to `--space-lg`

### Navigation
- **Style:** Horizontal flex layout with 32px gap between links
- **Typography:** Work Sans 15px, ink color
- **States:** Hover shifts to Lake Taupo Navy. Contact button uses bordered variant.
- **Mobile:** Wraps responsively; header becomes sticky with show/hide behavior

### Gallery Items
- **Style:** Aspect-ratio containers with object-fit cover images
- **Interaction:** Cursor pointer, subtle overlay on hover (8% black), opens lightbox on click
- **Focus:** 2px Lake Taupo Navy outline with 2px offset

### Lightbox
- **Backdrop:** rgba(0, 0, 0, 0.92)
- **Controls:** White text buttons (close, prev, next) at 70% opacity, full on hover
- **Image:** Max 90vw × 85vh, centered, with subtle shadow

### Services List
- **Layout:** Grid with 56px number column, service details in second column
- **Number:** Fraunces italic 300, 18px, translucent paper color
- **Dividers:** 1px translucent paper lines between items

## Do's and Don'ts

### Do:
- **Do** use Lake Taupo Navy sparingly—on the wordmark, labels, underlines, and primary actions. Its restraint is its power.
- **Do** let photos fill their containers edge-to-edge with `object-fit: cover`.
- **Do** use Fraunces italic for one emphasized word per headline, not entire phrases.
- **Do** maintain the fluid gutter `clamp(20px, 4vw, 56px)` so edges align across sections.
- **Do** respect `prefers-reduced-motion`—wrap all transitions in a media query.

### Don't:
- **Don't** add border-radius to any element. The system is sharp and square.
- **Don't** introduce additional accent colors. Lake Taupo Navy is the only accent.
- **Don't** use box-shadows for elevation. This is a flat, tonal system.
- **Don't** use stock photography. Every image should be the owner's real work.
- **Don't** write marketing buzzwords like "elevate your space" or "unparalleled craftsmanship." The tone is plain-spoken.
- **Don't** add multi-color gradients. The only gradient allowed is the dark-to-navy CTA background (ink to Lake Taupo Navy).
