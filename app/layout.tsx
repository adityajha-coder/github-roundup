import type { Metadata, Viewport } from "next";
import { Archivo, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import PostHogProvider from "@/components/PostHogProvider";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const wide = Archivo({ subsets: ["latin"], variable: "--font-wide", axes: ["wdth"] });

export const metadata: Metadata = {
  title: "GitHub-RoundUp - your year on GitHub, rounded up",
  description: "Type a GitHub username and watch your year play out as a story.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.png",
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
