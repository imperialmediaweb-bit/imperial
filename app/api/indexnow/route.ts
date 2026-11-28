// Anunță Bing (și motoarele care folosesc IndexNow) că paginile s-au schimbat,
// ca să fie recitite repede. ChatGPT caută prin indexul Bing.
// Chemat manual sau din cron, cu Authorization: Bearer CRON_SECRET.
// Fără corp: trimite toate adresele din sitemap. Cu { "urls": [...] }: doar acelea.

import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

const KEY = "cac5e20e0c0582127889ff867e79d63a"; // public prin definiție: e servit la /<cheie>.txt

export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "neautorizat" }, { status: 401 });
  }

  let urls: string[] = [];
  try {
    const body = await req.json();
    if (Array.isArray(body?.urls)) urls = body.urls.filter((u: unknown) => typeof u === "string");
  } catch {
    // fără corp: luăm totul din sitemap
  }
  if (urls.length === 0) {
    const xml = await fetch(`${siteConfig.url}/sitemap.xml`, { cache: "no-store" }).then((r) => r.text());
    urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  }
  urls = urls.filter((u) => u.startsWith(siteConfig.url)).slice(0, 10000);
  if (urls.length === 0) return NextResponse.json({ error: "nicio adresă" }, { status: 400 });

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(siteConfig.url).host,
      key: KEY,
      keyLocation: `${siteConfig.url}/${KEY}.txt`,
      urlList: urls,
    }),
  });
  return NextResponse.json({ trimise: urls.length, raspuns: res.status });
}
