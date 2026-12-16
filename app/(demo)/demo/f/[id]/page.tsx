// Demo personalizat pentru o firmă, creat de Bogdan pe teren. Neindexat.

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoView } from "@/components/demo/DemoView";
import { buildCustomDemo, loadCustomDemo } from "@/lib/demo-custom";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const c = await loadCustomDemo((await props.params).id).catch(() => null);
  return c ? { title: `${c.nume} — propunere de site · Imperial Media` } : {};
}

export default async function CustomDemoPage(props: { params: Promise<{ id: string }> }) {
  const c = await loadCustomDemo((await props.params).id).catch(() => null);
  const d = c ? buildCustomDemo(c) : null;
  if (!c || !d) notFound();
  return <DemoView d={d} forName={c.nume} phone={c.telefon?.replace(/\s/g, "") || "0741970247"} />;
}
