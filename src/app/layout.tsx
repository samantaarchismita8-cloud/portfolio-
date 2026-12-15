import type { Metadata, Viewport } from "next";
import { seo, person } from "@/data/portfolio";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const base = process.env.NEXT_PUBLIC_SITE_URL ||
  (host ? "https://" + host : "http://localhost:3000");

export const metadata: Metadata = {
  ...seo,
  metadataBase: new URL(base),
  alternates: { canonical: "/" },
  authors: [{ name: person.name }],
  icons: {
    icon: [
      { url: "/mark.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32" },
    ],
    apple: "/icon-180.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    ...seo,
    type: "profile",
    url: "/",
    images: [
      {
        url: "/images/social.jpg",
        width: 1200,
        height: 630,
        alt: person.name + " — Technology & UGC",
      },
    ],
  },
  twitter: {
    ...seo,
    card: "summary_large_image",
    images: ["/images/social.jpg"],
  },
};
export const viewport: Viewport = { themeColor: "#fafafc" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
