# FileSure — Company Search

Find Indian companies even when you know only part of a name, a previous name, or a CIN. This internship project searches a supplied snapshot of 600 records, not a live company registry. Registration status is not a financial risk rating.

[Live application](https://filesure-company-search-snowy-one.vercel.app) · [GitHub repository (private)](https://github.com/SachinBallari/filesure-company-search)

Built with Next.js App Router, React, TypeScript, Tailwind CSS, Lucide, Fuse.js and Papa Parse. Hosted on Vercel.

## Run locally

Use Node.js 24 and npm. No database, account, environment variables or API keys are required.

```sh
npm ci
npm run data:prepare
npm run dev
```

Open http://localhost:3000. Run `npm test` for the Node test suite and `npm run typecheck` for strict TypeScript checks. Run `npm run build` (including CSV preparation), then `npm start` to serve the production build. No standalone lint script is configured.

## How to use it

- Start on Home. Type at least two meaningful characters for suggestions. Use ↑/↓ and Enter to open a suggestion, Escape to dismiss, or submit without a selection to see all matches. Cmd/Ctrl+K focuses the available search field.
- Try **Everline Foods Pvt Ltd** to find **Quillon Agro India Private Limited** by its former name. Try **Chandkia** for a typo or **U91543WB1991PTC100411** for an exact identifier.
- On Search, combine status and state selections with inclusive incorporation-year and paid-up capital ranges in rupees. Choices within a category use OR; categories use AND. Sort by relevance, name, incorporation date or capital. Load 15 more at a time. The URL retains search state.
- Open a profile to see the supplied fields, copy the CIN or link, or save the company. Saved companies supports local filtering, sorting and grid/list layouts. History supports date filtering, replay, individual deletion and confirmed clearing.

## Data and architecture

Next.js App Router and TypeScript power five routes under `src/app`: `/`, `/search`, `/company/[companyNumber]`, `/saved` and `/history`. The shared sidebar, search control, company cards and status indicators live in `src/components`. Tailwind CSS, Lucide and a system-first font stack keep controls compact. Search uses separated rows for comparisons; saved records use a grid; history uses a table with stacked mobile rows.

`scripts/prepare.mjs` parses the root CSV with Papa Parse, checks headers, record count, unique identifiers, dates, required fields and numeric capital, then writes `src/lib/companies.json`. The application accesses records through `src/lib/companies.ts`.

| Field | Meaning |
| --- | --- |
| company_number | Unique CIN string |
| name | Registered name, not necessarily unique |
| old_name | Former name or empty string |
| state | Registered state |
| incorporated | ISO date (YYYY-MM-DD) |
| status | Active, Strike Off, Amalgamated or Under Liquidation |
| paid_up_capital_inr | Whole rupees, numeric |

### Search behavior

At 600 rows a reusable in-memory index avoids network round trips and a separate search service. `src/lib/search.ts` retains original display values, normalizes Unicode, case, punctuation and whitespace, expands Pvt and Ltd, and supports initials. Public and private suffixes remain distinct. CIN submissions use exact lookup, not fuzzy matching.

Ranking: exact CIN → exact registered name → exact former name → normalized current or former name → prefix → partial tokens or initials → fuzzy matches. Whole corrected phrases and matching legal-suffix spelling win fuzzy ties before position, field, name and CIN. Each CIN appears once.

Fuse.js searches the shared token vocabulary (threshold 0.36, location ignored). A lookup handles adjacent swaps, including short words. Score and length checks limit corrections; three-letter fragments need another known company word, and six-letter two-edit matches need context or matching endpoints. Exact CIN submissions never use fuzzy matching. Ambiguous names can identify multiple companies; check the CIN.

### Search accuracy audit

Run `node scripts/accuracy.mjs` with Node 24 to regenerate [the per-query report](SEARCH_AUDIT.md). The fixed suite covers 40 companies. Of 450 positive queries, 444 ranked first (98.67%) and all 450 ranked in the top three. All 12 negatives returned no matches. All 462 cases passed their rank and autocomplete checks, up from 423 before tuning. Six former-name queries or variants ranked second or third because the name also belongs to current companies. These are controlled dataset variants, not a real-world accuracy estimate.

### Privacy and limits

The client downloads the dataset; a public deployment exposes these records. Search terms and filters may be present in shared links. Local storage holds an ordered set of CINs under `filesure:saved` and up to 50 unique explicit submissions under `filesure:history`, including timestamps and available filters. No account sync. Clearing browser data removes both collections; blocked storage prevents persistence.

For larger datasets, consider server-side indexing and pagination. Further work could add a browser regression suite and broader name normalization, evaluated against labeled examples.

## Deployment

Use the repository root, Next.js preset and `npm run build` on Vercel. Include the CSV, generated JSON and public assets. Only publish where redistribution of the supplied data and artwork is authorized.
