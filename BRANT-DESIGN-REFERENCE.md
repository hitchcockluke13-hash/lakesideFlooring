# BRANT Website Design Reference

A comprehensive breakdown of [brant-paints.webflow.io](https://brant-paints.webflow.io/) for building a similar website for Lakeside Flooring.

---

## Overview

**Industry:** Industrial coatings for furniture and woodwork professionals
**Vibe:** Premium, craftsmanship-focused, warm and earthy, professional yet approachable
**Target Audience:** Trade professionals, furniture makers, woodworkers

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#EDE0D4` | Warm beige background |
| `--text-primary` | `#2E1D16` | Dark brown text |
| `--text-light` | `#F1F1F1` | Light text on dark backgrounds |
| `--border-light` | `rgba(237, 224, 212, 0.2)` | Subtle borders |
| `--border-dark` | `rgba(46, 29, 22, 0.25)` | Borders on light backgrounds |

### Color Notes
- Warm, earthy tones throughout (beige, brown, cream)
- High contrast between text and background
- Monochromatic feel with texture from imagery
- No bright accent colors - sophistication through restraint

---

## Typography

### Font Stack
- **Display/Headings:** Clean sans-serif (likely custom or premium)
- **Body:** System sans-serif or matched display font
- **Feature Settings:** `font-feature-settings: "liga" off` (ligatures disabled)

### Hierarchy

| Element | Size | Weight | Notes |
|---------|------|--------|-------|
| Hero Headline | ~4rem-6rem | Bold | Large, impactful |
| Section Titles | ~2.5rem-3rem | Bold | Clear hierarchy |
| Subheadings | ~1.25rem | Medium | Supporting text |
| Body Text | ~1rem | Regular | Readable |
| Labels/Meta | ~0.875rem | Medium | Uppercase, letter-spaced |

### Text Treatment
- Titles truncated with ellipsis (`max-width: 90%`)
- Generous line-height for readability
- Uppercase for labels and navigation

---

## Layout & Spacing

### Grid System
- **Max Width:** ~1400px container
- **Gutter:** ~40-60px on desktop, ~20px on mobile
- **Section Padding:** ~100-120px vertical on desktop

### Spacing Scale
```
--space-xs: 8px
--space-sm: 16px
--space-md: 32px
--space-lg: 64px
--space-xl: 100px
--space-2xl: 140px
```

### Responsive Breakpoints
| Breakpoint | Width | Columns |
|------------|-------|---------|
| Desktop | 992px+ | Multi-column layouts |
| Tablet | 768px-991px | Reduced columns |
| Mobile Landscape | 480px-767px | Single column |
| Mobile Portrait | <479px | Single column, reduced spacing |

---

## Header / Navigation

### Structure
```
[Logo]                    [Nav Links]              [CTA / Language]
BRANT          Products | Solutions | Media | About | Contact    [En] [Login]
```

### Behavior
- **Fixed/Sticky:** Yes, stays at top on scroll
- **Background Transition:** Transparent → Solid on scroll
- **Transition Speed:** 0.4s ease
- **Text Color Shift:** Light (#F1F1F1) on hero → Dark (#2E1D16) on scroll

### Mobile Navigation
- Hamburger menu icon
- Full-screen overlay menu
- Stacked navigation links
- Same sections as desktop

---

## Hero Section

### Layout
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                   [3D Background Image]                 │
│                                                         │
│                                                         │
│         INDUSTRIAL COATINGS FOR                         │
│         FURNITURE AND WOODWORK                          │
│         PROFESSIONALS                                   │
│                                                         │
│              [ Explore Products → ]                     │
│                                                         │
│                                                         │
│                  ↓ Scroll to Discover                   │
└─────────────────────────────────────────────────────────┘
```

### Elements
1. **Full-viewport height** (100vh or 100svh)
2. **Background:** Large 3D rendered image with warm beige tones
3. **Headline:** Bold, large, centered or left-aligned
4. **CTA Button:** "Explore Products" with arrow icon (→)
5. **Scroll Indicator:** "Scroll to Discover" with animated arrow at bottom

### Hero Image Style
- 3D rendered product/abstract imagery
- Warm, cohesive color palette matching brand
- Soft shadows and depth
- Professional, premium feel

---

## Sections Breakdown

### 1. Products Section

**Layout:** Horizontal carousel/slider
**Cards per view:** 2 (desktop), 1 (mobile)

**Product Card Structure:**
```
┌─────────────────────────┐
│                         │
│    [Product Image]      │
│       3D render         │
│                         │
├─────────────────────────┤
│  Product Name           │
│  Product Code           │
│  Brief description      │
│                         │
│         [View →]        │
└─────────────────────────┘
```

**Slider Config:**
- Loop enabled
- 700ms transition duration
- No pagination dots
- Arrow navigation

---

### 2. Solutions Section

**Layout:** 3-card carousel
**Purpose:** Show application categories

**Card Content Examples:**
- MDF Coatings (bedroom/bathroom/kitchen furniture, doors)
- Solid Wood/Veneer (kitchen doors, frames, tables, chairs)
- PU Foam/Plastic (moldings, automotive interiors)

**Card Style:**
- Large background image
- Overlay gradient (dark at bottom)
- Title and brief description
- Hover effect with scale/shadow

---

### 3. Services Section

**Layout:** Grid or stacked list
**Services Listed:**

| Service | Description |
|---------|-------------|
| Full Range | Polyurethane, acrylic, polyester, nitrocellulose, water-based products |
| Tinting System | Automatic pigment-based customization |
| Technical Support | Testing, implementation, line adjustment |
| Education | Training programs at facilities |
| Marketing | Videos, catalogs, certificates, social media |

**Visual Treatment:**
- Icon or number for each service
- Short headline + description
- Clean, scannable layout

---

### 4. About Section

**Layout:** Split - Image + Text
**Content:**
- Company story/heritage quote
- Key differentiator (e.g., "30 years of expertise")
- Supporting imagery (wooden furniture, nature tones)

**Quote Style:**
```
"Backed by ColorFactory GmbH's 30 years of expertise,
BRANT delivers carefully tested coatings..."
```

---

### 5. Media/Gallery Section

**Layout:** Video thumbnail grid/carousel
**Features:**
- 12 video thumbnails
- Custom play button overlay
- YouTube embed modal on click
- Categories: Product demos, tutorials, training events

**Video Modal:**
- Full-screen overlay
- Close button (X) top right
- Auto-stop when closed (iframe src reset)
- Dark backdrop

---

## Footer

### Structure
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│  [Logo]                                                 │
│                                                         │
│  Privacy Policy  |  Terms of Use  |  Legal Notice       │
│                                                         │
│  [YouTube Icon]                                         │
│                                                         │
│  © 2025 BRANT                                          │
└─────────────────────────────────────────────────────────┘
```

### Elements
- Logo (smaller version)
- Legal links (Privacy, Terms, Legal Notice)
- Social media icon(s)
- Copyright notice

---

## Interactive Elements

### Buttons

**Primary Button:**
```css
.btn-primary {
    background: var(--text-primary);  /* Dark brown */
    color: var(--text-light);         /* Light/white */
    padding: 16px 32px;
    border-radius: 0;                 /* Sharp corners */
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background 0.3s ease;
}

.btn-primary:hover {
    background: var(--text-primary-hover);  /* Slightly lighter */
}

/* Arrow icon */
.btn-primary svg {
    transition: transform 0.3s ease;
}

.btn-primary:hover svg {
    transform: translateX(4px);
}
```

**Button with Arrow:**
```html
<a class="btn-primary" href="#">
    Explore Products
    <svg><!-- Arrow icon --></svg>
</a>
```

---

### Animations

#### Header Scroll Animation
```css
.header {
    transition: background 0.4s ease, color 0.4s ease;
    transform: translate3d(0, 0, 0);
}

.header.scrolled {
    background: var(--bg-primary);
    color: var(--text-primary);
}
```

#### Text Split Animation (GSAP + SplitType)
- Words animate in sequentially
- Fade up + slight translate
- Staggered timing

#### Product Card Offset
- 2nd card has `margin-top: 35%` initially
- Reduces on scroll (parallax effect)

#### Smooth Scroll (Lenis)
```javascript
// Lenis smooth scroll config
{
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
}
```

---

## Slider Implementation (Splide.js)

```javascript
new Splide('.product-slider', {
    type: 'loop',
    perPage: 2,
    gap: '2rem',
    speed: 700,
    pagination: false,
    breakpoints: {
        991: { perPage: 2 },
        767: { perPage: 1 },
        479: { perPage: 1 }
    }
}).mount();
```

---

## Image Treatment

### Product Images
- 3D rendered on neutral/matching background
- Soft shadows
- Consistent lighting direction
- High quality, optimized for web

### Background Images
- Full-bleed where used
- Subtle gradient overlays for text readability
- Lazy loaded

### Gallery/Thumbnails
- Consistent aspect ratio (16:9 for video)
- Hover state with slight zoom or overlay

---

## Technical Requirements

### Libraries/Dependencies
| Library | Purpose |
|---------|---------|
| Splide.js | Carousels/sliders |
| GSAP | Advanced animations |
| SplitType | Text splitting for animations |
| Lenis | Smooth scrolling |

### Performance
- Lazy load images and videos
- Intersection Observer for scroll-triggered animations
- Optimized 3D renders (WebP format)
- Minimal JavaScript, CSS-first animations where possible

### SEO/Meta
- Semantic HTML5 structure
- Open Graph tags for social sharing
- Schema markup for local business

---

## Adaptation for Lakeside Flooring

### Color Palette Adaptation
| BRANT | Lakeside Equivalent |
|-------|---------------------|
| Warm beige `#EDE0D4` | Eggshell `#F7F6F3` or `#F4F1EA` |
| Dark brown `#2E1D16` | Charcoal `#1C1C1A` |
| Accent | Deep walnut/navy `#1F3B5E` |

### Section Mapping
| BRANT Section | Lakeside Section |
|---------------|------------------|
| Products | Services (Uplift, Prep, Install, Maintenance) |
| Solutions | Project Types (New builds, Renovations, Holiday homes) |
| Media | Gallery (Job photos) |
| About | About (Antarctica story) |
| Services | Why Choose Us / Process |

### Simplifications for Static Site
- Replace Splide slider with CSS scroll-snap or simple grid
- Replace GSAP animations with CSS animations
- Remove video modal (use direct YouTube links or embedded)
- Static navigation (no CMS)

---

## File Structure

```
lakeside-flooring/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js          (optional - for smooth scroll, mobile menu)
├── images/
│   ├── hero/
│   ├── gallery/
│   ├── about/
│   └── icons/
├── fonts/
│   └── Satoshi-*.woff2
└── BRANT-DESIGN-REFERENCE.md
```

---

## Build Checklist

- [ ] Set up color variables in CSS
- [ ] Implement typography scale
- [ ] Build responsive header with scroll behavior
- [ ] Create full-height hero section
- [ ] Build services section with numbered list
- [ ] Create image gallery grid
- [ ] Build about section with split layout
- [ ] Add contact section
- [ ] Implement footer
- [ ] Add smooth scroll (CSS or Lenis)
- [ ] Mobile responsive testing
- [ ] Performance optimization (image compression, lazy load)
- [ ] Accessibility review (focus states, alt text, skip link)

---

# Current Lakeside Flooring Implementation

This section contains all content, structure, and assets from the existing `index.html` to be incorporated into the new BRANT-inspired build.

---

## Site Metadata

```html
<title>Lakeside Flooring | Timber Floors in Taupo</title>
<meta name="description" content="Premium timber flooring in Taupo and surrounds. New builds, renovations, and holiday homes. Timber floors, laid properly.">
<meta name="theme-color" content="#F7F6F3">
<html lang="en-NZ">
```

---

## Brand Content

### Company Name
**Lakeside Flooring**

### Tagline
"Timber floors, laid properly."

### Location
Taupō, Aotearoa (New Zealand)

### Service Areas
Taupo · Kinloch · Acacia Bay · Wairakei · Turangi

### Contact
- Phone: `+64XXXXXXXXX` (placeholder - needs real number)
- Text message pre-fill: "Hi, I'm after a quote for timber flooring in "

---

## Current Section Content

### Header Navigation
```
[Lakeside FLOORING]     Services | Work | About | [Contact]
```

### Hero Section

| Element | Content |
|---------|---------|
| Meta/Location | TAUPŌ, AOTEAROA |
| Headline | Some things are worth doing once. |
| Subheadline | Premium timber flooring, supplied and laid by hand for homes around Lake Taupo. |
| Primary CTA | View our work → |
| Secondary CTA | Get in touch |
| Image Label | [Timber species] — [PROJECT NAME], TAUPŌ |

### Services Section

**Section Label:** SERVICES
**Section Title:** Done once, and done *properly*.
**Intro Text:** [One or two sentences on how you work — e.g. who does the job, how you quote]

| # | Service | Description |
|---|---------|-------------|
| 01 | Uplift & removal | Careful removal and disposal of old flooring |
| 02 | Floor preparation | Subfloor levelling, moisture testing, underlay |
| 03 | Installation | Solid timber, engineered boards, parquet patterns |
| 04 | Maintenance | Sanding, recoating and repairs |

### Gallery Section

**Section Title:** Recent Work

**Images (6 total):**
1. Vaulted ceiling living area with timber flooring
2. Kitchen with timber flooring
3. Hallway with timber flooring
4. Open plan living with timber flooring
5. Herringbone pattern timber flooring
6. Living room with feature fireplace and timber flooring

### About Section

**Section Title:** From Antarctica to Taupo

**Key Stat:**
- Number: 20+
- Label: Years laying timber

**Story Paragraphs:**
1. "Before setting up in Taupo, I spent time as a contracted flooring layer at the American base in Antarctica. Different conditions, same standards — get it right, no shortcuts."
2. "Now I work across Taupo and the surrounding areas, laying timber floors in new builds, holiday homes, and renovations. I keep things simple: quality timber, proper prep, clean finish."

**About Images (3):**
1. Bailey in Antarctic snow
2. Bailey on plane to Antarctica
3. Flooring work in Antarctica

### Contact Section

**Title:** Get in Touch
**Text:** Give me a call or flick me a text for a quote.
**Buttons:** Call | Text

### Footer

- Logo image
- Text: "Lakeside Flooring"

---

## Available Image Assets

### Hero
| File | Dimensions | Description |
|------|------------|-------------|
| `lakeviewFinalFinal.png` | 2400×1792 | Oak timber floor in bright living room above Lake Taupo |

### Services
| File | Dimensions | Description |
|------|------------|-------------|
| `woodProcess.png` | 974×1920 | Timber flooring installation process |

### Gallery
| File | Dimensions | Description |
|------|------------|-------------|
| `Messenger_creation_1119963F-...jpeg` | 1400×2880 | Vaulted ceiling living area |
| `Messenger_creation_22B90285-...jpeg` | 2880×1400 | Kitchen with timber flooring |
| `Messenger_creation_24CC8EE4-...jpeg` | 1400×2880 | Hallway with timber flooring |
| `Messenger_creation_E9899D10-...jpeg` | 1400×2880 | Open plan living |
| `herringboneFinal.jpg` | 1920×990 | Herringbone pattern |
| `Messenger_creation_9C483E83-...jpeg` | 2880×1400 | Living room with fireplace |

### About
| File | Dimensions | Description |
|------|------------|-------------|
| `baileySnow.JPG` | 1536×2048 | Bailey in Antarctic snow |
| `baileyPlane.JPG` | 2048×1536 | Bailey on plane to Antarctica |
| `antFloor.jpg` | 1346×1906 | Flooring work in Antarctica |

### Other
| File | Description |
|------|-------------|
| `favicon.png` | Site favicon |
| `logo-transparent.png` | Logo (58×58) |

---

## Current Fonts

### Loaded from Google Fonts
- **Fraunces** (Display): weights 300, 400; italic 300
- **Work Sans** (Body): weights 400, 500

### Local Fonts (in `/fonts/`)
- **Satoshi Light** (300) - Hero headline
- **Satoshi Bold** (700) - Logo/wordmark
- Clash Display Medium & Semibold (unused, available)

---

## JavaScript Functionality

### 1. Lightbox Gallery

```javascript
// Features:
// - Click gallery image to open lightbox
// - Keyboard navigation (Enter/Space to open, Escape to close, Arrow keys to navigate)
// - Click outside or X to close
// - Prev/Next buttons

const lightbox = document.getElementById('lightbox');
const galleryItems = document.querySelectorAll('.gallery-item');

// Collects all gallery images
// Opens lightbox on click or Enter/Space
// Navigate with arrow keys or buttons
// Close on Escape, X button, or background click
```

### 2. Smart Sticky Header

```javascript
// Features:
// - Adds 'is-scrolled' class when scrolled (compact padding, shadow)
// - Adds 'is-hidden' class when scrolling down (hides header)
// - Removes 'is-hidden' when scrolling up (shows header)
// - 80px scroll threshold before hide/show behavior kicks in
// - Uses requestAnimationFrame for performance

const SCROLL_THRESHOLD = 80;
// Tracks scroll direction
// Shows on scroll up, hides on scroll down
```

---

## Current HTML Structure

```html
<!DOCTYPE html>
<html lang="en-NZ">
<head>
    <!-- Meta, title, fonts, CSS -->
</head>
<body>
    <a href="#main" class="skip-link">Skip to main content</a>

    <!-- Header -->
    <header class="site-header">
        <a class="wordmark">
            <span class="wordmark__name">Lakeside</span>
            <span class="wordmark__tag">FLOORING</span>
        </a>
        <nav aria-label="Main">
            <!-- Services, Work, About, Contact links -->
        </nav>
    </header>

    <main id="main">
        <!-- Hero: .hero > .split > .split__text + .split__media -->
        <section class="hero">...</section>

        <!-- Services: .services > .services__inner > .services__media + .services__body -->
        <section class="services" id="services">...</section>

        <!-- Gallery: .gallery > .gallery-grid + .gallery-row-2 -->
        <section class="gallery" id="gallery">...</section>

        <!-- About: .about > .about-content > .about-text + .about-images -->
        <section class="about" id="about">...</section>

        <!-- Dateline -->
        <div class="dateline">Taupo · Kinloch · ...</div>
    </main>

    <!-- Contact: .contact > .container -->
    <section class="contact" id="contact">...</section>

    <!-- Footer: .footer > .container -->
    <footer class="footer">...</footer>

    <!-- Mobile fixed buttons -->
    <div class="mobile-fixed-buttons">...</div>

    <!-- Lightbox modal -->
    <div class="lightbox" id="lightbox">...</div>

    <!-- Scripts: Lightbox, Sticky header -->
</body>
</html>
```

---

## Full Current index.html

```html
<!DOCTYPE html>
<html lang="en-NZ">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>Lakeside Flooring | Timber Floors in Taupo</title>
    <meta name="description" content="Premium timber flooring in Taupo and surrounds. New builds, renovations, and holiday homes. Timber floors, laid properly.">
    <meta name="theme-color" content="#F7F6F3">
    <link rel="icon" type="image/png" href="images/favicon.png">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300&family=Work+Sans:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>
    <a href="#main" class="skip-link">Skip to main content</a>

    <!-- Site Header -->
    <header class="site-header">
        <a class="wordmark" href="#">
            <span class="wordmark__name">Lakeside</span>
            <span class="wordmark__tag">FLOORING</span>
        </a>
        <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#gallery">Work</a>
            <a href="#about">About</a>
            <a class="nav__contact" href="#contact">Contact</a>
        </nav>
    </header>

    <!-- Hero -->
    <main id="main">
    <section class="hero">
        <div class="split">
            <div class="split__text">
                <div class="split__copy">
                    <p class="split__meta">TAUPŌ, AOTEAROA</p>
                    <h1 class="split__title">Some things are worth doing once.</h1>
                    <p class="split__sub">Premium timber flooring, supplied and laid by hand for homes around Lake Taupo.</p>
                    <div class="split__ctas">
                        <a class="btn btn--ink" href="#gallery">
                            View our work
                            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 8h12M9 3l5 5-5 5"/></svg>
                        </a>
                        <a class="link-underline" href="#contact">Get in touch</a>
                    </div>
                </div>
            </div>

            <div class="split__media">
                <img src="images/lakeviewFinalFinal.png"
                     alt="Oak timber floor in a bright living room above Lake Taupo"
                     width="2400" height="1792"
                     fetchpriority="high">
                <p class="split__label">
                    <span class="split__label-species">[Timber species]</span> — [PROJECT NAME], TAUPŌ
                </p>
            </div>
        </div>
    </section>

    <!-- Services -->
    <section class="services" id="services" aria-labelledby="services-title">
        <div class="services__inner">
            <figure class="services__media">
                <img src="images/woodProcess.png"
                     alt="Timber flooring installation process"
                     width="974" height="1920"
                     loading="lazy">
            </figure>

            <div class="services__body">
                <header class="services__head">
                    <p class="label">SERVICES</p>
                    <h2 class="services__title" id="services-title">Done once, and done <em>properly</em>.</h2>
                    <p class="services__intro">[One or two sentences on how you work — e.g. who does the job, how you quote]</p>
                </header>

                <ol class="services__list">
                    <li class="service">
                        <span class="service__no" aria-hidden="true">01</span>
                        <div>
                            <h3 class="service__name">Uplift &amp; removal</h3>
                            <p class="service__desc">Careful removal and disposal of old flooring</p>
                        </div>
                    </li>
                    <li class="service">
                        <span class="service__no" aria-hidden="true">02</span>
                        <div>
                            <h3 class="service__name">Floor preparation</h3>
                            <p class="service__desc">Subfloor levelling, moisture testing, underlay</p>
                        </div>
                    </li>
                    <li class="service">
                        <span class="service__no" aria-hidden="true">03</span>
                        <div>
                            <h3 class="service__name">Installation</h3>
                            <p class="service__desc">Solid timber, engineered boards, parquet patterns</p>
                        </div>
                    </li>
                    <li class="service">
                        <span class="service__no" aria-hidden="true">04</span>
                        <div>
                            <h3 class="service__name">Maintenance</h3>
                            <p class="service__desc">Sanding, recoating and repairs</p>
                        </div>
                    </li>
                </ol>
            </div>
        </div>
    </section>

    <!-- Gallery - Full bleed with asymmetric grid -->
    <section class="gallery" id="gallery">
        <h2 class="gallery__title">Recent Work</h2>
        <!-- Main grid: 1 large feature image + 2 smaller stacked -->
        <div class="gallery-grid">
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/Messenger_creation_1119963F-623A-4BBA-A6A3-91BFD5E8F252.jpeg" alt="Vaulted ceiling living area with timber flooring" width="1400" height="2880" loading="lazy">
            </figure>
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/Messenger_creation_22B90285-9F96-4035-9DCA-328F46535309.jpeg" alt="Kitchen with timber flooring" width="2880" height="1400" loading="lazy" style="object-position: bottom">
            </figure>
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/Messenger_creation_24CC8EE4-7906-4506-9F27-C863B65A9221.jpeg" alt="Hallway with timber flooring" width="1400" height="2880" loading="lazy">
            </figure>
        </div>
        <div class="gallery-row-2">
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/Messenger_creation_E9899D10-294D-4A06-A48E-052040F0E4C3.jpeg" alt="Open plan living with timber flooring" width="1400" height="2880" loading="lazy" style="object-position: center">
            </figure>
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/herringboneFinal.jpg" alt="Herringbone pattern timber flooring" width="1920" height="990" loading="lazy" style="transform: scale(1.6); transform-origin: center bottom; object-position: bottom">
            </figure>
            <figure class="gallery-item" tabindex="0" role="button">
                <img src="images/Messenger_creation_9C483E83-01CE-43A4-A429-5B72AC3857D2.jpeg" alt="Living room with feature fireplace and timber flooring" width="2880" height="1400" loading="lazy" style="object-position: bottom">
            </figure>
        </div>
    </section>

    <!-- About - Full bleed layout -->
    <section class="about" id="about">
        <div class="about-content">
            <div class="about-text">
                <h2>From Antarctica to Taupo</h2>
                <div class="about-stat">
                    <span class="about-stat-num">20+</span>
                    <span class="about-stat-label">Years laying timber</span>
                </div>
                <p>Before setting up in Taupo, I spent time as a contracted flooring layer at the American base in Antarctica. Different conditions, same standards — get it right, no shortcuts.</p>
                <p>Now I work across Taupo and the surrounding areas, laying timber floors in new builds, holiday homes, and renovations. I keep things simple: quality timber, proper prep, clean finish.</p>
            </div>
            <div class="about-images">
                <figure class="about-image">
                    <img src="images/baileySnow.JPG" alt="Bailey in Antarctic snow" width="1536" height="2048" loading="lazy">
                </figure>
                <figure class="about-image">
                    <img src="images/baileyPlane.JPG" alt="Bailey on plane to Antarctica" width="2048" height="1536" loading="lazy">
                </figure>
                <figure class="about-image">
                    <img src="images/antFloor.jpg" alt="Flooring work in Antarctica" width="1346" height="1906" loading="lazy">
                </figure>
            </div>
        </div>
    </section>

    <!-- Dateline -->
    <div class="dateline">Taupo · Kinloch · Acacia Bay · Wairakei · Turangi</div>
    </main>

    <!-- Contact -->
    <section class="contact" id="contact">
        <div class="container">
            <h2>Get in Touch</h2>
            <p>Give me a call or flick me a text for a quote.</p>
            <div class="contact-buttons">
                <a href="tel:+64XXXXXXXXX" class="btn btn-primary">Call</a>
                <a href="sms:+64XXXXXXXXX?body=Hi%2C%20I%27m%20after%20a%20quote%20for%20timber%20flooring%20in%20" class="btn btn-secondary">Text</a>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <img class="footer__logo" src="images/logo-transparent.png" alt="Lakeside Flooring logo" width="58" height="58">
            <p class="wordmark-small">Lakeside Flooring</p>
        </div>
    </footer>

    <!-- Fixed mobile buttons -->
    <div class="mobile-fixed-buttons">
        <a href="tel:+64XXXXXXXXX" class="btn btn-primary">Call</a>
        <a href="sms:+64XXXXXXXXX?body=Hi%2C%20I%27m%20after%20a%20quote%20for%20timber%20flooring%20in%20" class="btn btn-secondary">Text</a>
    </div>

    <!-- Lightbox -->
    <div class="lightbox" id="lightbox">
        <button class="lightbox-close" aria-label="Close">&times;</button>
        <button class="lightbox-prev" aria-label="Previous">&lsaquo;</button>
        <button class="lightbox-next" aria-label="Next">&rsaquo;</button>
        <img class="lightbox-img" src="" alt="">
    </div>

    <script>
    (function() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const galleryItems = document.querySelectorAll('.gallery-item');
        let currentIndex = 0;
        const images = [];

        // Collect all gallery images
        galleryItems.forEach((item, i) => {
            const img = item.querySelector('img');
            if (img && img.src) {
                images.push({ src: img.src, alt: img.alt });
                item.addEventListener('click', () => openLightbox(images.length - 1));
            }
        });

        // Re-index after collection and add keyboard support
        galleryItems.forEach((item, i) => {
            const img = item.querySelector('img');
            if (img && img.src) {
                const idx = images.findIndex(image => image.src === img.src);
                item.onclick = () => openLightbox(idx);
                item.onkeydown = (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(idx);
                    }
                };
            }
        });

        function openLightbox(index) {
            currentIndex = index;
            lightboxImg.src = images[index].src;
            lightboxImg.alt = images[index].alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        function navigate(dir) {
            currentIndex = (currentIndex + dir + images.length) % images.length;
            lightboxImg.src = images[currentIndex].src;
            lightboxImg.alt = images[currentIndex].alt;
        }

        lightbox.querySelector('.lightbox-close').onclick = closeLightbox;
        lightbox.querySelector('.lightbox-prev').onclick = () => navigate(-1);
        lightbox.querySelector('.lightbox-next').onclick = () => navigate(1);
        lightbox.onclick = (e) => { if (e.target === lightbox) closeLightbox(); };

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigate(-1);
            if (e.key === 'ArrowRight') navigate(1);
        });
    })();
    </script>

    <!-- Smart sticky header -->
    <script>
    (function() {
        const header = document.querySelector('.site-header');
        const SCROLL_THRESHOLD = 80;
        let lastScrollY = 0;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;

            // Toggle compact state
            if (scrollY > 0) {
                header.classList.add('is-scrolled');
            } else {
                header.classList.remove('is-scrolled');
            }

            // Toggle hidden state (only after threshold)
            if (scrollY > SCROLL_THRESHOLD) {
                if (scrollY > lastScrollY) {
                    // Scrolling down - hide
                    header.classList.add('is-hidden');
                } else {
                    // Scrolling up - show
                    header.classList.remove('is-hidden');
                }
            } else {
                header.classList.remove('is-hidden');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    })();
    </script>

</body>
</html>
```

---

## Accessibility Features Already Implemented

- [x] Skip link to main content
- [x] `aria-label` on navigation
- [x] `aria-labelledby` on services section
- [x] `aria-hidden="true"` on decorative elements (service numbers, icons)
- [x] `role="button"` and `tabindex="0"` on gallery items
- [x] Keyboard navigation for lightbox (Enter, Space, Escape, Arrow keys)
- [x] `aria-label` on lightbox buttons
- [x] Image alt text on all images
- [x] Image dimensions to prevent CLS
- [x] `loading="lazy"` on below-fold images
- [x] `fetchpriority="high"` on hero image
- [x] `prefers-reduced-motion` media queries
- [x] `viewport-fit=cover` for safe areas
- [x] `env(safe-area-inset-bottom)` on mobile buttons
- [x] Focus-visible styles on interactive elements
- [x] `scroll-margin-top` on anchor targets

---

## Placeholders to Complete

| Item | Current Value | Action Needed |
|------|---------------|---------------|
| Phone number | `+64XXXXXXXXX` | Get real number from owner |
| Hero image label | `[Timber species] — [PROJECT NAME]` | Get project details |
| Services intro | `[One or two sentences...]` | Get copy from owner |
| About story | Placeholder text exists | Confirm details with owner |
