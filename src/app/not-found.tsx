import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-6 text-center dark:bg-slate-950">
      <div className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
          This page is not part of the growth map.
        </h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
          The route may have moved, or the link needs a cleaner path.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Return home
          </Link>
        </Button>
      </div>
    </main>
  );
}
