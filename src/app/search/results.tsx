"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { companies } from "../../lib/companies";
import { index } from "../../lib/indexed-companies";
import { bounds, isCin, normalize, refine, sorts } from "../../lib/search";
import { recordSearch } from "../../lib/storage";
import CompanySearch from "../../components/company-search";
import CompanyCard from "../../components/company-card";

const options = {
  status: [...new Set(companies.map((c) => c.status))].sort(),
  state: [...new Set(companies.map((c) => c.state))].sort(),
};
const years = [...new Set(companies.map((c) => c.incorporated.slice(0, 4)))].sort();
const capital = companies.map((c) => c.paid_up_capital_inr);
const filterKeys = ["state", "status", ...Object.keys(bounds)];
const fieldStyle = "w-full min-w-0 rounded-[10px] border border-gray-300 bg-white px-2 py-2 text-sm";
const button = "rounded-[10px] border border-line px-3 py-2 text-sm font-medium hover:bg-surface";

export default function Results() {
  const url = useSearchParams();
  // Controlled inputs need a synchronous snapshot; Next transitions URL updates.
  const [snapshot, setSnapshot] = useState(url.toString());
  useEffect(() => {
    setSnapshot(window.location.search.slice(1));
  }, [url]);
  const params = new URLSearchParams(snapshot);
  const query = params.get("q")?.trim() ?? "";
  const [expanded, setExpanded] = useState(false);
  const matches = useMemo(() => index.search(query), [query]);

  const filtered = refine(matches, params);
  const filters = [...params].filter(([key, value]) => filterKeys.includes(key) && value);
  const count = Math.min(filtered.length, 15 * Math.max(1, Number.parseInt(params.get("page") ?? "") || 1));
  const suggestion = !matches.length && query ? index.suggest(query) : undefined;

  function update(change: (p: URLSearchParams) => void, replace = false, more = false) {
    const p = new URLSearchParams(window.location.search);
    if (!more) p.delete("page");
    change(p);
    setSnapshot(p.toString());
    const href = "/search" + (p.size ? "?" + p.toString() : "");
    if (replace) window.history.replaceState(null, "", href);
    else window.history.pushState(null, "", href);
  }
  function search(term: string) {
    recordSearch(term, window.location.search);
    update((p) => p.set("q", term));
    setExpanded(false);
  }
  function reset() {
    update((p) => filterKeys.forEach((k) => p.delete(k)));
  }
  function toggle(key: string, value: string) {
    update((p) => (p.getAll(key).includes(value) ? p.delete(key, value) : p.append(key, value)));
  }
  function range(key: string, value: string) {
    update((p) => (value ? p.set(key, value) : p.delete(key)), key === "min" || key === "max");
  }

  return (
    <>
      <CompanySearch key={query} initial={query} onSearch={search} />
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[224px_minmax(0,1fr)] xl:gap-8">
        <aside className="min-w-0 rounded-xl border border-line p-4 text-sm lg:rounded-none lg:border-0 lg:border-r lg:py-1 lg:pr-5 lg:pl-0">
          <div className="flex items-center justify-between">
            <button
              className="flex items-center gap-2 font-semibold lg:hidden"
              aria-expanded={expanded}
              aria-controls="filters"
              onClick={() => setExpanded(!expanded)}
            >
              <SlidersHorizontal size={16} />
              Filters{filters.length ? " (" + filters.length + ")" : ""}
            </button>
            <h2 className="hidden items-center gap-2 font-semibold lg:flex">
              <SlidersHorizontal size={16} />
              Filters
            </h2>
            {!!filters.length && (
              <button className="text-xs text-accent hover:underline" onClick={reset}>
                Clear all
              </button>
            )}
          </div>
          <div id="filters" className={(expanded ? "block" : "hidden") + " lg:block"}>
            {(["status", "state"] as const).map((key) => (
              <fieldset key={key} className="mt-5 min-w-0">
                <legend className="mb-2 w-full border-t border-line pt-4 font-medium">
                  {key === "status" ? "Company status" : "State"}
                </legend>
                <div className="max-h-44 overflow-auto px-1">
                  {options[key].map((value) => (
                    <label
                      key={value}
                      className="flex cursor-pointer items-center gap-2 py-1.5 text-gray-700"
                    >
                      <input
                        type="checkbox"
                        className="size-4 accent-ink"
                        checked={params.getAll(key).includes(value)}
                        onChange={() => toggle(key, value)}
                      />
                      {value}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <fieldset className="mt-5 min-w-0">
              <legend className="mb-3 w-full border-t border-line pt-4 font-medium">
                Incorporation year
              </legend>
              <div className="flex gap-2">
                {(["from", "to"] as const).map((k) => (
                  <select
                    className={fieldStyle}
                    key={k}
                    aria-label={bounds[k]}
                    value={params.get(k) ?? ""}
                    onChange={(e) => range(k, e.target.value)}
                  >
                    <option value="">{k === "from" ? "From" : "To"}</option>
                    {years.map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-5 min-w-0">
              <legend className="mb-3 w-full border-t border-line pt-4 font-medium">
                Paid-up capital (₹)
              </legend>
              {(["min", "max"] as const).map((k) => (
                <label key={k} className="mb-2 block text-xs text-gray-600">
                  {k === "min" ? "Minimum" : "Maximum"}
                  <input
                    className={fieldStyle + " mt-1 text-ink"}
                    inputMode="numeric"
                    aria-label={bounds[k]}
                    placeholder={String(k === "min" ? Math.min(...capital) : Math.max(...capital))}
                    value={params.get(k) ?? ""}
                    onChange={(e) => range(k, e.target.value.replace(/[^0-9]/g, ""))}
                  />
                </label>
              ))}
            </fieldset>
          </div>
        </aside>
        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm font-medium">
              {filtered.length} {filtered.length === 1 ? "company" : "companies"}
            </p>
            <label className="flex items-center gap-2 whitespace-nowrap text-sm text-muted">
              Sort by
              <select
                className={fieldStyle + " w-auto text-ink"}
                value={params.get("sort") ?? "relevance"}
                onChange={(e) =>
                  update((p) =>
                    e.target.value === "relevance" ? p.delete("sort") : p.set("sort", e.target.value),
                  )
                }
              >
                {Object.entries(sorts).map(([key, label]) => (
                  <option value={key} key={key}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {!!filters.length && (
            <div className="mb-4 flex flex-wrap gap-2">
              {filters.map(([key, value]) => (
                <button
                  key={key + value}
                  onClick={() => toggle(key, value)}
                  className="flex max-w-full items-center gap-2 rounded-[10px] bg-surface px-3 py-2 text-xs hover:bg-gray-200"
                >
                  <span className="sr-only">Remove </span>
                  <span className="break-all">
                    {Object.hasOwn(bounds, key) ? bounds[key as keyof typeof bounds] + ": " : ""}
                    {value}
                  </span>
                  <X size={14} />
                </button>
              ))}
            </div>
          )}
          <div className="divide-y divide-line border-y border-line">
            {filtered.slice(0, count).map((r) => (
              <CompanyCard key={r.company.company_number} result={r} search={snapshot} />
            ))}
          </div>
          {count < filtered.length && (
            <div className="mt-6 text-center">
              <button
                className={button}
                onClick={() => update((p) => p.set("page", String(count / 15 + 1)), false, true)}
              >
                Load more ({count} of {filtered.length})
              </button>
            </div>
          )}
          {!filtered.length && (
            <div className="rounded-xl border border-line px-5 py-16 text-center text-sm">
              <Search className="mx-auto mb-4 text-muted" size={24} />
              <h2 className="text-lg font-semibold">
                {!normalize(query)
                  ? "Start a company search"
                  : matches.length
                    ? "No companies match these filters"
                    : isCin(query)
                      ? "CIN not found"
                      : "No matching companies"}
              </h2>
              <p className="mt-2 mb-5 text-muted">
                {matches.length
                  ? "Remove a filter to see more results."
                  : isCin(query)
                    ? "Check the full 21-character identification number."
                    : "Enter a company name, former name or CIN."}
              </p>
              {suggestion && (
                <p className="mb-4">
                  Did you mean{" "}
                  <button className="text-accent hover:underline" onClick={() => search(suggestion)}>
                    {suggestion}
                  </button>
                  ?
                </p>
              )}
              {matches.length ? (
                <button className={button} onClick={reset}>
                  Reset filters
                </button>
              ) : (
                <button
                  className={button}
                  onClick={() => document.querySelector<HTMLInputElement>('input[name="q"]')?.select()}
                >
                  {query ? "Try another search" : "Enter a search"}
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  );
}

