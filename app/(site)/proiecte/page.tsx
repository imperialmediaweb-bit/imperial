import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ExpoHero } from "@/components/proiecte/ExpoHero";
import { ParohiaSpotlight } from "@/components/proiecte/ParohiaSpotlight";
import { FeaturedExpo } from "@/components/proiecte/FeaturedExpo";
import { ProjectsGallery } from "@/components/proiecte/ProjectsGallery";
import { PortfolioSeo } from "@/components/proiecte/PortfolioSeo";
import { portfolioStats } from "@/lib/portfolio-stats";
import { FEATURED_ORDER, getExpoProjects } from "@/lib/portfolio-view";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proiecte — portofoliu cu site-uri și aplicații livrate pentru clienți reali",
  description: `Portofoliul Imperial Media: ${portfolioStats.proiecte} proiecte reale, ${portfolioStats.live} site-uri live — site-uri pentru parohii, instituții, clinici, asociații, magazine online și aplicații web. Vezi capturile și studiile de caz.`,
  alternates: { canonical: `${siteConfig.url}/proiecte` },
};

export default function ProiectePage() {
  const all = getExpoProjects();
  const byKey = new Map(all.map((p) => [p.key, p]));

  // peretele din hero: doar proiectele cu captură de copertă, împărțite pe 3 rânduri
  const tiles = all.filter((p) => p.cover.endsWith("/cover.jpg")).map(({ key, cover, title }) => ({ key, cover, title }));
  const rows: [typeof tiles, typeof tiles, typeof tiles] = [[], [], []];
  tiles.forEach((t, i) => rows[i % 3].push(t));

  const featured = FEATURED_ORDER.map((k) => byKey.get(k)).filter((p): p is NonNullable<typeof p> => !!p);
  const parohia = byKey.get("parohia-sf-teodora");

  // filtre: categoriile reale care au cel puțin 2 proiecte
  const counts = new Map<string, number>();
  all.forEach((p) => p.categories.forEach((c) => counts.set(c, (counts.get(c) ?? 0) + 1)));
  const filters = [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([c]) => c);

  return (
    <main className="bg-[#050507] text-white">
      <ExpoHero rows={rows} stats={portfolioStats} />
      {parohia && <ParohiaSpotlight slug={parohia.slug} />}
      <FeaturedExpo projects={featured} />
      <ProjectsGallery projects={all} filters={filters} />
      <PortfolioSeo />

      {/* final */}
      <section className="relative overflow-hidden border-t border-white/[0.06] py-28 sm:py-36">
        <div className="container-app text-center">
          <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
            Al tău e <span className="font-serifd italic text-gradient">următorul.</span>
          </h2>
          <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <Link
              href="/estimare"
              className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-orange-gradient px-9 text-[16px] font-semibold text-white transition hover:brightness-110"
            >
              Primește estimare <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/site-start"
              className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-white/25 px-9 text-[16px] font-medium text-white transition hover:border-white/60"
            >
              Vezi prețurile
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
