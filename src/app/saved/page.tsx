"use client";

import Link from "next/link";
import { Bookmark, LayoutGrid, List, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import CompanyCard from "../../components/company-card";
import { getCompany, type Company } from "../../lib/companies";
import { normalize } from "../../lib/search";
import { savedCompanies } from "../../lib/storage";

const order = {
  recent: "Recently saved", az: "Name A–Z", za: "Name Z–A",
  capital: "Highest paid-up capital", newest: "Newest incorporation",
};

export default function SavedPage() {
  const [records, setRecords] = useState<Company[] | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recent");
  const [grid, setGrid] = useState(true);
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function sync() {
      const companies = [...savedCompanies()].reverse().map(getCompany).filter((c): c is Company => !!c);
      setRecords(companies);
      if (!companies.length) setQuery("");
    }
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("filesure-saved", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("filesure-saved", sync);
    };
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  function clear() {
    setQuery("");
    input.current?.focus();
  }

  const term = normalize(query);
  const visible = (records ?? []).filter(c =>
    [c.name, c.old_name, c.company_number, c.state].some(value => normalize(value).includes(term))
  );
  if (sort === "az" || sort === "za") visible.sort((a,b) => a.name.localeCompare(b.name,"en") * (sort === "az" ? 1 : -1));
  if (sort === "capital") visible.sort((a,b) => b.paid_up_capital_inr - a.paid_up_capital_inr);
  if (sort === "newest") visible.sort((a,b) => b.incorporated.localeCompare(a.incorporated));

  return <div className="@container mx-auto max-w-[1160px] py-8 sm:py-9">
    <div className="flex items-center gap-3">
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Saved companies</h1>
      {records && <span className="text-base tabular-nums text-muted" aria-label={records.length+" saved companies"}>{records.length}</span>}
    </div>
    <p className="mt-2 text-sm text-muted">Access and manage your bookmarked companies.</p>
    {records === null ? <p role="status" className="mt-10 text-muted">Loading saved companies…</p> :
      !records.length ? <section className="mt-8 rounded-xl border border-line px-5 py-20 text-center">
        <Bookmark size={26} className="mx-auto mb-4 text-muted"/>
        <h2 className="text-lg font-semibold">No saved companies yet</h2>
        <p className="mt-2 mb-6 text-sm text-muted">Bookmark companies while searching to access them here later.</p>
        <Link href="/search" className="inline-block rounded-[10px] bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">Explore companies</Link>
      </section> : <>
        <div className="mt-6 mb-6 flex flex-wrap items-center gap-3 pb-1 text-sm">
          <div className="flex h-10 w-full min-w-0 items-center gap-2 rounded-[10px] border border-gray-300 px-3 focus-within:border-accent focus-within:ring-2 focus-within:ring-blue-100 @min-[650px]:mr-auto @min-[650px]:max-w-sm @min-[650px]:flex-1">
            <Search size={17} className="text-muted"/>
            <input ref={input} aria-label="Search saved companies" placeholder="Search saved companies" className="h-full min-w-0 flex-1 placeholder:text-muted focus-visible:outline-none" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Escape") clear();}}/>
            {query && <button aria-label="Clear search" onClick={clear} className="rounded-lg p-2 hover:bg-surface"><X size={16}/></button>}
          </div>
          <select aria-label="Sort saved companies" value={sort} onChange={e=>setSort(e.target.value)} className="h-10 min-w-0 flex-1 rounded-[10px] border border-gray-300 bg-white px-3 @min-[650px]:flex-none">
            {Object.entries(order).map(([key,label])=><option key={key} value={key}>{label}</option>)}
          </select>
          <div role="group" aria-label="Collection layout" className="hidden rounded-[10px] border border-line p-1 @min-[620px]:flex">
            {[LayoutGrid,List].map((Icon,i)=><button key={i} aria-label={i?"List view":"Grid view"} aria-pressed={grid===(i===0)} onClick={()=>setGrid(i===0)} className="rounded-md p-2 text-muted hover:bg-surface aria-pressed:bg-surface aria-pressed:text-brand">
              <Icon size={18}/>
            </button>)}
          </div>
        </div>
        {term && <p role="status" className="mb-4 text-sm text-muted">{visible.length} of {records.length} saved companies</p>}
        {visible.length ? <div className={"grid gap-4 "+(grid?"@min-[620px]:grid-cols-2 @min-[1000px]:grid-cols-3":"grid-cols-1")}>
          {visible.map(company=><CompanyCard key={company.company_number} company={company} onRemove={()=>setNotice(company.name+" removed from saved companies.")}/>)}
        </div> : <section className="py-16 text-center">
          <h2 className="text-lg font-semibold">No matching saved companies</h2>
          <button className="mt-4 text-sm font-medium text-accent hover:underline" onClick={clear}>Clear search</button>
        </section>}
      </>}
    {notice && <p role="status" className="fixed right-4 bottom-5 left-4 z-20 ml-auto max-w-sm rounded-xl bg-ink px-4 py-3 text-sm text-white">{notice}</p>}
  </div>;
}
