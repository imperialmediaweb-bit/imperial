"use client";

// Pagina lui Bogdan, de pe telefon: face poze la firmă (logo, bannere, local),
// scrie numele și telefonul, iar în ~1 minut primește linkul demo-ului personalizat.

import { useEffect, useState } from "react";
import { DEMOS } from "@/lib/demos";

// micșorăm pozele pe telefon (max 1600px, JPEG), ca încărcarea să fie rapidă
async function toJpeg(file: File, max = 1600): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.8);
}

const box = "mt-1 block min-h-[50px] w-full rounded-xl border border-white/15 bg-white/[0.06] px-4 text-[16px] text-white";

function PhotoInput({ label, hint, multiple, onChange, count }: { label: string; hint: string; multiple?: boolean; onChange: (f: File[]) => void; count: number }) {
  return (
    <label className="block rounded-2xl border border-dashed border-white/20 p-4">
      <span className="block font-semibold">{label} {count > 0 && <span className="text-[#7ee2a8]">· {count} {count === 1 ? "poză" : "poze"}</span>}</span>
      <span className="mt-1 block text-sm text-white/60">{hint}</span>
      <input type="file" accept="image/*" capture="environment" multiple={multiple} className="mt-3 block w-full text-sm text-white/80" onChange={(e) => onChange(Array.from(e.target.files ?? []))} />
    </label>
  );
}

export default function CreeazaDemo() {
  const [code, setCode] = useState("");
  const [domeniu, setDomeniu] = useState(DEMOS[0].slug);
  const [nume, setNume] = useState("");
  const [telefon, setTelefon] = useState("");
  const [oras, setOras] = useState("Botoșani");
  const [logo, setLogo] = useState<File[]>([]);
  const [bannere, setBannere] = useState<File[]>([]);
  const [poze, setPoze] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);

  useEffect(() => {
    try { setCode(localStorage.getItem("demo-code") ?? ""); } catch {}
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setErr(null); setLink(null);
    try {
      try { localStorage.setItem("demo-code", code); } catch {}
      const body = {
        code, domeniu, nume, telefon, oras,
        logo: logo[0] ? await toJpeg(logo[0], 800) : undefined,
        bannere: await Promise.all(bannere.slice(0, 3).map((f) => toJpeg(f))),
        poze: await Promise.all(poze.slice(0, 4).map((f) => toJpeg(f))),
      };
      const r = await fetch("/api/demo-creeaza", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Nu a mers. Încearcă din nou.");
      setLink(`${location.origin}${j.url}`);
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Nu a mers. Încearcă din nou.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0b0a10] px-4 py-8 text-white">
      <div className="mx-auto max-w-lg">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Imperial Media · pentru echipă</p>
        <h1 className="mt-2 text-3xl font-semibold">Demo pentru o firmă</h1>
        <p className="mt-2 text-white/70">Fă poze la logo, la bannerele de pe geam și la local. Culorile și serviciile se preiau automat.</p>

        {link ? (
          <div className="mt-8 rounded-2xl border border-[#7ee2a8]/40 bg-[#7ee2a8]/10 p-5">
            <p className="text-lg font-semibold">Demo-ul e gata</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="mt-2 block break-all text-[#7ee2a8] underline">{link}</a>
            <div className="mt-4 flex flex-col gap-2">
              <a href={link} target="_blank" rel="noopener noreferrer" className="flex min-h-[52px] items-center justify-center rounded-full bg-white font-semibold text-[#0b0a10]">Deschide demo-ul</a>
              <a href={`https://wa.me/?text=${encodeURIComponent(`Bună ziua! Așa ar putea arăta site-ul ${nume}: ${link}`)}`} className="flex min-h-[52px] items-center justify-center rounded-full border border-white/25 font-medium">Trimite pe WhatsApp</a>
              <button type="button" onClick={() => { setLink(null); setNume(""); setTelefon(""); setLogo([]); setBannere([]); setPoze([]); }} className="min-h-[52px] rounded-full border border-white/15 text-white/80">Încă un demo</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block text-sm text-white/70">Cod de acces
              <input value={code} onChange={(e) => setCode(e.target.value)} required type="password" className={box} />
            </label>
            <label className="block text-sm text-white/70">Domeniul firmei
              <select value={domeniu} onChange={(e) => setDomeniu(e.target.value)} className={box}>
                {DEMOS.map((d) => <option key={d.slug} value={d.slug} className="text-black">{d.domain}</option>)}
              </select>
            </label>
            <label className="block text-sm text-white/70">Numele firmei
              <input value={nume} onChange={(e) => setNume(e.target.value)} required className={box} />
            </label>
            <label className="block text-sm text-white/70">Telefonul firmei (opțional)
              <input value={telefon} onChange={(e) => setTelefon(e.target.value)} inputMode="tel" className={box} />
            </label>
            <label className="block text-sm text-white/70">Orașul
              <input value={oras} onChange={(e) => setOras(e.target.value)} className={box} />
            </label>
            <PhotoInput label="Logo" hint="De pe firmă, de pe geam sau de pe o carte de vizită." onChange={setLogo} count={logo.length} />
            <PhotoInput label="Bannere și afișe" hint="Cu servicii și prețuri. Până la 3 poze." multiple onChange={setBannere} count={bannere.length} />
            <PhotoInput label="Localul, produsele, lucrările" hint="Prima poză devine poza mare de sus. Până la 4 poze." multiple onChange={setPoze} count={poze.length} />
            {err && <p className="rounded-xl bg-red-500/15 p-3 text-sm text-red-200">{err}</p>}
            <button type="submit" disabled={busy} className="min-h-[56px] w-full rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF2E9A] text-[16px] font-semibold disabled:opacity-60">
              {busy ? "Se creează demo-ul… (~1 minut)" : "Creează demo-ul"}
            </button>
            <p className="text-xs text-white/50">Fă poze doar cu acordul firmei. Demo-ul nu apare în Google.</p>
          </form>
        )}
      </div>
    </main>
  );
}
