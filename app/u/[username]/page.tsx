import Link from "next/link";
import type { Metadata } from "next";
import Story from "@/components/Story";
import Brand from "@/components/Brand";
import { getWrap, GhError, isValidLogin } from "@/lib/github";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { username: string } }): Metadata {
  const username = params.username;
  const title = `@${username}'s GitHub Year in Review`;
  const description = `See @${username}'s GitHub year in review with contributions, commits, languages, streaks, and more.`;
  const url = `${SITE_URL}/u/${encodeURIComponent(username)}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function WrapPage({ params }: { params: { username: string } }) {
  let wrap = null;
  let error = "";
  if (!isValidLogin(params.username)) {
    error = "That doesn’t look like a GitHub username.";
  } else {
    try {
      wrap = await getWrap(params.username, new Date().getFullYear());
    } catch (e) {
      error = e instanceof GhError ? e.message : "Something went wrong. Please try again.";
    }
  }

  if (!wrap) {
    return (
      <main className="grid min-h-[100svh] place-items-center px-6 text-center">
        <div>
          <Brand className="text-2xl" />
          <p className="mt-8 font-display text-4xl font-extrabold tracking-tight">{error}</p>
          <Link href="/" className="mt-8 inline-block border-[3px] border-ink bg-lime px-6 py-3 font-bold text-[#111] shadow-[5px_5px_0_var(--ink)]">
            Try another username
          </Link>
        </div>
      </main>
    );
  }
  return <Story wrap={wrap} />;
}
