// Demo-uri personalizate (/demo/f/<id>): pornesc de la șablonul domeniului și primesc
// numele, telefonul, culorile și pozele firmei, plus serviciile citite de pe bannere.

import crypto from "node:crypto";
import { getPool } from "@/lib/db";
import { getDemo, type Demo, type DemoItem } from "@/lib/demos";

export type DemoCustomData = {
  domeniu: string;
  nume: string;
  telefon?: string;
  oras?: string;
  accent?: string; // culoarea principală, din logo
  dark?: boolean; // fond închis sau deschis
  tagline?: string;
  servicii?: DemoItem[]; // doar ce scrie efectiv pe bannere
  poze: string[]; // URL-uri Cloudinary (prima = hero)
  logo?: string;
};

let _ready = false;
async function ensureTable() {
  const pool = getPool();
  if (!pool || _ready) return pool;
  await pool.query(`CREATE TABLE IF NOT EXISTS demo_firme (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    data JSONB NOT NULL
  )`);
  _ready = true;
  return pool;
}

export async function saveCustomDemo(data: DemoCustomData): Promise<string | null> {
  const pool = await ensureTable();
  if (!pool) return null;
  const slug = data.nume
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "firma";
  const id = `${slug}-${crypto.randomBytes(3).toString("hex")}`;
  await pool.query("INSERT INTO demo_firme (id, data) VALUES ($1, $2)", [id, JSON.stringify(data)]);
  return id;
}

export async function loadCustomDemo(id: string): Promise<DemoCustomData | null> {
  const pool = await ensureTable();
  if (!pool || !/^[a-z0-9-]{3,60}$/.test(id)) return null;
  const r = await pool.query("SELECT data FROM demo_firme WHERE id = $1", [id]);
  return (r.rows[0]?.data as DemoCustomData) ?? null;
}

const HEX = /^#[0-9a-f]{6}$/i;

/** Textul de pe butonul în culoarea accent: alb pe culori închise, negru pe cele deschise. */
function readableOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.4 ? "#111111" : "#ffffff";
}

/** Construiește demo-ul firmei pornind de la șablonul domeniului. */
export function buildCustomDemo(c: DemoCustomData): Demo | null {
  const base = getDemo(c.domeniu);
  if (!base) return null;
  const accent = c.accent && HEX.test(c.accent) ? c.accent : base.theme.accent;
  const dark = typeof c.dark === "boolean" ? c.dark : base.theme.dark;
  const theme = dark
    ? { ...base.theme, bg: "#121212", surface: "#1c1c1c", text: "#f5f5f5", muted: "#b5b5b5", dark: true }
    : { ...base.theme, bg: "#f7f7f5", surface: "#ffffff", text: "#1a1a1a", muted: "#666666", dark: false };
  const poze = c.poze.filter(Boolean);
  return {
    ...base,
    name: c.nume,
    tagline: c.tagline?.trim() || base.tagline,
    intro: c.oras ? `${base.intro} În ${c.oras}.` : base.intro,
    theme: { ...theme, accent, accentText: readableOn(accent) },
    logo: c.logo,
    hero: poze[0] ?? base.hero,
    gallery: poze.length > 1 ? poze.slice(1) : base.gallery,
    listFromPhotos: !!(c.servicii && c.servicii.length > 0),
    list: c.servicii && c.servicii.length > 0 ? [{ group: base.listTitle, items: c.servicii }] : base.list,
  };
}
