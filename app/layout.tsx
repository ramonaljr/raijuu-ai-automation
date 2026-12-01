import type { Metadata } from "next";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const geistSans = localFont({
  src: "../course-of-empire/src/landing/media/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../course-of-empire/src/landing/media/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Raijuu — AI automation that gives your team back hours every week",
  description:
    "One connected system: landing pages, chatbots, ads, CRM follow-ups, and workflow automations. Plans from $299/month.",
  openGraph: {
    title: "Raijuu — AI automation that gives your team back hours every week",
    description:
      "Landing pages that convert. Chatbots that qualify. Ads that book meetings. Workflows that close deals. From $299/month.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
