// Date ușoare pentru pagina /proiecte, pregătite pe server (fără conținutul lung al proiectelor).

import fs from "node:fs";
import path from "node:path";
import { importedProjects } from "@/lib/projects-data";
import { projectOverrides, sortProjectsNewestFirst } from "@/lib/project-overrides";

export type ExpoProject = {
  key: string;
  slug: string;
  title: string; // titlul scurt (înainte de „—”)
  categories: string[];
  cover: string;
  scroll: string | null;
  url: string | null;
  host: string | null;
  built: string; // ce am construit
  tech: string[];
};

const pub = (p: string) => fs.existsSync(path.join(process.cwd(), "public", p));

function shortTitle(t: string) {
  return t.split(" — ")[0].replace(/^Site\s+/i, "").trim();
}

export function getExpoProjects(): ExpoProject[] {
  return sortProjectsNewestFirst(importedProjects).map((p) => {
    const o = projectOverrides[p.slug];
    const cover = pub(`/proiecte/${p.key}/cover.jpg`)
      ? `/proiecte/${p.key}/cover.jpg`
      : p.wpImages[0] ?? `/proiecte/${p.key}/scroll.jpg`;
    const scroll = pub(`/proiecte/${p.key}/scroll.jpg`) ? `/proiecte/${p.key}/scroll.jpg` : null;
    const built = (o?.solution ?? p.excerpt ?? "").split(/(?<=\.)\s/)[0];
    return {
      key: p.key,
      slug: p.slug,
      title: shortTitle(p.title),
      categories: p.categories,
      cover,
      scroll,
      url: p.externalUrl ?? null,
      host: p.externalUrl ? p.externalUrl.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "") : null,
      built,
      tech: o?.technologies ?? [],
    };
  });
}

/** Proiectele recomandate, în ordinea aleasă. Nexit nu intră (captura arată „$0K+”). */
export const FEATURED_ORDER = [
  "parohia-sf-teodora",
  "valeriu-iftime",
  "teona-ariana",
  "clinica-sf-gheorghe",
  "sarami-media",
  "coursbit-cursuri",
];
