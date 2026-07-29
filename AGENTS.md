# Erevents — Project Configuration

## Tech Stack
- **Framework**: Next.js 15 (App Router, pages: `/`, `/not-found`, `/success`)
- **Language**: TypeScript 5.5
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion (client components)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Carousel**: Embla Carousel (installed, ready to integrate)
- **UI Primitives**: Radix UI (Dialog, Accordion, Dropdown Menu, Select, Label, Popover, Toast)
- **Toast**: Sonner
- **Fonts**: Cormorant Garamond (headings), Inter (body)

## Color Palette
- Primary BG: `#FAF6F0` (cream)
- Secondary: `#F4EEE6`
- Accent: `#C8A97E`
- Dark Text: `#2C2C2C`
- Secondary Text: `#666666`
- White: `#FFFFFF`

## Project Structure
```
erevents/
├── app/
│   ├── layout.tsx          # Root layout with metadata, fonts, providers
│   ├── page.tsx            # Homepage (client component)
│   ├── globals.css         # Tailwind directives + custom styles
│   ├── not-found.tsx       # 404 page
│   ├── success/
│   │   └── page.tsx        # Form success page
├── components/
│   ├── Navbar.tsx          # Transparent floating navbar
│   ├── Footer.tsx          # Luxury footer with social links
│   ├── Hero.tsx            # Full-screen hero with gradient overlay
│   ├── Services.tsx        # 12 service cards in grid
│   ├── WhyChooseUs.tsx     # 6 reasons with icons
│   ├── HowItWorks.tsx      # 5-step vertical timeline
│   ├── Portfolio.tsx       # Masonry gallery with lightbox + filters
│   ├── Testimonials.tsx    # Carousel with 5-star ratings
│   ├── About.tsx           # Split layout with founder story
│   ├── FAQ.tsx             # Animated accordion
│   ├── Contact.tsx         # Form with React Hook Form + Zod + Google Map placeholder
│   ├── Newsletter.tsx      # Email subscription bar
│   ├── WhatsAppButton.tsx  # Floating WhatsApp button
│   ├── CookieBanner.tsx    # GDPR cookie consent banner
│   ├── BackToTop.tsx       # Scroll-to-top button
│   ├── LoadingScreen.tsx   # Elegant logo loader
├── lib/
│   └── utils.ts            # cn() utility (clsx + tailwind-merge)
├── hooks/
│   └── useScroll.ts        # Scroll-based hooks (optional)
├── public/                  # Static assets (favicon, og-image, etc.)
├── next.config.mjs         # Next.js config (ESM)
├── tailwind.config.ts       # Tailwind theme + custom config
├── postcss.config.mjs      # PostCSS config (ESM)
├── tsconfig.json           # TypeScript with path aliases (@/*)
└── package.json
```

## Key Patterns
- All interactive components use `"use client"` directive
- Animations use Framer Motion with stagger/fade-in patterns
- SEO metadata defined per-route with Open Graph + Twitter Cards
- Responsive design mobile-first with Tailwind breakpoints
- Color palette via Tailwind config with custom cream/accent/text colors
- Font variables applied via CSS custom properties

## Running the Project
```bash
npm run dev     # Development server
npm run build   # Production build
npm run start   # Production server
npm run lint    # ESLint
npm run typecheck  # TypeScript check
```

## Build Verified
- `npm run build` passes cleanly (5 static pages, 100 kB shared JS)
- All routes: `/`, `/not-found`, `/success` prerendered