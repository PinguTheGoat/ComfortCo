# AGENTS.md

Guidelines for working in the ComfortCo repository.

## Project

ComfortCo — a Scandinavian quiet-luxury e-commerce storefront for GOTS-certified organic cotton essentials, built with TanStack Start / TanStack Router, Tailwind CSS v4, Motion, GSAP ScrollTrigger, Lenis, and Three.js.

## Tech Stack

- React 19 + TypeScript (strict mode)
- TanStack Start / TanStack Router (SPA mode) for file-based routing
- Tailwind CSS v4 + Radix UI primitives + Sonner
- Motion (`motion/react`), GSAP + `@gsap/react` (`ScrollTrigger`), Lenis (`lenis/react`), and Three.js
- React Hook Form + Zod for form validation
- Vite 7 as the build tool, Bun as the package manager (`bun.lockb`)
- Deployed via Vercel (`vercel.json`)

## Commands

- `bun run dev` — start the dev server
- `bun run build` — production build
- `bun run preview` — preview the production build
- `bun run lint` — ESLint
- `bun run format` — Prettier, writes in place

## Directory Layout

- `src/assets/` — static garment photography and editorial imagery
- `src/components/ui/` — Radix-backed UI primitives
- `src/components/layout/` — `SiteHeader`, `SiteFooter`, `RouteFocusManager`, `RouteErrorView`
- `src/components/sections/` — homepage & editorial bands (`TextileScrollStage`, etc.)
- `src/components/commerce/` — `ProductCard`, `ProductDetailView`, `CartDrawer`, `SizeGuideDialog`
- `src/components/three/` — Three.js 3D sculptural textile canvas & procedural textures
- `src/components/motion/` — `SmoothScrollProvider`, `Reveal`
- `src/constants/` — app metadata, routes, currency & shipping constants
- `src/contexts/` — `CartContext` & `cart-context`
- `src/data/` — permanent collection catalog (`products.ts`) and editorial essays (`journal.ts`)
- `src/routes/` — TanStack Router file routes (`/`, `/collection`, `/product/$slug`, `/about`, `/journal`, `/journal/$slug`, `/checkout`)
- `src/types/` — shared TypeScript interfaces

## Conventions

- Components in `PascalCase`, hooks/utils in `camelCase`, constants in `SCREAMING_SNAKE_CASE`.
- Use OKLCH semantic tokens from `src/styles.css` rather than raw color values.
- Respect `prefers-reduced-motion` across all CSS, Motion, GSAP, Lenis, and Three.js animations.
