export type Entry = { query: string; timestamp: number; filters?: string };
const historyKey = "filesure:history";
const savedKey = "filesure:saved";

function read(key: string): unknown[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function searchFilters(raw = "") {
  const params = new URLSearchParams();
  for (const [key,value] of new URLSearchParams(raw)) {
    if (["state","status","from","to","min","max","sort"].includes(key)) params.append(key,value);
  }
  return params.toString();
}

export function historyEntries(): Entry[] {
  const entries: Entry[] = [];
  for (const item of read(historyKey)) {
    const row = typeof item === "string" ? {query:item} : item;
    if (!row || typeof row !== "object" || !("query" in row) || typeof row.query !== "string") continue;
    const query = row.query.trim();
    if (!query) continue;
    const time = "timestamp" in row ? row.timestamp : 0;
    const timestamp = typeof time === "number" && time > 0 && Number.isFinite(new Date(time).getTime()) ? time : 0;
    const filters = "filters" in row && typeof row.filters === "string" ? searchFilters(row.filters) : "";
    entries.push({query,timestamp,filters});
  }
  const seen = new Set<string>();
  return entries.sort((a,b)=>b.timestamp-a.timestamp).filter(({query})=>{
    const key = query.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0,50);
}

function writeHistory(entries: Entry[]) {
  try {
    if (entries.length) localStorage.setItem(historyKey, JSON.stringify(entries));
    else localStorage.removeItem(historyKey);
  } catch { return false; }
  if (typeof window !== "undefined") window.dispatchEvent(new Event("filesure-history"));
  return true;
}

export function deleteHistory(query?: string) {
  return writeHistory(query === undefined ? [] : historyEntries().filter(entry=>entry.query !== query));
}

export function recordSearch(value: string, rawFilters = "") {
  const query = value.trim();
  if (!query) return;
  const filters = searchFilters(rawFilters);
  const previous = historyEntries().filter(e => e.query.toLowerCase() !== query.toLowerCase());
  writeHistory([{query,timestamp:Date.now(),filters}, ...previous].slice(0,50));
  return "/search?q=" + encodeURIComponent(query) + (filters ? "&"+filters : "");
}

export function savedCompanies() {
  return new Set(read(savedKey).filter((id): id is string => typeof id === "string"));
}

export function toggleBookmark(id: string) {
  const saved = savedCompanies();
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  localStorage.setItem(savedKey, JSON.stringify([...saved]));
  return saved.has(id);
}

