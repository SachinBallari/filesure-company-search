import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return <section className="mx-auto max-w-md py-28 text-center">
    <SearchX className="mx-auto mb-4 text-muted" size={32}/>
    <h1 className="text-2xl font-semibold tracking-tight">Company not found</h1>
    <p className="mt-3 mb-6 text-sm text-gray-600">This CIN doesn’t match a company in the provided dataset. Check the number or search by name.</p>
    <Link href="/search" className="inline-block rounded-[10px] bg-ink px-5 py-3 text-sm font-medium text-white hover:bg-neutral-700">Back to search</Link>
  </section>;
}
