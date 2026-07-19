"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Use a valid email address."),
  company: z.string().min(2, "Tell me who this is for."),
  message: z.string().min(20, "Share a little context so the call is useful."),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
  });

  function onSubmit(values: ContactValues) {
    toast.success("Message drafted", {
      description: `Thanks ${values.name}. This demo form is ready for your email/API integration.`,
    });
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      {[
        ["name", "Name", "Your name"],
        ["email", "Email", "you@company.com"],
        ["company", "Company", "Company or project"],
      ].map(([name, label, placeholder]) => (
        <div key={name} className="grid gap-2">
          <Label htmlFor={name}>{label}</Label>
          <Input
            id={name}
            placeholder={placeholder}
            {...register(name as keyof ContactValues)}
          />
          {errors[name as keyof ContactValues] ? (
            <p className="text-sm text-red-600">
              {errors[name as keyof ContactValues]?.message}
            </p>
          ) : null}
        </div>
      ))}
      <div className="grid gap-2">
        <Label htmlFor="message">What should improve?</Label>
        <Textarea
          id="message"
          placeholder="Tell me about the funnel, offer, page, or system you want to improve."
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-red-600">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        Send project context
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
