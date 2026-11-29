# Beth Studio — Portfolio & Creative Studio

A modern, responsive portfolio and creative studio website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Features

- **Editorial Design & Typography**: Warm alabaster and deep espresso palette with Light/Dark theme persistence (`Fraunces`, `Plus Jakarta Sans`, and `JetBrains Mono` via `next/font/google`).
- **Fully Responsive**: Mobile-first layouts with an accessible mobile navigation drawer, responsive grids, and adaptive imagery across mobile, tablet, and desktop.
- **Interactive Components**:
  - Category filter tabs on the case study showcase (`All`, `Product Design`, `Brand Identity`, `Web Engineering`)
  - Expandable services accordion & four-step process cadence
  - Client testimonials switcher
  - Light/Dark theme toggle
  - Validated project inquiry form backed by a Next.js Route Handler (`/api/contact`)
- **SEO & Performance Ready**:
  - Optimized local studio imagery with `next/image` (AVIF/WebP)
  - Dynamic `sitemap.xml`, `robots.txt`, `opengraph-image`, `icon`, and JSON-LD structured data
  - Reduced-motion-safe scroll reveal animations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Project Structure

```text
├── public/
│   └── images/              # Local studio & case study imagery
├── src/
│   ├── app/
│   │   ├── about/           # About studio page
│   │   ├── api/contact/     # Contact form API route handler
│   │   ├── contact/         # Contact & FAQ page
│   │   ├── work/            # Case studies archive & dynamic [slug] detail pages
│   │   ├── globals.css      # Tailwind v4 theme tokens & animations
│   │   ├── icon.tsx         # Dynamic app icon
│   │   ├── layout.tsx       # Root layout, fonts, SEO metadata, JSON-LD
│   │   ├── not-found.tsx    # Custom 404 page
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx         # Landing page
│   │   ├── robots.ts        # Dynamic robots.txt
│   │   └── sitemap.ts       # Dynamic XML sitemap
│   ├── components/
│   │   ├── layout/          # Navbar, Footer
│   │   ├── sections/        # Hero, FeaturedWork, ServicesSection, ContactForm, etc.
│   │   └── ui/              # Reusable Button, Badge, Container, Reveal, ThemeProvider
│   ├── data/                # Typed portfolio projects, services, testimonials, site config
│   ├── lib/                 # Utility helpers
│   └── types/               # Shared TypeScript interfaces
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Local Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Optional environment configuration**:

   Copy `.env.example` to `.env.local` and set your production URL when deploying:

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start the local Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server locally
- `npm run lint` — Run ESLint checks
- `npm run typecheck` — Run TypeScript compiler type checking (`tsc --noEmit`)

## Deploying to Vercel via GitHub

1. Initialize a Git repository and push to GitHub:

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Beth Studio website"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. In the [Vercel Dashboard](https://vercel.com/new), import your GitHub repository.
3. Vercel automatically detects Next.js (`next build`). Optionally add `NEXT_PUBLIC_SITE_URL` in **Environment Variables** matching your live domain.
4. Click **Deploy**.
