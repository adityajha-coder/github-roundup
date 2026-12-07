import Link from "next/link";
import type { Metadata } from "next";
import Brand from "@/components/Brand";
import VersusArena from "@/components/VersusArena";
import { getWrap, GhError, isValidLogin } from "@/lib/github";
import { compareWraps } from "@/lib/versus";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { userA: string; userB: string } }): Metadata {
  const { userA, userB } = params;
  const title = `@${userA} vs @${userB}: GitHub Year Battle`;
  const description = `See whether @${userA} or @${userB} wins the GitHub-RoundUp five-card comparison.`;
  const url = `${SITE_URL}/vs/${encodeURIComponent(userA)}/${encodeURIComponent(userB)}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function VersusPage({
  params,
}: {
  params: { userA: string; userB: string };
}) {
  const { userA, userB } = params;
  let error = "";

  if (!isValidLogin(userA) || !isValidLogin(userB)) {
    error = "One of those usernames doesn’t look like a valid GitHub handle.";
  } else if (userA.toLowerCase() === userB.toLowerCase()) {
    error = `Choose a different opponent to compare against @${userA}.`;
  } else {
    const year = new Date().getFullYear();
    const [resA, resB] = await Promise.allSettled([
      getWrap(userA, year),
      getWrap(userB, year),
    ]);

    if (resA.status === "fulfilled" && resB.status === "fulfilled") {
      return <VersusArena result={compareWraps(resA.value, resB.value)} />;
    }

    const msgA =
      resA.status === "rejected"
        ? `@${userA}: ${resA.reason instanceof GhError ? resA.reason.message : "Could not load data."}`
        : "";
    const msgB =
      resB.status === "rejected"
        ? `@${userB}: ${resB.reason instanceof GhError ? resB.reason.message : "Could not load data."}`
        : "";
    error = [msgA, msgB].filter(Boolean).join(" ");
  }

  return (
    <main className="grid min-h-[100svh] place-items-center px-6 text-center">
      <div className="max-w-lg">
        <Brand className="text-2xl" />
        <p className="mt-8 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {error}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-block border-[3px] border-ink bg-lime px-6 py-3 font-bold text-[#111] shadow-[5px_5px_0_var(--ink)]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}

