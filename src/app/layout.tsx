import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/components/providers/language-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { siteUrl } from "@/lib/utils";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Digital Dhiraj | Research-Led Growth, CRO, AI & Next.js",
    template: "%s | Digital Dhiraj",
  },
  description:
    "Premium research-led marketing strategy, customer research, CRO, AI prompt systems, automation, SEO, and Next.js development for ambitious digital brands.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Digital Dhiraj | Research-Led Growth Systems",
    description:
      "Customer psychology, conversion strategy, AI systems, and full-stack execution in one senior partner.",
    url: "/",
    siteName: "Digital Dhiraj",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Dhiraj | Research-Led Growth Systems",
    description:
      "Premium marketing strategy, CRO, AI prompt engineering, and Next.js development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full bg-background text-foreground antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LanguageProvider>
            {children}
            <Toaster richColors position="top-right" />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
