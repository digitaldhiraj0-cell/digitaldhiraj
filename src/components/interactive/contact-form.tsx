"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactValues } from "@/lib/contact";

export function ContactForm() {
  const { t } = useLanguage();
  const formText = t.contact.form;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactValues) {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      toast.error("Message could not be sent", {
        description:
          result?.error ??
          formText.fallback,
      });
      return;
    }

    toast.success(formText.success, {
      description: `Thanks ${values.name}. I will reply to your inquiry soon.`,
    });
    reset({
      name: "",
      email: "",
      phone: "",
      location: "",
      company: "",
      message: "",
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4" noValidate>
      {[
        {
          name: "name",
          label: formText.name,
          placeholder: formText.namePlaceholder,
          type: "text",
        },
        {
          name: "email",
          label: formText.email,
          placeholder: formText.emailPlaceholder,
          type: "email",
        },
        {
          name: "phone",
          label: formText.phone,
          placeholder: formText.phonePlaceholder,
          type: "tel",
        },
        {
          name: "location",
          label: formText.location,
          placeholder: formText.locationPlaceholder,
          type: "text",
        },
        {
          name: "company",
          label: formText.company,
          placeholder: formText.companyPlaceholder,
          type: "text",
        },
      ].map(({ name, label, placeholder, type }) => (
        <div key={name} className="grid gap-2">
          <Label htmlFor={name}>{label}</Label>
          <Input
            id={name}
            type={type}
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
        <Label htmlFor="message">{formText.message}</Label>
        <Textarea
          id="message"
          placeholder={formText.messagePlaceholder}
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-red-600">{errors.message.message}</p>
        ) : null}
      </div>
      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? formText.sending : formText.submit}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
