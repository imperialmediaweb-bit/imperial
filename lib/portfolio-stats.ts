// Cifrele portofoliului, numărate din date (nu scrise de mână).
// Stă separat de siteConfig ca lista de proiecte să nu ajungă în pachetul fiecărei pagini.

import { importedProjects } from "@/lib/projects-data";

export const portfolioStats = {
  proiecte: importedProjects.length,
  live: importedProjects.filter((p) => p.externalUrl).length,
  categorii: new Set(importedProjects.flatMap((p) => p.categories)).size,
};
