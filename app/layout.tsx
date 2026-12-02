import type { Metadata } from "next";
import localFont from "next/font/local";
import { ClerkProvider } from "@clerk/nextjs";
import { SITE_META } from "@/lib/landing/content";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const siteUrl = SITE_META.url || "https://raijuu.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_META.name} — ${SITE_META.tagline}`,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.ogTitle,
    description: SITE_META.ogDescription,
    url: siteUrl,
    siteName: SITE_META.legalName,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/media/landing/hero-poster.jpg",
        width: 1600,
        height: 900,
        alt: SITE_META.ogTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.ogTitle,
    description: SITE_META.ogDescription,
    images: ["/media/landing/hero-poster.jpg"],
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
    <html
      lang="en"
      className={`${manrope.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen font-sans">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
