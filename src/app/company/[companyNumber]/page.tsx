import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ChevronRight, IndianRupee, Info, MapPin } from "lucide-react";
import { getCompany } from "../../../lib/companies";
import { formatCapital, formatDate, initials, missing } from "../../../lib/format";
import BookmarkButton from "../../../components/bookmark-button";
import CompanyStatus from "../../../components/company-status";
import CopyButton from "../../../components/copy-button";

type Props = {
  params: Promise<{companyNumber: string}>;
  searchParams: Promise<{search?: string | string[]}>;
};

export async function generateMetadata({params}: Props) {
  const company = getCompany((await params).companyNumber);
  return {title: (company?.name ?? "Company not found") + " | FileSure"};
}

export default async function Page({params, searchParams}: Props) {
  const c = getCompany((await params).companyNumber);
  if (!c) notFound();
  const {search} = await searchParams;
  const back = typeof search === "string" && search ? "/search?" + new URLSearchParams(search) : "/search";
  const former = c.old_name?.trim() && c.old_name.trim().toLowerCase() !== c.name.trim().toLowerCase();
  const date = formatDate(c.incorporated);
  const summary = [
    {label:"Paid-up capital", value:formatCapital(c.paid_up_capital_inr,true), Icon:IndianRupee},
    {label:"Incorporation date", value:date, Icon:CalendarDays},
    {label:"Registered state", value:c.state, Icon:MapPin},
  ];
  const fields = [
    ["Registered company name", c.name],
    ["Company identification number (CIN)", c.company_number],
    ["Former company name", c.old_name],
    ["Registered state", c.state],
    ["Incorporation date", date],
    ["Company status", <CompanyStatus key="status" status={c.status}/>],
    ["Paid-up capital", formatCapital(c.paid_up_capital_inr)],
  ] as const;

  return <article className="mx-auto max-w-[1040px] py-7 sm:py-10">
    <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-600">
      <Link href={back} className="flex items-center gap-2 hover:text-accent"><ArrowLeft size={16}/>Back to search</Link>
      <ChevronRight size={14} className="text-muted"/>
      <span aria-current="page" className="text-ink">Company details</span>
    </nav>
    <header className="flex flex-col items-start gap-5 xl:flex-row xl:justify-between">
      <div className="flex min-w-0 items-start gap-3 sm:gap-5">
        <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface font-semibold sm:size-16 sm:text-xl">{initials(c.name)}</span>
        <div className="min-w-0">
          <CompanyStatus status={c.status}/>
          <h1 className="mt-2 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-[26px]">{c.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 text-sm">
            <span className="break-all font-mono text-gray-600">{c.company_number}</span>
            <CopyButton cin={c.company_number}/>
          </div>
          {former && <p className="mt-1 text-sm text-gray-600">Formerly {c.old_name}</p>}
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <BookmarkButton id={c.company_number}/><CopyButton/>
      </div>
    </header>
    <dl className="my-6 grid divide-y divide-line rounded-xl border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {summary.map(({label,value,Icon})=><div key={label} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:block sm:py-4">
        <dt className="flex items-center gap-2 text-sm text-gray-600"><Icon size={17}/>{label}</dt>
        <dd className="text-base font-semibold tracking-tight sm:mt-1.5">{value || missing}</dd>
      </div>)}
    </dl>
    <section className="pt-1">
      <h2 className="pb-4 text-lg font-semibold tracking-tight">Company information</h2>
      <dl>{fields.map(([label,value])=><div key={label} className="grid gap-1 border-t border-line py-3 text-sm sm:grid-cols-[40%_1fr] sm:items-center sm:gap-5">
        <dt className="text-gray-600">{label}</dt>
        <dd className="min-w-0 wrap-anywhere font-medium">{value || missing}</dd>
      </div>)}</dl>
    </section>

    <footer className="mt-6 flex items-start gap-2 text-xs leading-5 text-muted">
      <Info size={15} className="mt-0.5"/>Source: Provided company dataset. Information may not reflect live registry updates.
    </footer>
  </article>;
}
