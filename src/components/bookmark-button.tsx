"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";
import { savedCompanies, toggleBookmark } from "../lib/storage";

export default function BookmarkButton({id, name, onRemove}: {id:string; name?:string; onRemove?:()=>void}) {
  const [saved, setSaved] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const sync = () => setSaved(savedCompanies().has(id));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("filesure-saved", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("filesure-saved", sync);
    };
  }, [id]);

  return <div>
    <button type="button" aria-label={onRemove ? "Remove " + name + " from saved companies" : name ? "Bookmark " + name : undefined} aria-pressed={saved}
      className={name ? "-mt-1 rounded-lg p-2 text-muted hover:bg-surface aria-pressed:text-brand" :
        "flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-ink px-4 text-sm font-medium text-white hover:bg-neutral-700"}
      onClick={() => {
        try {
          const next = toggleBookmark(id);
          setSaved(next);
          if (!next) onRemove?.();
          window.dispatchEvent(new Event("filesure-saved"));
          setFailed(false);
        } catch { setFailed(true); }
      }}>
      <Bookmark size={name ? 19 : 17} fill={saved ? "currentColor" : "none"}/>
      {!name && (saved ? "Saved" : "Save company")}
    </button>
    {failed && <p role="alert" className="mt-2 max-w-40 text-xs text-danger">Allow browser storage to save companies.</p>}
  </div>;
}
