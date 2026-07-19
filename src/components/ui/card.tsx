import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-lg border border-slate-200/80 bg-white/85 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-white/10 dark:bg-white/[0.045] dark:shadow-black/20",
        className,
      )}
      {...props}
    />
  );
}
