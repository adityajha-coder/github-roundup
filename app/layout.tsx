import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PostHogProvider from "@/components/PostHogProvider";
import { SITE_URL } from "@/lib/site";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const wide = Archivo({ subsets: ["latin"], variable: "--font-wide", axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GitHub-RoundUp | Your year on GitHub, rounded up",
    template: "%s | GitHub-RoundUp",
  },
  description: "Turn any public GitHub profile into an interactive year-in-review story and compare your coding year with a friend.",
  applicationName: "GitHub-RoundUp",
  category: "technology",
  keywords: ["GitHub wrap", "GitHub year in review", "GitHub statistics", "developer activity", "VS Friend"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "GitHub-RoundUp",
    title: "GitHub-RoundUp | Your year on GitHub, rounded up",
    description: "Turn public GitHub activity into an interactive year-in-review story and compare it with a friend.",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "GitHub-RoundUp — your year on GitHub, rounded up" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GitHub-RoundUp | Your year on GitHub, rounded up",
    description: "Turn public GitHub activity into an interactive year-in-review story.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${mono.variable} ${wide.variable} font-mono antialiased`}>
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
