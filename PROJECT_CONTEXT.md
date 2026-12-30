# FileSure — Final verification

Next.js App Router, strict TypeScript, Tailwind v4, local Geist and Lucide. Run npm ci, npm run dev, npm run typecheck or npm run build (includes data preparation). Vercel defaults; no secrets or backend.

- src/app/layout.tsx mounts shared responsive navigation. Home renders the count and suggestions on the server; HomeSearch uses the shared CompanySearch control and shows four recent submissions.
- npm run data:prepare uses Papa Parse on companies.csv (fallback companies(1).csv) and writes src/lib/companies.json only after validation. Import companies, Company and getCompany from src/lib/companies.ts. Strings: company_number (CIN), name, old_name (empty allowed), state, incorporated (ISO date), status. Number: paid_up_capital_inr (whole rupees). 600 unique CINs; 510 empty old_name values.
- src/app/globals.css: white canvas, surface #F7F7F8, line #E5E7EB, ink #171717, muted #6B7280, accent #2563EB, success #15803D, warning #A16207, danger #B91C1C. 8px spacing, 10–12px radii, 224px sidebar from 768px.

## Phase 02 — complete

- src/lib/indexed-companies.ts shares one createSearch index from src/lib/search.ts: deduplicated CIN map, normalized current/former names and a Fuse.js vocabulary. NFKC, lowercase, punctuation and whitespace folding, dotted initials, Pvt → Private and Ltd → Limited. Preserve India and other meaningful words; distinguish public and private suffixes.
- Ranking: exact CIN → exact registered name → exact former name → normalized current or former name → prefix → partial tokens or initials → fuzzy matches. Whole corrected phrases and matching legal-suffix spelling win fuzzy ties before position, field, name and CIN. Each CIN appears once.

Fuse.js searches the shared token vocabulary (threshold 0.36, location ignored). A lookup handles adjacent swaps, including short words. Score and length checks limit corrections; three-letter fragments need another known company word, and six-letter two-edit matches need context or matching endpoints. Exact CIN submissions never use fuzzy matching. Ambiguous names can identify multiple companies; check the CIN.

### Search accuracy audit

Run `node scripts/accuracy.mjs` with Node 24 to regenerate [the per-query report](SEARCH_AUDIT.md). The fixed suite covers 40 companies. Of 450 positive queries, 444 ranked first (98.67%) and all 450 ranked in the top three. All 12 negatives returned no matches. All 462 cases passed their rank and autocomplete checks, up from 423 before tuning. Six former-name queries or variants ranked second or third because the name also belongs to current companies. These are controlled dataset variants, not a real-world accuracy estimate.
- src/components/company-search.tsx: shared combobox, 175 ms debounce, six options, keyboard selection opens details. src/app/search/results.tsx: URL q, repeated status/state, inclusive from/to years and min/max rupees, sort and page. OR within categories, AND across; seven sort modes, 15 more per page. CompanyCard renders original data and match reason. Mobile filters collapse. Loading, empty, invalid CIN, filtered-out and error states provided.
- src/lib/storage.ts: filesure:saved stores CIN strings; filesure:history stores up to 50 unique {query,timestamp} entries (epoch ms; legacy strings read as timestamp 0). Only submissions are recorded.
- Verification: npm test (Node 24) 21/21 passed including all 600 CINs. TypeScript and production build passed. No lint script configured. Browser tested keyboard selection, details/back, URL filters, sorting, load more, bookmarks, history, and overflow at 320–1440px.
## Phase 03 — complete

- /company/[companyNumber] uses async Next.js params, getCompany and route-local notFound. Direct links default to /search. Cards and autocomplete carry only an encoded search query string; return links rebuild the fixed internal search path, preserving filters, sorting and page.
- src/lib/format.ts shares initials, Indian UTC dates, exact INR and compact lakh/crore formatting, plus companyHref. CompanyStatus and BookmarkButton are shared with results; filesure:saved synchronizes via same-window and storage events. CopyButton copies CIN or current link and announces success/failure.
- Profile shows all seven fields, conditional former name, three summaries and source disclosure. Compared against both JPG references and inspected desktop/mobile captures. Verified direct access, reload, missing former name, invalid CIN, clipboard confirmations, save/remove, persistence, search return and no overflow at 320/375/768/1366px.
- npm test: 21/21 passed. TypeScript and production build passed; no lint script configured.

## Phase 04 — complete

