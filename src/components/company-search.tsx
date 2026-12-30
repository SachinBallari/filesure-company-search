"use client";

import { ArrowRight, Search, X } from "lucide-react";
import { companyHref } from "../lib/format";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { index } from "../lib/indexed-companies";
import { normalize, type Result } from "../lib/search";

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = normalize(query)
    .split(" ")
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!parts.length) return text;
  // Normalization only permits alphanumeric tokens. React escapes all displayed text.
  return text.split(new RegExp("(" + parts.join("|") + ")", "ig")).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="bg-blue-100 text-inherit">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

export default function CompanySearch({
  initial = "",
  onSearch,
}: {
  initial?: string;
  onSearch: (term: string) => void;
}) {
  const router = useRouter();
  const list = useId();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initial);
  const [active, setActive] = useState(-1);
  const [editing, setEditing] = useState(false);
  const [items, setItems] = useState<Result[] | null>(null);
  const open = editing && items !== null;

  function close() {
    setEditing(false);
    setActive(-1);
    setItems(null);
  }

  useEffect(() => {
    if (!editing || normalize(query).replaceAll(" ", "").length < 2) return;
    const timer = setTimeout(() => setItems(index.search(query, true).slice(0, 6)), 175);
    return () => clearTimeout(timer);
  }, [editing, query]);

  useEffect(() => {
    if (active >= 0) document.getElementById(list + active)?.scrollIntoView({ block: "nearest" });
  }, [list, active]);

  function select(result: Result) {
    close();
    router.push(companyHref(result.company.company_number, window.location.pathname === "/search" ? window.location.search.slice(1) : ""));
  }

  return (
    <form
      role="search"
      className="relative mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:rounded-xl sm:border sm:border-gray-300 sm:p-1.5 sm:focus-within:border-accent sm:focus-within:ring-3 sm:focus-within:ring-blue-100"
      onSubmit={(event) => {
        event.preventDefault();
        if (!normalize(query)) return input.current?.focus();
        close();
        onSearch(query.trim());
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-gray-300 px-3 focus-within:border-accent sm:border-0">
        <Search size={21} className="text-muted" />
        <input
          ref={input}
          role="combobox"
          aria-label="Company name or CIN"
          name="q"
          autoComplete="off"
          enterKeyHint="search"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? list : undefined}
          aria-activedescendant={active >= 0 ? list + active : undefined}
          className="h-11 sm:h-10 min-w-0 flex-1 placeholder:text-muted focus-visible:outline-none"
          placeholder="Search by company name or CIN..."
          value={query}
          onBlur={close}
          onFocus={() => setEditing(true)}
          onClick={() => setEditing(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setEditing(true);
            setItems(null);
            setActive(-1);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape") {
              close();
              return;
            }
            if (!open || !items.length) {
              if (e.key === "ArrowDown") setEditing(true);
              return;
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive(
                e.key === "ArrowDown"
                  ? (active + 1) % items.length
                  : active <= 0
                    ? items.length - 1
                    : active - 1,
              );
            } else if (e.key === "Enter" && active >= 0) {
              e.preventDefault();
              select(items[active]);
            }
          }}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            className="rounded-lg p-2 text-muted hover:bg-surface"
            onClick={() => {
              close();
              setQuery("");
              input.current?.focus();
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>
      <button className="flex h-11 sm:h-10 items-center justify-center gap-3 rounded-lg bg-ink px-5 text-sm font-medium text-white hover:bg-neutral-700">
        Search <ArrowRight size={17} />
      </button>
      {open && (
        <div
          className="absolute inset-x-0 top-full z-20 mt-2 max-h-[45dvh] overflow-auto rounded-xl border border-line bg-white p-1 shadow-sm"
          onMouseDown={(e) => e.preventDefault()}
        >
          <ul id={list} role="listbox" aria-label="Company suggestions">
            {items.map(({ company: c, field }, i) => (
              <li
                key={c.company_number}
                id={list + i}
                role="option"
                aria-selected={i === active}
                onClick={() => select(items[i])}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm hover:bg-surface aria-selected:bg-blue-50"
              >
                <div className="font-medium">
                  <Highlight text={c.name} query={query} />
                </div>
                {field === "old_name" && (
                  <div>
                    Formerly <Highlight text={c.old_name} query={query} />
                  </div>
                )}
                <div className="text-xs text-gray-600">
                  <Highlight text={c.company_number} query={query} /> · {c.state}
                </div>
              </li>
            ))}
          </ul>
          {!items.length && (
            <p role="status" className="p-3 text-sm text-muted">
              No suggestions. Check the spelling or CIN.
            </p>
          )}
        </div>
      )}
    </form>
  );
}
