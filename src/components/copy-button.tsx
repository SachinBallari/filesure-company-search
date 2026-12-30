"use client";

import { Check, Copy, Link2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function CopyButton({cin}: {cin?:string}) {
  const [message,setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const Icon = message === "Copied" ? Check : cin ? Copy : Link2;
  return <button type="button" className={"inline-flex items-center justify-center gap-2 rounded-[10px] font-medium hover:bg-surface " +
    (cin ? "min-h-9 px-2 text-xs text-accent" : "min-h-11 border border-line px-3 text-sm")}
    onClick={async () => {
      clearTimeout(timer.current);
      try {
        await navigator.clipboard.writeText(cin ?? window.location.href);
        setMessage("Copied");
      } catch { setMessage("Copy failed"); }
      timer.current = setTimeout(() => setMessage(""), 2200);
    }}>
    <Icon size={16}/><span aria-live="polite">{message || (cin ? "Copy CIN" : "Copy link")}</span>
  </button>;
}
