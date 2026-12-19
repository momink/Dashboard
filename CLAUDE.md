# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

A learning project built from the Next.js App Router Course starter (nextjs.org/learn, "dashboard-app"): an "Acme" invoices/customers dashboard. The branch work generally follows the course chapters (search/pagination, mutations, error handling, auth, …). `next`, `react` and `react-dom` are pinned to `latest`, so check `node_modules/next/dist/docs/` before using Next.js APIs (see AGENTS.md above).

## Commands

Package manager is **pnpm** (see `pnpm-workspace.yaml`; it has `minimumReleaseAge` and `allowBuilds` settings that affect installs).

- `pnpm dev` — dev server with Turbopack (http://localhost:3000)
- `pnpm build` / `pnpm start` — production build / serve

There is no lint script and no test suite.

Environment: copy `.env.example` → `.env.local` (Vercel Postgres vars plus `AUTH_SECRET`/`AUTH_URL` for NextAuth). Visiting `/seed` creates and populates the tables from `app/lib/placeholder-data.ts`; `/query` is a scratch route handler for ad-hoc SQL.

## Architecture

- **Data access** is raw SQL via the `postgres` package — no ORM. Each server module creates its own client: `postgres(process.env.POSTGRES_URL!, { ssl: 'require' })`.
  - Reads: `app/lib/data.ts` (called directly from async Server Components). Some fetches contain deliberate artificial delays (`setTimeout`) to demo streaming.
  - Writes: `app/lib/actions.ts` (`'use server'` Server Actions), validated with Zod, then `revalidatePath` + `redirect`. Amounts are stored in **cents** (multiply by 100 on write; `formatCurrency` in `app/lib/utils.ts` divides on read).
  - Types for DB rows live in `app/lib/definitions.ts`.
- **Routing**: `app/dashboard/` has a shared `layout.tsx` (side nav). `(overview)` is a route group so its `loading.tsx` only applies to the overview page. Invoices use `[id]/edit`, `create`, plus `error.tsx` / `not-found.tsx` boundaries.
- **Search & pagination** are URL-driven: `searchParams` (`query`, `page`) are read in the page (as a Promise — `await props.searchParams`) and passed to server components; client components (`app/ui/search.tsx`, `app/ui/invoices/pagination.tsx`) update the URL. Data components are wrapped in `<Suspense key={query + currentPage}>` with skeletons from `app/ui/skeletons.tsx`.
- **UI**: course components live in `app/ui/`. A shadcn/ui setup (`components.json`, style `base-nova`, built on `@base-ui/react`, lucide icons) was added later: generated components go in `components/ui/`, the `cn` helper in `lib/utils.ts`, and theme CSS variables in `app/ui/global.css`. Path alias `@/*` maps to the repo root.

## Gotchas

- Styling is in a mixed state: `tailwind.config.ts` is a Tailwind v3 config (and requires `@tailwindcss/forms`, which isn't in `package.json`), while `postcss.config.mjs` uses the v4 `@tailwindcss/postcss` plugin and `global.css` imports `shadcn/tailwind.css`. Verify which Tailwind version is actually in effect before changing styles or config.
- `deleteInvoice` in `app/lib/actions.ts` currently throws a simulated error on purpose (testing `error.tsx`); the real delete below it is unreachable.
