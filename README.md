# Huurbaken

Direct acquisition of rented residential properties — multilingual (English & Dutch) web application built with React, Vite, Tailwind CSS v4, and Firebase Firestore.

## Links

- **Live HTTPS:** https://hurrbaken.web.app
- **Git Repository:** https://github.com/MananDudhwala/Hurrbaken

## Brand & Design System

### Logo & Favicon

- **Favicons:** [`public/favicon.svg`](public/favicon.svg) and [`public/favicon.png`](public/favicon.png)
- **Logo SVG:**

```svg
<svg aria-hidden="true" width="36" height="36" fill="none" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
  <path
    d="M7 28V13l11-7 11 7v15M12 28V16l6-4 6 4v12M16 28v-7h4v7"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="1.8"
  />
</svg>
```

### Color Palette

| Role | Hex | Usage |
| --- | --- | --- |
| Primary Dark | `#153a30` | Hero, Direct Acquisition, FAQ, primary buttons |
| Dark Pine | `#102f26` | Primary text, footer background |
| Warm Cream | `#f4f1e9` | Page background, cards |
| Soft Sand | `#e8e5dc` | Process section background |
| Warm Gold | `#e9c86f` | Accent, CTAs, Contact section, text selection |
| Muted Sage | `#51655b` / `#6c7e70` | Eyebrows, secondary/italic headings |

### Typography

- **Sans-serif:** `Manrope` (weights 400, 500, 600, 700)
- **Serif:** `Instrument Serif` (regular & italic)

## Security Features

- **Firebase App Check (reCAPTCHA Enterprise / Google Cloud Fraud Defense):** Lazy-initialized in [`src/lib/firebase.ts`](src/lib/firebase.ts) using `ReCaptchaEnterpriseProvider` and `VITE_FIREBASE_RECAPTCHA_SITE_KEY` so Firestore writes can be restricted to verified app traffic.
- **Firestore Security Rules ([`firestore.rules`](firestore.rules)):**
  - `create`-only access on `inquiries` (`read`, `update`, and `delete` are denied).
  - Strict field whitelist (`hasAll` / `hasOnly`), data types (`string`, `int`), string length caps, `units` range (`1`–`9999`), allowed `locale` (`en` or `nl`), and server-enforced timestamp (`createdAt == request.time`).
- **Bot & Spam Deterrence ([`src/components/ContactSection.tsx`](src/components/ContactSection.tsx)):**
  - Off-screen honeypot field (`companyWebsite`) that silently drops automated submissions.
  - Minimum interaction time check (`1.5s` since mount) to filter instant bot submissions.
  - Submit button lock while a request is in flight to prevent duplicate writes.

## Form Validations

Client-side and localized (`en` / `nl`) inline validation in [`src/components/ContactSection.tsx`](src/components/ContactSection.tsx):

- **Name:** `2`–`150` characters containing Unicode letters (supports spaces, `.`, `'`, and `-`).
- **Phone or Email:** Valid email format or phone number with `7`–`15` digits (supports optional leading `+`, spaces, parentheses, dots, and hyphens).
- **Residential Units:** Integer between `1` and `9999`.
- **Length Bounds:** `maxLength` limits aligned with `firestore.rules` (`address`: `300`, `livingArea`: `80`, `netColdRent`: `80`, `name`: `150`, `contact`: `150`).

## SEO & Performance Optimizations

- **Search Indexing & Crawling:** Enabled indexing (`robots.index: true` in [`.figma/make/site.json`](.figma/make/site.json)), added [`public/robots.txt`](public/robots.txt) and [`public/sitemap.xml`](public/sitemap.xml), and set canonical URL `https://hurrbaken.web.app/`.
- **Metadata & Social Previews:** Configured Open Graph (`og:title`, `og:description`, `og:image`, `og:locale`, `og:locale:alternate`) and Twitter Card tags in [`index.html`](index.html), with dynamic `lang`, `<title>`, `<meta name="description">`, and `og:*` updates on language switch in [`src/hooks/useLocale.ts`](src/hooks/useLocale.ts).
- **Structured Data:** Embedded JSON-LD `RealEstateAgent` and `FAQPage` schemas in [`index.html`](index.html).
- **Performance & Caching:** Optimized hero image (`public/huurbaken-building.jpg` with `fetchPriority="high"` and `loading="lazy"` below the fold), lazy-loaded Firebase modules on form submit, Google Fonts `preconnect` hints, and long-lived `Cache-Control` headers in [`firebase.json`](firebase.json).

## Development

1. Copy `.env.example` to `.env` and fill in your Firebase `VITE_FIREBASE_*` credentials.
2. Install dependencies and run the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```



