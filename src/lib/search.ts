import Fuse from "fuse.js";
import type { Company } from "./companies";

export function normalize(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\b(?:[a-z]\.){2,}[a-z]?/g, (initials) => initials.replaceAll(".", ""))
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\bpvtltd\b/g, "private limited")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited");
}

export const explanations = [
  "Exact CIN match",
  "Exact name match",
  "Exact name match",
  "Former name match",
  "Name match",
  "Name match",
  "Former name match",
  "Similar name",
] as const;
const matchTypes = [
  "cin",
  "exact",
  "normalized",
  "former",
  "prefix",
  "partial",
  "formerPartial",
  "fuzzy",
] as const;
export type Result = {
  matchType: (typeof matchTypes)[number];
  company: Company;
  field: "name" | "old_name" | "company_number";
  rank: number;
  score: number;
};

export function isCin(value: string) {
  return /^[a-z]?\d{2}/i.test(value.replace(/[^a-z0-9]/gi, "")) || /\d{4}[a-z]{3}\d/i.test(value);
}

function partial(name: string, tokens: string[]) {
  const words = name.split(" ");
  // A public Limited suffix must not silently become Private Limited.
  if (
    tokens.length > 1 &&
    tokens.at(-1) === "limited" &&
    tokens.at(-2) !== "private" &&
    name.endsWith(" private limited")
  )
    return false;
  return tokens.every((t) => words.some((w) => (t.length <= 2 ? w.startsWith(t) : w.includes(t))));
}

function initials(name: string, query: string) {
  const words = name.split(" ");
  const acronym = words.map((w) => w[0]).join("");
  const base = name
    .replace(/ (private )?limited$/, "")
    .split(" ")
    .map((w) => w[0])
    .join("");
  return query.length >= 2 && (query === acronym || query === base);
}

export function createSearch(records: readonly Company[]) {
  const rows = Array.from(new Map(records.map((c) => [c.company_number, c])).values(), (company) => ({
    company,
    current: normalize(company.name),
    former: normalize(company.old_name),
  }));
  const vocabulary = [
    ...new Set(rows.flatMap((r) => [r.current, r.former].flatMap((n) => n.split(" ")))),
  ].filter(Boolean);
  const fuse = new Fuse(vocabulary, { includeScore: true, ignoreLocation: true, threshold: 0.36 });
  const words = new Set(vocabulary);
  // Fuse counts a swap as two edits, excluding short words like "Agro".
  const swaps = new Map<string, string>();
  for (const word of vocabulary) {
    for (let i = 1; i < word.length; i++) {
      const swapped = word.slice(0, i - 1) + word[i] + word[i - 1] + word.slice(i + 1);
      swaps.set(swapped, word);
    }
  }
  const byCin = new Map(rows.map((row) => [row.company.company_number, row]));

  function corrections(tokens: string[], loose = false) {
    return tokens.map((token) => {
      if (words.has(token) || token.length > 32) return token;
      const swapped = swaps.get(token);
      if (swapped) return swapped;
      // Permit a missing letter in a short sector only alongside a company word.
      const context = tokens.some(t => t !== token && words.has(t) && !["private", "limited", "india"].includes(t));
      if (token.length < 4 && !(token.length === 3 && context)) return token;
      const twoEdits = loose || token.length >= 6;
      const hit = fuse
        .search(token)
        .find(
          ({ item, score = 1 }) =>
            Math.abs(item.length - token.length) <= 2 &&
            score * token.length <= (twoEdits ? 2.01 : 1.01) &&
            (score <= 0.29 || loose || context ||
              (token.length === 6 && token[0] === item[0] && token.at(-1) === item.at(-1))),
        );
      return hit?.item ?? token;
    });
  }

  function search(value: string, preview = false): Result[] {
    const raw = value.trim().toLowerCase();
    const query = normalize(raw);
    if (!query) return [];
    const cin = raw.replace(/[^a-z0-9]/g, "").toUpperCase();
    if (isCin(raw) || /^[ul]\d$/i.test(cin)) {
      const exact = byCin.get(cin);
      const hits = exact
        ? [exact]
        : preview
          ? rows.filter((r) => r.company.company_number.startsWith(cin))
          : [];
      return hits.map(({ company }) => ({
        company,
        field: "company_number",
        matchType: "cin",
        rank: 0,
        score: 0,
      }));
    }
    const tokens = query.split(" ");

    const corrected = corrections(tokens);
    const correctedQuery = corrected.join(" ");
    const fuzzy = correctedQuery !== query;
    const results: Result[] = [];
    const abbreviated = /\b(?:pvt|ltd)\b/.test(raw);
    const priority = (hit: Result) =>
      hit.rank === 3 && hit.company.old_name.toLowerCase() === raw ? 1.5 : hit.rank;
    for (const { company, current, former } of rows) {
      let rank: number;
      let field: Result["field"] = "name";
      if (company.name.toLowerCase() === raw) rank = 1;
      else if (former && company.old_name.toLowerCase() === raw) {
        rank = 3;
        field = "old_name";
      } else if (current === query) rank = 2;
      else if (former === query) {
        rank = 3;
        field = "old_name";
      } else if (current.startsWith(query)) rank = 4;
      else if (partial(current, tokens) || initials(current, query)) rank = 5;
      else if (former && (partial(former, tokens) || initials(former, query))) {
        rank = 6;
        field = "old_name";
      } else if (fuzzy && former === correctedQuery && current !== correctedQuery) {
        rank = 7;
        field = "old_name";
      } else if (fuzzy && partial(current, corrected)) rank = 7;
      else if (fuzzy && former && partial(former, corrected)) {
        rank = 7;
        field = "old_name";
      } else continue;
      const name = field === "name" ? current : former;
      const position = name.indexOf(rank === 7 ? correctedQuery : query);
      // Prefer whole corrected phrases over token overlap, then preserve suffix spelling.
      const full = rank === 7 && name === correctedQuery;
      const sameStyle = abbreviated === /\b(?:pvt|ltd)\b/i.test(company[field]);
      results.push({
        company,
        field,
        rank,
        matchType: matchTypes[rank],
        score: full ? (sameStyle ? -2 : -1) : position < 0 ? 100 : position,
      });
    }
    return results.sort(
      (a, b) =>
        priority(a) - priority(b) ||
        a.score - b.score ||
        Number(a.field === "old_name") - Number(b.field === "old_name") ||
        compareNames(a, b),
    );
  }

  function suggest(value: string) {
    if (isCin(value)) return;
    const query = normalize(value);
    const candidate = corrections(query.split(" "), true).join(" ");
    if (candidate === query) return;
    const hit = rows.some(({ current, former }) =>
      [current, former].some((name) => (" " + name + " ").includes(" " + candidate + " ")),
    );
    if (hit)
      return candidate
        .split(" ")
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(" ");
  }
  return { search, suggest };
}

