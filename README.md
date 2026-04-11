# FUTURE FS 01

Single-page portfolio app built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui components. It renders a structured landing page with sections for hero, about, skills, projects, resume, contact, and footer.

## Features

- Responsive single-page layout with reusable sections.
- Component-driven UI using shadcn/ui and Radix primitives.
- Type-safe React codebase with Vite build pipeline.
- Tailwind CSS utility styling and global theming.
- Ready for data fetching with TanStack Query.
- Routing scaffold with a 404 fallback.

## Use cases

- Personal portfolio website for showcasing skills, projects, and contact details.
- Lightweight landing page for freelancers or agencies with a fast build pipeline.
- Base template for a single-page marketing site with reusable UI components.

## Use case diagram

```mermaid
flowchart LR
	U[Visitor] --> V[View landing page]
	U --> A[Read about and skills]
	U --> P[Browse projects]
	U --> R[Download or view resume]
	U --> C[Contact owner]
	U --> F[Follow links in footer]
```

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

**Layered view**

- Presentation: section components, UI primitives, and layouts.
- State and data: TanStack Query client and future API hooks.
- Routing: `react-router-dom` routes and NotFound page.
- Build and tooling: Vite, SWC, Tailwind, ESLint, Vitest.

## Architecture diagram

```mermaid
flowchart TB
	subgraph Build[Build and Tooling]
		V[Vite + SWC]
		T[Tailwind CSS]
		E[ESLint + Vitest]
	end

	subgraph App[Client App]
		R[React]
		Q[TanStack Query]
		RR[React Router]
		UI[shadcn/ui + Radix]
	end

	V --> R
	T --> UI
	R --> RR
	R --> UI
	R --> Q
```

## Component diagram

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

## Data flow diagram

```mermaid
flowchart LR
	Content[Static content and assets] --> Sections[Section components]
	Sections --> Layout[Page layout]
	Layout --> DOM[Rendered UI]
	Query[TanStack Query] -. optional future data .-> Sections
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

## Deployment

**Vercel**

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

**Netlify**

- Build command: `npm run build`
- Publish directory: `dist`

## Testing strategy

- Unit and component tests with Vitest and Testing Library.
- Add Playwright for end-to-end flows (landing page, navigation, links).
- Run tests in CI with `npm run test` and optional Playwright workflow.

## Tech stack

- Vite
- React + TypeScript
- Tailwind CSS
- shadcn/ui + Radix UI
- TanStack Query
- React Router

## Roadmap ideas

- Add CMS or JSON-driven content for projects and skills.
- Add contact form with email service integration.
- Add dark mode and theme switcher.
- Add analytics and SEO metadata per section.
- Add accessibility and performance audits in CI.
