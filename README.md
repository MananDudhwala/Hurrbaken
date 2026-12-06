# Huurbaken

Direct acquisition of rented residential properties — multilingual (English & Dutch) web application built with React, Vite, Tailwind CSS v4, and Firebase Firestore.

## Links

- **Live HTTPS:** https://hurrbaken.web.app
- **Git Repository:** https://github.com/MananDudhwala/Hurrbaken

## Brand & Design System

### Logo & Favicon

- **Favicon:** [`public/favicon.png`](public/favicon.png)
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
