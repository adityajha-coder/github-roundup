import { NextResponse } from "next/server";
import { getWrap, GhError, isValidLogin } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: { username: string } }) {
  if (!isValidLogin(params.username)) {
    return NextResponse.json({ error: "Invalid username" }, { status: 400 });
  }
  const year = Number(new URL(req.url).searchParams.get("year")) || new Date().getFullYear();
  try {
    return NextResponse.json(await getWrap(params.username, year));
  } catch (e) {
    const status = e instanceof GhError ? e.status : 500;
    return NextResponse.json({ error: (e as Error).message }, { status });
  }
}
