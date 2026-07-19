"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center dark:bg-slate-950">
      <div className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Something slipped
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          The page could not render cleanly.
        </h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          Try again and the app will rebuild the current view.
        </p>
        <Button className="mt-8" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
