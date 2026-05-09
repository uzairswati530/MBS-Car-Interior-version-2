# MBS — Bespoke Car Interior Design

A luxury portfolio website for "MBS" — a bespoke car interior design studio based in Dubai. Built with Next.js 14+ App Router, TypeScript, Tailwind CSS, Framer Motion, and Lenis.

## Features

- **Pure Portfolio:** Clean, exclusive design with no booking forms or sales pressure.
- **Cinematic Experience:** 60fps animations, smooth scrolling via Lenis, custom cursor, and a dramatic preloader.
- **Modern Tech Stack:** Next.js 14 App Router, TypeScript, Tailwind CSS v3.
- **Deploy-Ready:** Configured for immediate deployment to Vercel.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.**

## Deployment

This project is configured for Vercel deployment.

```bash
# Push to GitHub, then import project in Vercel, or use Vercel CLI:
npm i -g vercel
vercel --prod
```

## Structure

- `/app`: Next.js App Router layouts, pages, and sections.
- `/components`: Reusable UI components (Navigation, Footer, Preloader, CustomCursor).
- `/lib`: Utility functions (e.g., shadcn-like `cn` for Tailwind classes).
