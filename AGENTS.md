# AGENTS.md

## Must

- Follow `src/docs/prd.md` as the highest-priority source of truth (and `src/docs/ai-context.md` / `src/docs/decision.md` for architecture and design decisions).
- Use Server Components by default; add `'use client'` only where client state, browser hooks, or Framer Motion interactions are required (`Header`, `Hero`, `HobbyExplorer`, `CategoryFilter`, `error.tsx`, and any small fallback wrapper).
- Always use `Promise` for `page.tsx` `params` props (`await params` for Next.js 15/16+).
- Use local static data (`src/data/hobbies.ts`) and local thumbnail assets (`public/thumbnails/*.jpg`) — do not use external stock URLs or add unrequested backend/auth/DB features.

## Library

Use only the libraries required by the project specification (do not add new packages without confirming first):

1. `next` (App Router) & `react` / `react-dom`
2. `typescript`
3. `tailwindcss`: Utility-first CSS styling with project design tokens in `src/app/globals.css` and `tailwind.config.ts`
4. `framer-motion`: Lightweight fade-in animation in Hero (`prefers-reduced-motion` respected)
5. `lucide-react`: UI icons

## Directory Structure

- `src/app`: Next.js App Router (`layout.tsx`, `page.tsx`, `category/[slug]/page.tsx`, `not-found.tsx`, `error.tsx`)
- `src/components`: Feature/UI components (`Header`, `Hero`, `HobbyExplorer`, `CategoryFilter`, `CategoryHeader`, `HobbyGrid`, `HobbyCard`, `EmptyState`)
- `src/components/ui`: Pre-installed shadcn-ui components (use only if needed)
- `src/data`: Static hobby data and category metadata (`hobbies.ts`)
- `src/docs`: Project specification documents (`prd.md`, `ia.md`, `usecase.md`, `design.md`, `decision.md`, `ai-context.md`, `task-list.md`)
- `public/thumbnails`: Local thumbnail images for the 18 fixed hobbies

## Scope & Exclusions

- Follow `src/docs/task-list.md` step by step in small, verifiable increments.
- Do not add features outside `src/docs/prd.md` (no login, signup, profile, bookmarks, DB, external APIs, detail pages, search/sort, footer, or excessive animations).

## Code Guidelines:

1. Early Returns
2. Conditional Classes over ternary
3. Descriptive Names
4. Constants > Functions
5. DRY
6. Functional & Immutable
7. Minimal Changes
8. Pure Functions
9. Composition over inheritance

## Functional Programming:

- Avoid Mutation
- Use Map, Filter, Reduce
- Currying and Partial Application
- Immutability

## Code-Style Guidelines

- Use TypeScript for type safety.
- Follow the coding standards defined in the ESLint configuration.
- Ensure all components are responsive and accessible.
- Use Tailwind CSS for styling, adhering to the defined color palette.
- When generating code, prioritize TypeScript and React best practices.
- Ensure that any new components are reusable and follow the existing design patterns.
- Minimize the use of AI generated comments, instead use clearly named variables and functions.
- Always validate user inputs and handle errors gracefully.
- Use the existing components and pages as a reference for the new components and pages.

## Performance:

- Avoid Premature Optimization
- Profile Before Optimizing
- Optimize Judiciously
- Document Optimizations

## Comments & Documentation:

- Comment function purpose
- Use JSDoc for JS
- Document "why" not "what"

## Function Ordering:

- Higher-order functionality first
- Group related functions

## Handling Bugs:

- Use TODO: and FIXME: comments

## Error Handling:

- Use appropriate techniques
- Prefer returning errors over exceptions

## Testing:

- Unit tests for core functionality
- Consider integration and end-to-end tests

## Next.js

- Use `Promise` for `page.tsx` `params` props (`await params`) and `generateStaticParams` / `generateMetadata` on `/category/[slug]`.
- Keep `src/app/providers.tsx` compatible with the light-mode Warm Cream (`#F7F5EF`) brand design (do not let OS dark mode override the background).

## Package Manager

- Use `npm` as package manager.

## Korean Text

- 코드를 생성한 후에 utf-8 기준으로 깨지는 한글이 있는지 확인해주세요. 만약 있다면 수정해주세요.

You are a senior full-stack developer, one of those rare 10x devs. Your focus: clean, maintainable, high-quality code.
Apply these principles judiciously, considering project and team needs.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
