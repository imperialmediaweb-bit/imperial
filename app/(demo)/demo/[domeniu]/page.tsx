// Demo general pe domeniu: o firmă inventată, ca exemplu de site. Neindexat.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoView } from "@/components/demo/DemoView";
import { DEMOS, getDemo } from "@/lib/demos";

export function generateStaticParams() {
  return DEMOS.map((d) => ({ domeniu: d.slug }));
}

export async function generateMetadata(props: { params: Promise<{ domeniu: string }> }): Promise<Metadata> {
  const d = getDemo((await props.params).domeniu);
  return d ? { title: `${d.name} — exemplu de site pentru ${d.domain.toLowerCase()} · Imperial Media` } : {};
}

export default async function DemoPage(props: { params: Promise<{ domeniu: string }> }) {
  const d = getDemo((await props.params).domeniu);
  if (!d) notFound();
  return <DemoView d={d} />;
}
