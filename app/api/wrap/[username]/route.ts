import { NextResponse } from "next/server";
import { getWrap, GhError, isValidLogin } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: { username: string } }) {
  if (!isValidLogin(params.username)) {
    return NextResponse.json({ error: "Invalid username" }, { status: 400 });
  }
  const currentYear = new Date().getFullYear();
  const rawYear = new URL(req.url).searchParams.get("year");
  const year = rawYear === null ? currentYear : Number(rawYear);
  if (!Number.isInteger(year) || year < 2008 || year > currentYear) {
    return NextResponse.json({ error: "Invalid year" }, { status: 400 });
  }
  try {
    return NextResponse.json(await getWrap(params.username, year));
  } catch (e) {
    const status = e instanceof GhError ? e.status : 500;
    return NextResponse.json({ error: (e as Error).message }, { status });
  }
}
