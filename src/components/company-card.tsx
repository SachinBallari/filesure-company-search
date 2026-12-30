"use client";

import type { Company } from "../lib/companies";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { explanations, type Result } from "../lib/search";
import { companyHref, formatCapital, formatDate, initials } from "../lib/format";
import CompanyStatus from "./company-status";
import BookmarkButton from "./bookmark-button";

type CardProps = { result: Result; search?: string } | { company: Company; onRemove: () => void };

export default function CompanyCard(props: CardProps) {
  const saved = "company" in props;
  const c = saved ? props.company : props.result.company;
  const search = saved ? undefined : props.search;
  const id = c.company_number;
  return (
    <article className={"@container flex flex-col bg-white text-sm " + (saved ? "rounded-xl border border-line p-4" : "py-4")}>
      <div className={"flex items-start gap-3" + (saved ? " pb-4" : "")}>
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-surface text-xs font-semibold sm:size-10 sm:text-sm"
        >
          {initials(c.name)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-[16px] leading-snug font-semibold tracking-tight">{c.name}</h2>
          <p className="mt-1 break-all font-mono text-xs text-gray-600">{id}</p>
          {(saved ? c.old_name : props.result.field === "old_name") && <p className="mt-2 text-gray-600">Formerly {c.old_name}</p>}
        </div>
        <BookmarkButton id={id} name={c.name} onRemove={saved ? props.onRemove : undefined} />
      </div>
      <dl className={(saved ? "mt-auto mb-3 border-t border-line pt-3" : "my-3") + " grid grid-cols-2 gap-4 @min-[510px]:grid-cols-4"}>
        {[
          [
            "Status",
            <CompanyStatus key="status" status={c.status} />,
          ],
          ["State", c.state],
          [
            "Incorporated",
            formatDate(c.incorporated),
          ],
          [
            "Paid-up capital",
            formatCapital(c.paid_up_capital_inr),
          ],
        ].map(([label, value]) => (
          <div key={String(label)}>
            <dt className="mb-1 text-xs text-muted">{label}</dt>
            <dd className="break-words font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[13px]">
        {!saved && <span className="text-gray-600">{explanations[props.result.rank]}</span>}
        <Link
          className="flex items-center gap-2 font-medium text-accent hover:underline last:ml-auto"
          href={companyHref(id, search)}
        >
          View details <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
