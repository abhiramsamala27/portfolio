# Abhiram Samala — Portfolio

Personal portfolio for Abhiram Samala, an engineering student applying for software engineering internships and junior developer roles.

**Live Site:** https://portfolio-flame-three-6hydl6y349.vercel.app/

> Add a desktop screenshot of the live portfolio here once ready (e.g. `![Portfolio preview](./public/portfolio-preview.jpg)`).

## Tech Stack

- **React 18** + **Vite 5**
- **Framer Motion** (animations respecting `prefers-reduced-motion`)
- **Lucide React** (icons)
- Plain CSS with custom properties for light (gold) and dark (emerald) themes

## Structure

- `Hero` → `Projects` → `Experience` → `Skills` → `About` → `Contact`
- All content is managed in [`src/data/portfolioData.js`](./src/data/portfolioData.js).

## Local Setup

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

### Optional Contact Form Endpoint

Copy `.env.example` to `.env` and set `VITE_CONTACT_FORM_ENDPOINT` (e.g., Formspree or Web3Forms). If omitted, the form validates input and opens a pre-filled `mailto:` draft.
