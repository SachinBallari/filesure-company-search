"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Clock3, History, LockKeyhole, Search, Trash2, X } from "lucide-react";
import { useHistory } from "../../components/use-history";
import { deleteHistory, recordSearch } from "../../lib/storage";

function midnight(daysAgo: number) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.setHours(0,0,0,0);
}

function LastSearch({timestamp}: {timestamp:number}) {
  if (!timestamp) return <>Date unavailable</>;
  const date = new Date(timestamp);
  const day = timestamp >= midnight(0) && timestamp < midnight(-1) ? "Today" :
    timestamp >= midnight(1) && timestamp < midnight(0) ? "Yesterday" :
    date.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
  return <time dateTime={date.toISOString()} title={date.toLocaleString()}>
    {day}, {date.toLocaleTimeString("en-IN",{hour:"numeric",minute:"2-digit"})}
  </time>;
}

const button = "inline-flex min-h-10 items-center justify-center gap-2 rounded-[10px] border border-line px-4 text-sm font-medium hover:bg-surface";

export default function HistoryPage() {
  const entries = useHistory();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [query,setQuery] = useState("");
  const [days,setDays] = useState(0);
  const [notice,setNotice] = useState("");
  const start = midnight(days-1);
  const end = midnight(-1);
  const rows = entries?.filter(entry =>
    entry.query.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!days || (entry.timestamp >= start && entry.timestamp < end))
  ) ?? [];

  useEffect(()=>{
    if (!notice) return;
    const timer = setTimeout(()=>setNotice(""),3000);
    return ()=>clearTimeout(timer);
  },[notice]);

  function remove(term?:string) {
    dialog.current?.close();
    if (!deleteHistory(term)) return setNotice("Unable to update local history.");
    if (!term || entries?.length === 1) {
      setQuery("");
      setDays(0);
    }
    setNotice(term ? "Search deleted." : "Search history cleared.");
  }

  function clearInput() {
    setQuery("");
    input.current?.focus();
  }

  return <div className="@container mx-auto max-w-[1160px] py-8 sm:py-9">
    <div className="flex items-center gap-3">
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Search history</h1>
      {entries && <span className="text-base tabular-nums text-muted" aria-label={entries.length+" stored searches"}>{entries.length}</span>}
    </div>
    <p className="mt-2 text-sm text-muted">Revisit and manage your previous company searches.</p>

    {!entries ? <p role="status" className="mt-8 text-sm text-muted">Loading history…</p> :
      !entries.length ? <section className="mt-8 rounded-xl border border-line px-5 py-20 text-center">
        <History className="mx-auto mb-4 text-muted" size={26}/>
        <h2 className="text-lg font-semibold">No search history yet</h2>
        <p className="mt-2 mb-6 text-sm text-muted">Your recent company searches will appear here.</p>
        <Link href="/search" className="inline-block rounded-[10px] bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">Search companies</Link>
      </section> : <>
        <div className="mt-6 mb-5 flex flex-col gap-3 text-sm @min-[620px]:flex-row">
          <div className="flex min-h-10 min-w-0 items-center gap-2 rounded-[10px] border border-gray-300 px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-blue-100 @min-[620px]:max-w-sm @min-[620px]:flex-1">
            <Search size={17} className="text-muted"/>
            <input ref={input} aria-label="Search history" placeholder="Search history" value={query}
              className="h-10 min-w-0 flex-1 placeholder:text-muted focus-visible:outline-none"
              onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Escape") clearInput();}}/>
            {query && <button aria-label="Clear input" onClick={clearInput} className="rounded-lg p-2 hover:bg-surface"><X size={16}/></button>}
          </div>
          <select aria-label="Date filter" value={days} onChange={e=>setDays(Number(e.target.value))} className="h-10 rounded-[10px] border border-gray-300 bg-white px-3">
            <option value="0">All time</option><option value="1">Today</option>
            <option value="7">Last 7 days</option><option value="30">Last 30 days</option>
          </select>
          <button className={button+" @min-[620px]:ml-auto"} onClick={()=>dialog.current?.showModal()}><Trash2 size={16}/>Clear history</button>
        </div>
        {rows.length ? <table aria-label="Previous searches" className="w-full table-fixed border-y border-line text-left text-sm">
          <thead className="hidden bg-surface text-[13px] text-gray-600 @min-[680px]:table-header-group">
            <tr><th className="px-4 py-3 font-medium">Search query</th>
              <th className="w-56 px-4 py-3 font-medium">Last searched</th>
              <th className="w-52 px-4 py-3 text-right font-medium">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-line">{rows.map(entry=>
            <tr key={entry.query} className="block py-3 hover:bg-surface/60 @min-[680px]:table-row">
              <th scope="row" className="block font-medium @min-[680px]:table-cell @min-[680px]:px-4 @min-[680px]:py-2.5">
                <span className="flex items-start gap-3"><Clock3 size={16} className="mt-0.5 text-muted"/><span className="min-w-0 wrap-anywhere whitespace-pre-wrap">{entry.query}</span></span>
              </th>
              <td className="block pt-1 pl-7 text-[13px] text-gray-600 @min-[680px]:table-cell @min-[680px]:px-4 @min-[680px]:pt-0">
                <LastSearch timestamp={entry.timestamp}/>
              </td>
              <td className="block @min-[680px]:table-cell @min-[680px]:px-4">
                <div className="flex items-center justify-between gap-3 pl-7 @min-[680px]:justify-end @min-[680px]:pl-0">
                  <button className="flex min-h-10 items-center gap-1.5 font-medium text-brand hover:underline"
                    onClick={()=>{const href=recordSearch(entry.query,entry.filters); if(href) router.push(href);}}>
                    Search again<ArrowUpRight size={16}/>
                  </button>
                  <button aria-label={"Delete "+entry.query} title="Delete search" className="rounded-lg p-3 @min-[680px]:p-2 text-gray-600 hover:bg-red-50 hover:text-danger" onClick={()=>remove(entry.query)}><Trash2 size={16}/></button>
                </div>
              </td>
            </tr>)}</tbody>
        </table> : <section className="border-y border-line py-16 text-center">
          <h2 className="text-lg font-semibold">No matching searches</h2>
          <button className="mt-4 text-sm font-medium text-brand hover:underline" onClick={()=>{clearInput();setDays(0);}}>Clear filters</button>
        </section>}
      </>}
    <footer className="mt-6 flex items-center gap-2 text-xs text-muted"><LockKeyhole size={14}/>Search history is stored locally on this device.</footer>
    {notice && <p role="status" className="fixed right-4 bottom-5 left-4 z-20 ml-auto max-w-sm rounded-xl bg-ink px-4 py-3 text-sm text-white">{notice}</p>}
    <dialog ref={dialog} aria-labelledby="clear-title" aria-describedby="clear-description" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-line bg-white p-6 text-ink backdrop:bg-black/30">
      <h2 id="clear-title" className="text-lg font-semibold">Clear search history?</h2>
      <p id="clear-description" className="mt-2 text-sm text-gray-600">All search history stored on this device will be removed. Your saved companies won’t be affected.</p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button className={button} onClick={()=>dialog.current?.close()}>Cancel</button>
        <button className="rounded-[10px] bg-danger px-4 py-3 text-sm font-medium text-white hover:bg-red-800" onClick={()=>remove()}>Clear history</button>
      </div>
    </dialog>
  </div>;
}
