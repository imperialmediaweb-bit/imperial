// Pagina unui articol scris de blogul automat (lib/auto-blog.ts), stocat în baza de date.
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { DbPost } from "@/lib/auto-blog";
import { siteConfig } from "@/lib/site";

export function AutoPost({ post }: { post: DbPost }) {
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const hero = post.photos?.[0];
  const date = post.published_at ?? post.created_at;
  const minutes = Math.max(1, Math.round(post.word_count / 200));
  return (
    <main className="container-app max-w-3xl py-10 sm:py-16">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm text-text-muted transition hover:text-text">
        <ArrowLeft className="h-4 w-4" />
        Toate articolele
      </Link>
      <article className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-brand-orange/30 bg-brand-orange/10 px-3 py-0.5 text-[11px] font-semibold text-brand-orange">
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-subtle">
            <Calendar className="h-3 w-3" />
            {new Date(date).toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-subtle">
            <Clock className="h-3 w-3" />
            {minutes} min
          </span>
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text sm:text-4xl">{post.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-text-muted">{post.description}</p>
        <div className="mt-2 h-1 w-20 rounded-full bg-orange-gradient" />
        {hero && (
          <figure className="mt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.url} alt={hero.alt} className="aspect-[1200/630] w-full rounded-2xl border border-bg-border object-cover" loading="eager" />
          </figure>
        )}
        <div className="project-content auto-post mt-8" dangerouslySetInnerHTML={{ __html: post.content_html }} />
        {post.faq?.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-text">Întrebări frecvente</h2>
            <div className="mt-4 space-y-4">
              {post.faq.map((f) => (
                <div key={f.q} className="rounded-2xl border border-bg-border bg-bg-card/60 p-5">
                  <h3 className="font-semibold text-text">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <div className="mt-10 rounded-2xl border border-brand-orange/30 bg-brand-orange/5 p-6 text-center">
          <p className="font-display text-lg font-bold text-text">Vrei un site care aduce clienți?</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link href="/brief" className="btn-primary">Cere o ofertă</Link>
            <Link href="/consultanta" className="btn-ghost">Consultanță</Link>
          </div>
        </div>
      </article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                "@id": `${url}#article`,
                headline: post.title,
                description: post.description,
                image: hero?.url,
                datePublished: date,
                dateModified: date,
                inLanguage: "ro-RO",
                mainEntityOfPage: url,
                author: { "@type": "Organization", name: "Imperial Media", url: siteConfig.url },
                publisher: { "@type": "Organization", name: "Imperial Media", url: siteConfig.url, logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` } },
              },
              {
                "@type": "FAQPage",
                mainEntity: (post.faq ?? []).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Acasă", item: siteConfig.url },
                  { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
                  { "@type": "ListItem", position: 3, name: post.title, item: url },
                ],
              },
            ],
          }),
        }}
      />
    </main>
  );
}
