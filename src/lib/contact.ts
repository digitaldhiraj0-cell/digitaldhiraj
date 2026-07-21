import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Use a valid email address."),
  phone: z.string().min(7, "Please enter your phone number."),
  location: z.string().min(2, "Please enter your location."),
  company: z.string().min(2, "Tell me who this is for."),
  message: z.string().min(20, "Share a little context so the call is useful."),
});

export type ContactValues = z.infer<typeof contactSchema>;
