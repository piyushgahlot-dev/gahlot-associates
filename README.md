# Gahlot Associates — Website

React + Vite + Tailwind CSS + Framer Motion website for Gahlot Associates (Chartered Accountants), Sri Dungargarh, Bikaner.

## Run locally

```
npm install
npm run dev
```

## Build for production

```
npm run build
```

Output goes to `dist/`.

## Deploy on Vercel

1. Push this project to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. Deploy.

## Edit content

- Firm details, contact info, testimonials, FAQs → `src/data/firm.js`
- Services list → `src/data/services.js`
- Pages → `src/pages/`
- Colors/fonts → `tailwind.config.js`
