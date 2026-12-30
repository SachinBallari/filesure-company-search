"use client";

export default function SearchError({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="py-20 text-center">
      <h1 className="text-xl font-semibold">Company data couldn’t be loaded.</h1>
      <button className="mt-4 text-accent" onClick={() => retry()}>
        Try again
      </button>
    </div>
  );
}
