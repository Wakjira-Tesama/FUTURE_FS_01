# FUTURE FS 01

Single-page portfolio app built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui components. It renders a structured landing page with sections for hero, about, skills, projects, resume, contact, and footer.

## Use cases

- Personal portfolio website for showcasing skills, projects, and contact details.
- Lightweight landing page for freelancers or agencies with a fast build pipeline.
- Base template for a single-page marketing site with reusable UI components.

## Architecture

**High-level overview**

- Vite handles dev server, build, and optimized bundling.
- React renders the UI with component composition.
- React Router handles the single route and 404 fallback.
- TanStack Query provides a shared query client (ready for future data-fetching needs).
- Tailwind CSS + shadcn/ui provide styling and UI primitives.

**Component flow**

- `App` mounts providers and routing.
- `Index` page composes the main sections in order.
- Each section lives in `src/components` and renders content blocks.

## Diagram

```mermaid
graph TD
	A[Index.html] --> B[main.tsx]
	B --> C[App.tsx]
	C --> D[Providers: QueryClient, Tooltip, Toasters]
	D --> E[Routes]
	E --> F[Index Page]
	E --> G[NotFound Page]
	F --> H[Navbar]
	F --> I[HeroSection]
	F --> J[AboutSection]
	F --> K[SkillsSection]
	F --> L[ProjectsSection]
	F --> M[ResumeSection]
	F --> N[ContactSection]
	F --> O[Footer]
```

## Project structure

```
src/
	App.tsx
	main.tsx
	pages/
		Index.tsx
		NotFound.tsx
	components/
		(section components)
		ui/
			(shadcn/ui primitives)
	hooks/
	lib/
```

## Scripts

- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - lint
- `npm run test` - run tests

## Setup

**npm**

```bash
npm install
npm run dev
```

**pnpm**

```bash
pnpm install
pnpm run dev
```

**bun**

```bash
bun install
bun run dev
```

## Tech stack

- Vite
- React + TypeScript
- Tailwind CSS
- shadcn/ui + Radix UI
- TanStack Query
- React Router
