import { GoogleGenerativeAI } from "@google/generative-ai";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/contact";

export const runtime = "nodejs";

const contactEmail = "digitaldhiraj0@gmail.com";
const placeholderGeminiKey = "your_gemini_api_key_here";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function hasGeminiKey(value: string | undefined) {
  return Boolean(value && value !== placeholderGeminiKey);
}

async function getAiSummary(values: {
  name: string;
  email: string;
  message: string;
}) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!hasGeminiKey(apiKey)) {
    return null;
  }

  const genAI = new GoogleGenerativeAI(apiKey as string);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  const aiPrompt = `
तपाईं एउटा स्मार्ट असिस्टेन्ट हुनुहुन्छ।
वेबसाइटबाट नयाँ मेसेज आएको छ:

- पठाउने व्यक्ति: ${values.name}
- उहाँको इमेल: ${values.email}
- मेसेज: ${values.message}

कृपया यो मेसेजको मुख्य सार (Summary) र सम्भावित जवाफ (Suggested Reply) समावेश गरेर इमेलको ढाँचा तयार पार्नुहोस्।
`;

  const aiResult = await model.generateContent(aiPrompt);
  return aiResult.response.text();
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

  const smtpUser =
    process.env.GMAIL_SMTP_USER ?? process.env.EMAIL_USER ?? contactEmail;
  const smtpPassword = process.env.GMAIL_APP_PASSWORD ?? process.env.EMAIL_PASS;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? contactEmail;

  if (!smtpPassword) {
    return Response.json(
      {
        error:
          "Gmail App Password is not configured yet. Set GMAIL_APP_PASSWORD or EMAIL_PASS.",
      },
      { status: 500 },
    );
  }

  const values = parsed.data;
  const aiSummary = await getAiSummary({
    name: values.name,
    email: values.email,
    message: values.message,
  });
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpUser,
      pass: smtpPassword,
    },
  });

  const subject = `New portfolio inquiry from ${values.name}`;
  const text = [
    aiSummary ? `AI Summary and Suggested Reply:\n${aiSummary}\n` : null,
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Location: ${values.location}`,
    `Company/Project: ${values.company}`,
    "",
    "Message:",
    values.message,
  ]
    .filter(Boolean)
    .join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <h2>New portfolio inquiry</h2>
      ${
        aiSummary
          ? `<div style="padding: 16px; border-radius: 12px; background: #eff6ff; margin-bottom: 16px;">
              <h3 style="margin-top: 0;">AI Summary and Suggested Reply</h3>
              <p>${escapeHtml(aiSummary).replace(/\n/g, "<br />")}</p>
            </div>`
          : ""
      }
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
