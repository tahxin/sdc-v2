# JKKNIU-SDC Website

Content-first website template for **JKKNIU-SDC** (Jatiya Kabi Kazi Nazrul Islam University Skill Development Club), built with Next.js.

## Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — run Oxlint

## Project Structure

- `src/app/` — App Router pages (`/`, `/about`, `/committee`, `/events`, `/partners`, `/membership`, `/gallery`, `/blog`, `/contact`, plus stubs)
- `src/components/site/` — shared site components (Header, Footer, Logo)
- `src/lib/site-data.ts` — JKKNIU-SDC content/data
- `public/images/` — site images and provided brand assets

## Content Source

Primary content/data reference: `SITE_TRANSFER.md`.

## Required Assets

Copy the provided brand assets into place:

- `C:\Users\Nishat\Downloads\jkkniu_red_style.png` -> `public/images/campus-dark.png`
- `C:\Users\Nishat\Downloads\SDC\jkkniu-sdc transparent logo.png` -> `public/images/jkkniu-sdc-logo.png`

`public/images/community-mountain.png` is kept and reused on the About page.