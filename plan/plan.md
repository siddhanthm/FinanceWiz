# StockApp — Improvement Plan

## Priority 1 — Critical (Breaks Core Flows)

### 1. Rate Limit Visibility
**Problem**: Alpha Vantage free tier allows 25 req/day. A single stock page makes 2 requests (quote + overview), the watchlist fires one per ticker every 30s, and financials add 2 more. Users hit the limit within minutes and see silent `$0.00` or `—` everywhere.

**Fix**:
- Propagate rate-limit errors from `alpha-vantage.ts` up to the UI as a distinct error type
- Show a banner/toast when rate limit is hit: "Data unavailable — API limit reached"
- Disable `refreshInterval` on watchlist rows or increase it to 5 min
- Consider a single `/api/watchlist/[id]/quotes` endpoint that batches all tickers in one pass instead of N parallel calls

**Files**: `src/lib/stock-provider/alpha-vantage.ts`, `src/components/watchlist/WatchlistTable.tsx`, `src/hooks/useStockQuote.ts`

---

### 2. Silent Mutation Failures in Watchlist
**Problem**: `deleteWatchlist()` and `removeTicker()` in `useWatchlist.ts` fire fetch calls with no status check. If the server returns a 500 or 404, the UI re-fetches and may show stale or inconsistent state with no feedback to the user.

**Fix**:
- Check `response.ok` and throw on failure in all mutating functions
- Add error state + toast notifications for failed add/remove/delete operations
- Wrap `toggleWatchlist` in `AddToWatchlistButton` with try/catch and show an error state

**Files**: `src/hooks/useWatchlist.ts`, `src/components/stock/AddToWatchlistButton.tsx`, `src/components/watchlist/CreateWatchlistDialog.tsx`

---

### 3. Search Error State
**Problem**: `SearchBar` uses the `error` field from `useStockSearch` but never renders it. When the search API fails (rate limit, 502), users see "No results found" instead of a failure message.

**Fix**:
- Check `error` in `SearchBar` and render a distinct "Search unavailable — try again" message
- Distinguish between empty results and failed requests

**Files**: `src/components/stock/SearchBar.tsx`, `src/hooks/useStockSearch.ts`

---

## Priority 2 — Important (UX Quality)

### 4. Watchlist Quote Batching
**Problem**: An 8-ticker watchlist creates 8 independent SWR subscriptions each refreshing every 30s = 240+ requests/day on Alpha Vantage's 25 req/day free tier.

**Fix**:
- Add a `/api/watchlist/[id]/quotes` route that fetches all tickers in parallel server-side and returns a map of `{ [ticker]: StockQuote }`
- Replace per-row `useSWR` calls with a single hook in `WatchlistTable`

**Files**: `src/app/api/watchlist/[id]/quotes/route.ts` (new), `src/components/watchlist/WatchlistTable.tsx`

---

### 5. Financial Chart Data Limiting
**Problem**: `toRevenuePeriods()` returns all available annual/quarterly data from Alpha Vantage — up to 20+ years for large companies. The chart renders all of it, making recent trends hard to read.

**Fix**:
- Limit annual data to last 10 years, quarterly data to last 12 quarters
- Add a "Show all" toggle if users want the full history

**Files**: `src/lib/stock-provider/alpha-vantage.ts`, `src/components/stock/FinancialChart.tsx`

---

### 6. Price Chart `keepPreviousData`
**Problem**: When the user switches chart ranges (1W → 1Y), the old chart disappears while the new request is in flight, causing a flash of loading skeleton.

**Fix**:
- Add `keepPreviousData: true` to the SWR call in `PriceChartContainer` so the previous range's data stays visible until new data arrives

**Files**: `src/components/stock/PriceChartContainer.tsx`

---

### 7. `CreateWatchlistDialog` Error Handling
**Problem**: The `catch` block in `handleSubmit` is empty — if `createWatchlist` throws, the dialog closes silently with no user feedback.

**Fix**:
- Add error state to the dialog, display inline error message on failure
- Keep the dialog open on error so the user can retry

**Files**: `src/components/watchlist/CreateWatchlistDialog.tsx`

---

## Priority 3 — Code Quality

### 8. Replace Unsafe `as` Casts with Zod Validation
**Problem**: All Alpha Vantage API responses are cast with `as` and no runtime validation. If the API shape changes, the app crashes silently with confusing `NaN` or undefined errors.

**Fix**:
- Define Zod schemas for Alpha Vantage response shapes (GLOBAL_QUOTE, OVERVIEW, INCOME_STATEMENT, CASH_FLOW)
- Use `schema.safeParse()` and surface parse errors clearly

**Files**: `src/lib/stock-provider/alpha-vantage.ts`

---

### 9. Specific Error Codes from API Routes
**Problem**: All API routes return the same `{ error: "Failed to fetch X" }` with 502. The client can't distinguish rate limits, invalid tickers, or upstream outages.

**Fix**:
- Return `429` for rate-limit errors, `404` for unknown tickers, `502` for upstream failures
- Include a machine-readable `code` field (e.g. `"RATE_LIMITED"`, `"NOT_FOUND"`) so the UI can respond appropriately

**Files**: `src/app/api/stock/[ticker]/quote/route.ts`, `src/app/api/stock/[ticker]/chart/route.ts`, `src/app/api/stock/search/route.ts`

---

### 10. Remove Dead AI Code
**Problem**: The `/ai` page, `/api/ai/chat` route, and AI provider registry are all in the codebase but the UI entry point has been removed. The `o1-mini` model is also registered but never exposed in `MODEL_OPTIONS`.

**Fix**:
- Either delete `src/app/(dashboard)/ai/`, `src/app/api/ai/`, and `src/lib/ai/` entirely, or add a `// TODO: re-enable` comment clearly marking it as intentionally dormant
- Remove `o1-mini` from `MODEL_REGISTRY` if the AI section stays hidden

**Files**: `src/lib/ai/providers.ts`, `src/app/(dashboard)/ai/`, `src/app/api/ai/`
