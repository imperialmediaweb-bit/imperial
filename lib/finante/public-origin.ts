// Adresa publică a site-ului (ex. https://imperial-media.ro).
// În spatele Railway/Cloudflare, req.url are adresa internă a containerului (ex. localhost:8080),
// așa că luăm domeniul din antetele trimise de proxy.
export function publicOrigin(req: Request): string {
  const h = req.headers;
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim();
  if (host && !/^(localhost|127\.|0\.0\.0\.0|\[::)/.test(host)) return `https://${host}`;
  return new URL(req.url).origin.replace("http://", "https://");
}
