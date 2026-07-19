"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  return (
    <form
      className="mt-6 flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        toast.success("You're on the growth notes list", {
          description: "Newsletter capture is ready for your email platform.",
        });
        setEmail("");
      }}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-label="Email address"
        placeholder="you@company.com"
        className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5"
      />
      <Button type="submit" aria-label="Join newsletter">
        Join
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
