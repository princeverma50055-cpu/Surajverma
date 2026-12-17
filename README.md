# Suraj Verma — Executive & Business Intelligence Portfolio

A monochrome, editorial personal portfolio website built for **Suraj Verma** (Business Operations & MIS Analyst), highlighting experience across business operations, MIS reporting, retail analytics, commercial management, and business intelligence.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS 3.4 with custom monochrome design tokens
- **Typography:** Space Grotesk & Inter via `next/font/google`
- **Motion:** Intersection Observer (`ScrollReveal`, `AnimatedDivider`) and `requestAnimationFrame` scroll progress with full `prefers-reduced-motion` support
- **SEO:** Dynamic Metadata API, Open Graph tags, `robots.ts`, `sitemap.ts`, and verified `Person` JSON-LD structured data

## Project Structure

```text
suraj-verma-portfolio/
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── suraj-profile.jpg
│       ├── suraj-work.jpg
│       └── suraj-professional.jpg
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   ├── robots.ts
    │   └── sitemap.ts
    ├── components/
    │   ├── About.tsx
    │   ├── AnimatedDivider.tsx
    │   ├── Contact.tsx
    │   ├── EditorialImage.tsx
    │   ├── Education.tsx
    │   ├── Experience.tsx
    │   ├── ExperienceCard.tsx
    │   ├── Footer.tsx
    │   ├── Hero.tsx
    │   ├── Highlights.tsx
    │   ├── MobileMenu.tsx
    │   ├── Navbar.tsx
    │   ├── ProfessionalApproach.tsx
    │   ├── ScrollProgress.tsx
    │   ├── ScrollReveal.tsx
    │   ├── SectionHeading.tsx
    │   ├── SkillCard.tsx
    │   ├── Skills.tsx
    │   └── StructuredData.tsx
    └── data/
        ├── education.ts
        ├── experience.ts
        ├── highlights.ts
        ├── profile.ts
        └── skills.ts
