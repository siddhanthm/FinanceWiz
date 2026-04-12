# StockApp — Claude Code Context

Stock research web application. Search stocks, view price charts and financials, manage watchlists, and use AI analysis powered by multiple LLM providers.

## Quick Start

```bash
cp .env.example .env.local   # fill in your API keys
npm install
npm run db:migrate            # creates prisma/dev.db (SQLite)
npm run dev                   # http://localhost:3000
```

## Key Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:studio` | Open Prisma Studio |

## Tech Stack

- **Framework**: Next.js 15 App Router + TypeScript
- **Styling**: Tailwind CSS v4 (CSS-first config in `src/app/globals.css`)
- **UI Components**: Custom shadcn/ui-compatible components in `src/components/ui/`
- **Charts**: Recharts (price + financial bar charts)
- **AI**: Vercel AI SDK v4 — OpenAI and Anthropic via `src/lib/ai/providers.ts`
- **Database**: Prisma + SQLite (dev) for watchlist persistence
- **Data Fetching**: SWR for client-side, Next.js fetch with Cache-Control for server

## Architecture

### Path Aliases
`@/*` maps to `src/*` — always use this for imports.

### Prisma env files
`prisma.config.ts` at the repo root loads `.env` then `.env.local` (with override) before Prisma runs, so `DATABASE_URL` in `.env.local` works for `prisma migrate`, `prisma studio`, etc. Next.js already loads `.env.local` at runtime; this keeps the CLI aligned.

### Stock Data Abstraction
All stock data flows through the provider interface:
```
src/lib/stock-provider/
  types.ts          ← StockProvider interface + all data types (source of truth)
  index.ts          ← singleton Alpha Vantage provider
  alpha-vantage.ts  ← Alpha Vantage implementation
```
**Rule**: never import from a specific provider directly — always import from `@/lib/stock-provider`.

### AI Provider Abstraction
```
src/lib/ai/
  providers.ts      ← MODEL_REGISTRY (modelId → LanguageModel) + MODEL_OPTIONS
  system-prompt.ts  ← buildSystemPrompt(context?) for stock research assistant
```
Add new models by adding entries to `MODEL_REGISTRY` and `MODEL_OPTIONS` in `providers.ts`.

### API Routes
All stock data fetches go through Next.js API routes (keeps API keys server-side):
```
/api/stock/search?q=         → stockProvider.searchSymbols()
/api/stock/[ticker]/quote    → stockProvider.getQuote()
/api/stock/[ticker]/chart    → stockProvider.getChartData()
/api/stock/[ticker]/financials → stockProvider.getFinancials()
/api/stock/[ticker]/ir-links → stockProvider.getIRLinks()
/api/watchlist/...           → Prisma CRUD
/api/ai/chat                 → Vercel AI SDK streamText()
```

### Database Schema
Two models in `prisma/schema.prisma`:
- `Watchlist` (id, name, createdAt, updatedAt)
- `WatchlistItem` (id, ticker, sortOrder, addedAt, watchlistId) — unique on (watchlistId, ticker)

## Tailwind v4 Note
No `tailwind.config.ts` — design tokens are CSS variables in `@theme {}` block in `globals.css`. Use `var(--color-*)` for chart colors in Recharts (not Tailwind classes since Recharts uses inline styles).

## Environment Variables
See `.env.example` for all required variables. At minimum you need:
- `DATABASE_URL` (defaults to SQLite)
- `ALPHA_VANTAGE_API_KEY`
- At least one AI provider key (`OPENAI_API_KEY` or `ANTHROPIC_API_KEY`)

## Adding a New Stock Data Provider
1. Create `src/lib/stock-provider/<name>.ts` implementing `StockProvider`
2. Wire it in `src/lib/stock-provider/index.ts` (e.g. env-based factory)
3. Add any new env vars to `.env.example`

## Adding a New AI Model
1. Import the provider SDK in `src/lib/ai/providers.ts`
2. Add the model to `MODEL_REGISTRY`
3. Add a display entry to `MODEL_OPTIONS`
