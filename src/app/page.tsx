import { Database } from "lucide-react";
import { companies } from "../lib/companies";
import HomeSearch from "../components/home-search";

export default function Home() {
  const suggestions = ["Vasundhra", "Orchidale", "Devgiri", "Indrayani"].filter(
    term => companies.some(company => company.name.includes(term))
  );
  return <div className="mx-auto max-w-[700px] pb-12 pt-14 sm:pt-[clamp(5rem,16vh,12rem)]">
    <h1 className="text-balance text-center text-[28px] leading-tight font-semibold tracking-tight sm:text-[34px]">Find a company</h1>
    <p className="mt-2 text-center text-[15px] text-pretty text-muted">Search by company name, former name or CIN.</p>
    <HomeSearch suggestions={suggestions}/>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13px] text-muted">
      <span className="flex items-center gap-2"><Database size={15}/>{companies.length} companies</span>
      <span className="hidden sm:inline" aria-hidden>·</span>
      <span className="text-center">Indian company dataset</span>
    </div>
  </div>;
}
