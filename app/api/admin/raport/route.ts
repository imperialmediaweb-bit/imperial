import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { buildReport } from "@/lib/raport";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Raport de trafic (GA4 + Search Console) citit cu robotul Google setat pe server.
// Acces doar cu RAPORT_KEY, în header-ul x-raport-key.
export async function GET(req: NextRequest) {
  const expected = process.env.RAPORT_KEY;
  const got = req.headers.get("x-raport-key") ?? "";
  if (!expected || got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const text = await buildReport();
    return new NextResponse(text, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
