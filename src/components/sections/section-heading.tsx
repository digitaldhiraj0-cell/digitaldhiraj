import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  copy,
  className,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mb-12 max-w-3xl text-center", className)}>
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
        {copy}
      </p>
    </div>
  );
}
