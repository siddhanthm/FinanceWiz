# StockApp

A stock research web application featuring real-time price charts, financial metrics, watchlists, and AI-powered analysis with support for multiple LLM providers.

## Features

- **Stock Search** — Search by ticker or company name with instant autocomplete
- **Price Charts** — Interactive charts with 1W / 1M / 3M / YTD / 1Y / 3Y / 5Y ranges
- **Financial Metrics** — Revenue, EPS, Free Cash Flow, Gross Margin, Operating Income, Net Income with annual/quarterly toggle
- **Key Statistics** — Market cap, P/E ratio, 52-week high/low, volume, beta, dividend yield
- **Watchlists** — Create multiple watchlists, add/remove stocks, quick metrics at a glance
- **Investor Relations** — Direct links to IR page, earnings, SEC filings, press releases
- **AI Research Assistant** — Powered by your choice of model: GPT-4o, Claude, Llama, Mixtral, and more

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 |
| UI Components | Custom shadcn/ui-compatible |
| Charts | Recharts |
| AI | Vercel AI SDK — OpenAI, Anthropic, Groq |
| Database | Prisma + SQLite (dev) / PostgreSQL (prod) |
| Data Fetching | SWR (client) + Next.js fetch caching (server) |

## Getting Started

### 1. Clone and install

```bash
git clone <repo-url>
cd StockApp
npm install
```

### 2. Configure environment

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your API keys:

**Stock Data** — pick one provider:
- [Alpha Vantage](https://www.alphavantage.co/support/#api-key) (free tier available, fully implemented)
- [Polygon.io](https://polygon.io/dashboard/api-keys) (stub — needs implementation)
- [Finnhub](https://finnhub.io/dashboard) (stub — needs implementation)

**AI Providers** — add at least one:
- [OpenAI](https://platform.openai.com/api-keys) — GPT-4o, GPT-4o Mini
- [Anthropic](https://console.anthropic.com/settings/keys) — Claude Opus, Sonnet, Haiku
- [Groq](https://console.groq.com/keys) — Llama 3.1, Mixtral (free tier)

### 3. Set up the database

```bash
npm run db:migrate
```

This creates `prisma/dev.db` (SQLite). No setup required for local development.

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/          # Main app layout (sidebar + topnav)
│   │   ├── search/           # Stock search page
│   │   ├── stock/[ticker]/   # Stock detail page
│   │   ├── watchlist/        # Watchlist management
│   │   └── ai/               # AI chat page
│   └── api/
│       ├── stock/            # Stock data endpoints
│       ├── watchlist/        # Watchlist CRUD
│       └── ai/chat/          # Multi-LLM streaming endpoint
├── components/
│   ├── ui/                   # Primitive components
│   ├── layout/               # Sidebar, TopNav, ThemeProvider
│   ├── stock/                # Stock-specific components
│   ├── watchlist/            # Watchlist components
│   └── ai/                   # AI chat components
├── lib/
│   ├── stock-provider/       # Stock data abstraction layer
│   ├── ai/                   # AI provider registry + system prompt
│   ├── prisma.ts             # Database client
│   └── utils.ts              # Formatting utilities
├── hooks/                    # SWR-based data hooks
└── types/                    # TypeScript type definitions
```

## Adding a Stock Data Provider

The app uses an abstraction layer so providers are swappable without touching components:

1. Implement the `StockProvider` interface from `src/lib/stock-provider/types.ts`
2. Add your class in `src/lib/stock-provider/<name>.ts`
3. Register it in `src/lib/stock-provider/index.ts`
4. Set `STOCK_DATA_PROVIDER=<name>` in your `.env.local`

## Adding an AI Model

1. Open `src/lib/ai/providers.ts`
2. Import the provider SDK and add to `MODEL_REGISTRY`
3. Add a display entry to `MODEL_OPTIONS`

The model becomes available in the AI panel's model selector immediately.

## Production Deployment

### Switch to PostgreSQL

```env
DATABASE_URL="postgresql://user:password@host:5432/stockapp"
```

Then run `npm run db:migrate` to apply migrations to your Postgres instance.

### Deploy to Vercel

```bash
vercel deploy
```

Set all environment variables from `.env.example` in your Vercel project settings.

## AI Agents

This project is set up to work with:
- **Claude Code** — see `CLAUDE.md` for context and commands
- **Cursor** — see `.cursorrules` for conventions and structure

## Disclaimer

This application is for informational and educational purposes only. Nothing in this app constitutes financial advice. Always consult a qualified financial advisor before making investment decisions.
