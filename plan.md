# Portfolio Website – Initial Plan

## 1. Project Goal

Create a premium monochrome portfolio website inspired by high-end creative studios and minimalist branding agencies.

**Style Direction:**
- Black + white palette
- Soft glowing gradients
- Glassmorphism buttons
- Large typography
- Blur-based abstract backgrounds
- Smooth hover animations
- Grid-based project showcase
- Luxury visual identity

---

## 2. Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lenis (smooth scrolling)
- GSAP (optional)
- Shadcn UI
- Lucide React icons

---

## 3. Folder Structure

```
src/
 ├── app/
 │    ├── page.tsx
 │    ├── layout.tsx
 │    └── globals.css
 │
 ├── components/
 │    ├── navbar/
 │    ├── hero/
 │    ├── about/
 │    ├── process/
 │    ├── portfolio/
 │    ├── testimonials/
 │    ├── footer/
 │    └── ui/
 │
 ├── data/
 │    ├── projects.ts
 │    └── testimonials.ts
 │
 ├── lib/
 │    └── utils.ts
 │
 └── styles/
      └── animations.css
```

---

## 4. Website Sections
- Navbar (sticky, transparent, blur on scroll)
- Hero (animated blur background, large headline)
- About (portrait, skills, timeline)
- Process (cards, image)
- Portfolio (masonry grid, hover effects)
- CTA (centered, minimal)
- Footer (email, socials, copyright)

---

## 5. Animation & Motion
- Framer Motion for fade-up, stagger, hover, scroll-based transitions
- Lenis for smooth scrolling
- Hero: floating blur blobs, slow opacity transitions
- Portfolio: scale, blur overlay, button slide on hover

---

## 6. UI Design System
- Colors: #000, #0D0D0D, #FFF, #B3B3B3, rgba(255,255,255,0.08/0.15)
- Typography: Inter, General Sans, Satoshi
- Border Radius: Cards 28px, Buttons 999px, Images 24px
- Effects: CSS blur blobs, glassmorphism

---

## 7. Responsiveness
- Mobile: stacked, single-column, smaller type, reduced blur
- Tablet: two-column, tighter spacing
- Desktop: cinematic, large whitespace, big type

---

## 8. Performance
- Next.js Image
- Lazy load portfolio
- Optimize animation
- Prefer CSS transforms

---

## 9. Roadmap
- Phase 1: Setup (Next.js, Tailwind, fonts, theme, layout)
- Phase 2: Build sections (Navbar, Hero, About, Process, Portfolio, CTA, Footer)
- Phase 3: Animations, hover, smooth scroll, responsive
- Phase 4: Polish (performance, accessibility, SEO, images)

---

## 10. Deployment
- Deploy to Vercel

---

**Let’s begin by initializing the project and setting up the folder structure.**
