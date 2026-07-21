import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact";

export const runtime = "nodejs";

const contactEmail = "digitaldhiraj0@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(request: Request) {
  const parsed = contactSchema.safeParse(
    await request.json().catch(() => null),
  );

  if (!parsed.success) {
    return Response.json(
      { error: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const smtpUser = process.env.GMAIL_SMTP_USER ?? contactEmail;
  const smtpPassword = process.env.GMAIL_APP_PASSWORD;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? contactEmail;

  if (!smtpPassword) {
    return Response.json(
      { error: "Gmail App Password is not configured yet." },
      { status: 500 },
    );
  }

  const values = parsed.data;
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  const subject = `New portfolio inquiry from ${values.name}`;
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Location: ${values.location}`,
    `Company/Project: ${values.company}`,
    "",
    "Message:",
    values.message,
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2>New portfolio inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(values.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(values.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(values.phone)}</p>
      <p><strong>Location:</strong> ${escapeHtml(values.location)}</p>
      <p><strong>Company/Project:</strong> ${escapeHtml(values.company)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(values.message).replace(/\n/g, "<br />")}</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"Digital Dhiraj Website" <${smtpUser}>`,
    to: toEmail,
    replyTo: values.email,
    subject,
    text,
    html,
  });

  return Response.json({ ok: true });
}
