import { Suspense } from "react";
import Results from "./results";

export const metadata = { title: "Search companies | FileSure" };

export default function Page() {
  return (
    <div className="mx-auto max-w-[1120px] py-8 sm:py-9">
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Search companies</h1>
      <Suspense
        fallback={
          <p role="status" className="mt-8 text-muted">
            Loading companies…
          </p>
        }
      >
        <Results />
      </Suspense>
    </div>
  );
}
