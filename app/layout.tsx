import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"]
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thecuratedcorner.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Curated Corner — Fewer, Better Things",
    template: "%s | The Curated Corner"
  },
  description:
    "A discerning edit of fashion, beauty, home, wellness, and everyday rituals. Thoughtful recommendations for a more considered life.",
  keywords: [
    "curated fashion",
    "beauty recommendations",
    "lifestyle edit",
    "interior inspiration",
    "considered living",
    "shopping guide"
  ],
  authors: [{ name: "The Curated Corner" }],
  creator: "The Curated Corner",
  publisher: "The Curated Corner",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "The Curated Corner",
    title: "The Curated Corner — Fewer, Better Things",
    description:
      "A discerning edit of fashion, beauty, home, wellness, and everyday rituals.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "The Curated Corner"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Curated Corner — Fewer, Better Things",
    description:
      "A discerning edit of fashion, beauty, home, wellness, and everyday rituals.",
    images: ["/opengraph-image"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2eb" },
    { media: "(prefers-color-scheme: dark)", color: "#11110f" }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${cormorant.variable}`}>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
