"use client";

import { useEffect, useState } from "react";
import { historyEntries, type Entry } from "../lib/storage";

export function useHistory() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  useEffect(() => {
    const sync = () => setEntries(historyEntries());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("filesure-history", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("filesure-history", sync);
    };
  }, []);
  return entries;
}
