"use client";

import { ArrowUpRight, History } from "lucide-react";
import { useRouter } from "next/navigation";
import { useHistory } from "./use-history";
import CompanySearch from "./company-search";
import { recordSearch } from "../lib/storage";

export default function HomeSearch({ suggestions }: { suggestions: string[] }) {
  const recent = useHistory() ?? [];
  const router = useRouter();

  function search(term: string, filters?: string) {
    const href = recordSearch(term, filters);
    if (href) router.push(href);
  }

  return (
    <>
      <CompanySearch onSearch={search} />
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[13px]">
        <span className="mr-1 text-muted">Try searching</span>
        {suggestions.map((term) => (
          <button
            key={term}
            onClick={() => search(term)}
            className="rounded-lg bg-surface px-3 py-2 hover:bg-hover hover:text-accent"
          >
            {term}
          </button>
        ))}
      </div>
      <section className="mt-10 sm:mt-12">
        <h2 className="mb-4 flex items-center gap-2 text-base font-semibold tracking-tight">
          <History size={18} />
          Recent searches
        </h2>
        {recent.length ? (
          <ul className="divide-y divide-line border-y border-line">
            {recent.slice(0, 4).map(({query: term, filters}, index) => (
              <li key={index}>
                <button
                  onClick={() => search(term, filters)}
                  className="flex w-full items-center justify-between gap-4 p-3 text-left text-sm hover:bg-surface"
                >
                  <span className="truncate">{term}</span>
                  <ArrowUpRight size={16} className="text-muted" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-y border-line px-4 py-6 text-center text-sm">
            <p className="font-medium">No recent searches yet</p>
            <p className="mt-1 text-gray-600">Your searches will appear here on this device.</p>
          </div>
        )}
      </section>
    </>
  );
}

