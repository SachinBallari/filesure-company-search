"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { Bookmark, PanelLeft, History, House, Menu, Search, X } from "lucide-react";

const links = [
  ["/", "Home", House],
  ["/search", "Search Companies", Search],
  ["/saved", "Saved Companies", Bookmark],
  ["/history", "Search History", History],
] as const;

export default function Navigation() {
  const path = usePathname();
  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey ||
          event.key.toLowerCase() !== "k" || document.querySelector("dialog[open]")) return;
      const field = document.querySelector<HTMLInputElement>("main input:not([type=checkbox])");
      if (field) {
        event.preventDefault();
        field.focus();
        field.select();
      }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <aside className={(compact ? "md:w-20 " : "md:w-56 ") + "border-line border-b bg-sidebar md:sticky md:top-0 md:flex md:h-dvh md:shrink-0 md:flex-col md:border-r md:border-b-0"}
    onKeyDown={e => { if (open && e.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}>
    <div className="flex items-center justify-between px-5 py-4 md:py-6">
      <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5" aria-label="FileSure home">
        <Image src="/mark.svg" width={40} height={40} unoptimized alt="FileSure project logo" className={compact ? "size-8" : "size-8 md:size-10"}/>
        <span className={(compact ? "md:hidden " : "") + "text-lg font-semibold tracking-tight"}>FileSure
          <span className="block text-xs font-normal tracking-normal text-gray-600">Company Intelligence</span>
        </span>
      </Link>
      <button ref={toggle} className="rounded-xl p-2 hover:bg-black/5 md:hidden" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    <div id="navigation" className={(open ? "flex" : "hidden") + " flex-1 flex-col justify-between md:flex"}>
      <nav aria-label="Main" className="space-y-1 px-3">
        {links.map(([href,label,Icon]) => <Link key={href} href={href} onClick={() => setOpen(false)}
          aria-label={label} title={label} aria-current={path === href ? "page" : undefined}
          className="flex items-center gap-3 rounded-[10px] px-3 py-3 md:py-2.5 text-sm font-medium text-gray-600 hover:bg-black/5 aria-[current=page]:bg-black/[.065] aria-[current=page]:text-ink">
          <Icon size={17}/><span className={compact ? "md:hidden" : ""}>{label}</span>
        </Link>)}
      </nav>
      <footer className="m-4 border-t border-line pt-4 text-xs text-gray-600">
        <button type="button" className="mb-2 hidden items-center gap-2 rounded-lg p-2 hover:bg-black/5 md:flex" aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} onClick={()=>setCompact(!compact)}>
          <PanelLeft size={17}/>{!compact && "Collapse sidebar"}
        </button>
        <span className={compact ? "md:hidden" : ""}>FileSure &mdash; Internship Project</span>
      </footer>
    </div>
  </aside>;
}