- Global project branding: public/logo.jpg is the unchanged user-supplied artwork, not an official corporate mark. public/mark.svg embeds the original JPEG in a tighter square viewport for Next Image, favicon and app metadata. Both staged in Git. Expanded sidebar 40px, collapsed/mobile 32px. Brand tokens #154B98, #08BFE1, #10A573; use sparingly.
- /saved uses the existing filesure:saved CIN array in reverse insertion order, deduplicated by Set. Resolve through getCompany after hydration; skip stale IDs without deleting them. Listen for storage and filesure-saved. Shared CompanyCard and BookmarkButton support removal feedback and details links.
- Inspected all three Saved JPGs: compact neutral metadata blocks, aligned card footers, responsive 1–3 columns and list view, search by current/former name, CIN or state, five sort options, distinct empty/no-match states.
- Verified production browser flows on an isolated local port: save from results/details, reload, search, sort, grid/list, removal, details, mobile navigation and no overflow at 320–1440px. Compared desktop/mobile screenshots. Verified logo, home link, collapse and favicon metadata. npm test 21/21, TypeScript and production build passed. No lint script configured.
## Phase 05 — complete

- /history uses the Phase 04 shell and logo. The supplied 5Search History.jpg informed the aligned three-column table, light separators and compact toolbar. Mobile rows stack, retaining both actions. No invented counts, metrics or cloud sync.
- src/lib/storage.ts retains filesure:history: newest-first, 50 unique trimmed case-insensitive queries, timestamp in epoch ms and optional allowlisted filters/sort from explicit submission. Legacy strings have unknown dates. Replay rebuilds a fixed /search URL and updates recency. Home and History subscribe via src/components/use-history.ts (storage and filesure-history events).
- Local query and calendar-day filters do not record activity. Includes local times, deletion feedback, native confirmation dialog, empty states and privacy disclosure. Clearing affects only history.
- Verified production browser submission, replay, deduplication, reload, date windows, filtering, deletion, cancel/clear, bookmark isolation, Home sync and overflow at 320–1440px. Compared desktop/mobile screenshots. npm test 21/21, typecheck and production build passed. No lint script configured.
- All five screens implemented. Deployed on Vercel Hobby. See the release notes below.

## Final verification and release

- System-first type with Geist fallback, neutral sidebar, compact controls and visible focus. Cmd/Ctrl+K focuses an available search input. Home centers a concise prompt; results use separators; the profile combines key facts in one strip; saved cards have flat metadata; history uses compact table rows. Reduced motion supported.
- Inspected all ten JPG references and the project logo, plus before/after screenshots. All five routes checked locally at 1440, 1280, 768 and 390px. Production browser checks covered journeys A–H, persistence, filters, mobile navigation, keyboard suggestions and copy confirmation.
- 600 unique CINs; 90 former names, 510 empty former names; all dates and capital values parsed. Status totals: 339 Active, 85 Strike Off, 85 Under Liquidation, 91 Amalgamated. 25 Node tests, typecheck and production build passed. No lint script configured.
- Local production smoke test passed across all five screens, including fuzzy autocomplete, combined filters, pagination, bookmarks, history, mobile and favicon. Private repository https://github.com/SachinBallari/filesure-company-search (master) connected to Vercel. Public production https://filesure-company-search-snowy-one.vercel.app verified across all five screens, filtered typo search, former names, CIN, refresh, persistent saved/history, mobile and assets.

## Permanent visual direction — all remaining phases

Use the supplied references as the primary layout inspiration, not a generic SaaS dashboard. The requested WebP files are absent; matching JPGs are in the project root. Use these actual files:

| Screen | Requested references | Workspace files |
| --- | --- | --- |
| Home | 1ahome.webp, 1cHome.webp | 1ahome.jpg, 1cHome.jpg |
| Search and filters | 2SerchandFilter.webp | 2SerchandFilter.jpg |
| Company details | 3Company Details.webp, 3bCompany Details.webp | 3Company Details.jpg, 3bCompany Details.jpg |
| Saved companies | 4aSaved Companies.webp, 4bSaved Companies.webp, 4cSaved Companies.webp | 4aSaved Companies.jpg, 4bSaved Companies.jpg, 4cSaved Companies.jpg |
| Search history | 5Search History.webp | 5Search History.jpg |

1. Before implementing each screen, locate and visually inspect every mapped reference. Report any inaccessible file by name; never claim an inspection that did not occur.
2. Adapt composition, component placement, card proportions, hierarchy, whitespace, alignment and density to real FileSure company data. Prioritize function. Do not copy unrelated content, branding, job listings, photos, decoration or features.
3. Keep the minimalist design tokens above: white and neutral gray surfaces, black primary actions, restrained accents, Geist or Inter, Lucide outlines, subtle borders, consistent spacing and radii, clear hierarchy, accessible interactions and responsive layouts.
4. Before marking a screen complete, compare the rendered screen with its references. Inspect desktop and mobile screenshots when browser screenshot tools are available. Report verification limitations honestly.
5. Preserve finished screens. Make targeted refinements only where needed, within the original three-hour deadline and usage budget. Retain this section across phase updates.
