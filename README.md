# Portfolio Website

Personal portfolio for **Khushi Surti**, a Computer Engineering student focused on AI and machine learning. The site is a single-page Next.js app with a dark, minimal layout, motion, and smooth in-page navigation.

## Tech Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 3
- [Framer Motion](https://www.framer.com/motion/) for animations
- [Lenis](https://github.com/darkroomengineering/lenis) (`lenis/react`) for smooth scrolling and animated hash navigation

## Getting Started

Requirements: **Node.js** 18.18 or newer (20+ recommended).

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If the port is busy, Next.js will pick another (check the terminal output).

Other scripts:

```bash
npm run build   # Production build
npm run start   # Serve production build (run build first)
npm run lint    # ESLint
```

## Project Structure

```
src/
  app/
    layout.tsx      # Root layout, fonts, metadata, SmoothScroll wrapper
    page.tsx        # Home page composition
    globals.css     # Global styles and utilities
    SmoothScroll.tsx # Lenis provider + same-page anchor scrolling
  components/
    hero/           # Hero section (video backdrop, headline, CTAs)
    navbar/         # Fixed navigation
    about/          # About / skills / timeline
    process/        # Workflow section
    portfolio/      # Featured projects carousel
    footer/         # CTA band and footer
    ui/             # Shared visuals (fluid backdrop, grain)
  data/
    projects.ts     # Project cards (titles, images, links)
```

## Configuration

- **`next.config.mjs`**  
  Allows optimized images from `images.unsplash.com` via `images.remotePatterns`.

- **Smooth scrolling**  
  In `SmoothScroll.tsx`, hash links on the same route use Lenis with a negative offset so sections clear the fixed navbar. Adjust `HEADER_SCROLL_OFFSET` if you change header height.

## Customization

- **Projects:** Edit `src/data/projects.ts` (titles, `href`, Unsplash image URLs).
- **Copy and sections:** Update the relevant file under `src/components/`.
- **Contact placeholders:** Replace `your.email@example.com` and wire a real GitHub URL where noted in the footer and CTA components.
- **Hero media:** Video and poster URLs live in `src/components/hero/HeroSection.tsx`; keep sources you have rights to use.

## License

This repository is **private** and for personal use unless you choose to publish it under a license.
