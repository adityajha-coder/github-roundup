import Link from "next/link";
import type { Metadata } from "next";
import Brand from "@/components/Brand";
import VersusSection from "@/components/VersusSection";

export const metadata: Metadata = {
  title: "VS Friend: Compare GitHub Years",
  description: "Compare two public GitHub profiles across contributions, commits, streak, collaboration, and languages.",
  alternates: { canonical: "/vs" },
  openGraph: {
    title: "VS Friend: Compare GitHub Years",
    description: "Compare two public GitHub profiles across five GitHub year-in-review rounds.",
    url: "/vs",
  },
};

export default function VersusIndexPage() {
  return (
    <main className="min-h-[100svh] pb-16">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-4 sm:px-7 sm:py-5">
        <Link href="/" className="flex items-center gap-2 text-xl">
          <Brand />
        </Link>
        <Link
          href="/"
          className="rounded-full border-2 border-ink bg-paper px-4 py-1.5 font-mono text-xs font-extrabold uppercase tracking-[.08em]"
        >
          Single Wrap
        </Link>
      </nav>
      <VersusSection standalone />
    </main>
  );
}

