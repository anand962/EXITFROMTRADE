# RetireFromTrades

Phase 1 website for **retirefromtrades.com**: content and calculators that help US HVAC, plumbing and roofing owners
($1M to $15M revenue) understand what their business is worth, how sellable it is, and how to exit or retire.

Built from the "RetireFromTrades: Plan and Prompt Pack" doc.

## What is in Phase 1

| Section | Routes |
| --- | --- |
| Home | `/` |
| Trade hubs (x3) | `/hvac`, `/plumbing`, `/roofing` |
| Valuation calculator (per trade) | `/[trade]/valuation` |
| Value driver pages (per trade) | `/[trade]/value-drivers/[driver]` |
| Buyer landscape (per trade) | `/[trade]/buyers` |
| State pages (trade x 10 launch states) | `/[trade]/[state]`, e.g. `/hvac/texas` |
| Exit guides (shared core + trade callouts) | `/guides`, `/guides/[slug]` |
| Retirement guides | `/retirement` |
| Readiness tools | `/tools/exit-readiness`, `/tools/owner-dependence`, `/tools/add-back-finder`, `/tools/after-tax-proceeds`, `/tools/retirement-gap` |
| Glossary and trust pages | `/glossary`, `/methodology`, `/about`, `/disclaimer` |

Not in Phase 1: logged-in dashboards and progress tracking.

## How the valuation works

Deterministic math, AI only for explanation (design principle from the plan):

1. **Base questions** (revenue x3, profit, owner pay, add-backs, state, metro, years, employees).
2. **Trade branch**: Tier B questions in `lib/trades.ts`, worded per trade. Each option carries a multiple adjustment
   and readiness contribution.
3. **Adaptive follow-ups**: Tier C questions with explicit trigger rules (`when`), only asked when they apply, max 8.
4. **Engine** (`lib/valuation.ts`): SDE or adjusted EBITDA by size, base multiple by trade and size band, capped
   driver adjustments, capped geography adjustment, confidence-widened range.
5. **Report**: low / likely / high, top drivers up and down, readiness score, five fixes ranked by impact, value gap.

`/api/explain` recomputes the result server-side and, if `ANTHROPIC_API_KEY` is set, asks Claude to explain it in plain
English. Without a key it returns a template explanation. The model never sets or changes a number.

> **The multiples, adjustments, state adjustments and tax rates are placeholder estimates.** Replace them with the
> output of Prompt 3 (methodology spec) and real comps data before launch. They live in `lib/trades.ts` and
> `lib/states.ts`; `/methodology` renders straight from them, so it stays in sync.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # engine and tool math tests
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` to set:

- `ANTHROPIC_API_KEY` (optional): enables AI explanations on the report.
- `LEAD_WEBHOOK_URL` (needed for production lead capture): the "email me this report" form POSTs JSON here. Without it
  leads are only logged.
- `NEXT_PUBLIC_SITE_URL`: used for the sitemap and canonical URLs.

## Before launch

- Calibrate multiples and adjustments (Prompts 1 to 3) and review licensing and tax notes per state.
- Connect `LEAD_WEBHOOK_URL` to a CRM or email service and send the report email.
- Add rate limiting to `/api/explain` if AI explanations are enabled.
- Legal review of the disclaimer and any referral-fee model (see the monetization section of the plan).