function compareNames(a: Result, b: Result) {
  return (
    a.company.name.localeCompare(b.company.name, "en") ||
    a.company.company_number.localeCompare(b.company.company_number, "en")
  );
}

export const sorts = {
  relevance: "Relevance",
  az: "Name A–Z",
  za: "Name Z–A",
  newest: "Newest first",
  oldest: "Oldest first",
  high: "Highest capital",
  low: "Lowest capital",
};
export const bounds = { from: "Year from", to: "Year to", min: "Capital from", max: "Capital to" };

export function refine(results: Result[], params: URLSearchParams) {
  const statuses = params.getAll("status"),
    states = params.getAll("state");
  const sort = params.get("sort");
  const limits = Object.keys(bounds).map((key) => {
    const value = params.get(key);
    return value && /^\d+$/.test(value) ? Number(value) : null;
  });
  const filtered = results.filter(({ company: c }) => {
    const year = Number(c.incorporated?.slice(0, 4)),
      capital = c.paid_up_capital_inr;
    const [from, to, min, max] = limits;
    return (
      (!statuses.length || statuses.includes(c.status)) &&
      (!states.length || states.includes(c.state)) &&
      (from === null || year >= from) &&
      (to === null || year <= to) &&
      (min === null || capital >= min) &&
      (max === null || capital <= max)
    );
  });
  if (sort === "az" || sort === "za")
    return filtered.sort((a, b) => compareNames(a, b) * (sort === "az" ? 1 : -1));
  if (!["newest", "oldest", "high", "low"].includes(sort ?? "")) return filtered;
  const value = (c: Company) =>
    sort === "high" || sort === "low" ? c.paid_up_capital_inr : Date.parse(c.incorporated);
  return filtered.sort((a, b) => {
    const x = value(a.company),
      y = value(b.company);
    if (!Number.isFinite(x) || !Number.isFinite(y))
      return Number(Number.isFinite(y)) - Number(Number.isFinite(x));
    return (x - y) * (sort === "high" || sort === "newest" ? -1 : 1) || compareNames(a, b);
  });
}
