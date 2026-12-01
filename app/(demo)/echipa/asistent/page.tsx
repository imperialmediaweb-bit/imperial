"use client";

// Asistentul de vânzări al echipei (Bogdan): prețuri, oferte calculate, idei pe domenii,
// răspunsuri la obiecții. Neindexat (layout-ul (demo)); protejat cu codul DEMO_CODE.

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Send } from "lucide-react";

type Turn = { role: "user" | "assistant"; content: string };

const QUICK = [
  "Cât costă un magazin cu card și AWB?",
  "Ce idei îi propun unui salon?",
  "Clientul zice că e scump. Ce îi spun?",
  "Ce include Site Start?",
  "Ce cadouri primește clientul?",
  "Idei unice pentru un restaurant",
];

export default function AsistentEchipa() {
  const [code, setCode] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const rec = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    try { setCode(localStorage.getItem("demo-code") ?? ""); } catch {}
  }, []);

  async function ask(q: string) {
    if (!q.trim() || busy) return;
    try { localStorage.setItem("demo-code", code); } catch {}
    const next: Turn[] = [...turns, { role: "user", content: q.trim() }];
    setTurns(next); setText(""); setBusy(true);
    try {
      const r = await fetch("/api/echipa-asistent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, messages: next }) });
      const j = await r.json();
      setTurns([...next, { role: "assistant", content: j.reply ?? j.error ?? "Încearcă din nou." }]);
    } catch {
      setTurns([...next, { role: "assistant", content: "Nu am putut răspunde acum. Încearcă din nou." }]);
    } finally {
      setBusy(false);
      setTimeout(() => box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }), 50);
    }
  }

  function toggleMic() {
    if (listening) { rec.current?.stop(); return; }
    const W = window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any };
    const SR = W.SpeechRecognition ?? W.webkitSpeechRecognition;
    if (!SR) { alert("Microfonul nu merge în acest browser. Folosește dictarea de pe tastatură."); return; }
    const r = new SR();
    r.lang = "ro-RO"; r.interimResults = true; r.continuous = false;
    r.onresult = (e: any) => setText(Array.from(e.results).map((x: any) => x[0].transcript).join(" "));
    r.onend = () => setListening(false);
    rec.current = r; setListening(true); r.start();
  }

  return (
    <main className="flex min-h-[100svh] flex-col bg-[#0b0a10] text-white">
      <header className="border-b border-white/10 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">Imperial Media · echipă</p>
        <h1 className="text-xl font-semibold">Asistent de vânzări</h1>
        <label className="mt-2 block text-xs text-white/60">Cod de acces
          <input value={code} onChange={(e) => setCode(e.target.value)} type="password" className="mt-1 block min-h-[40px] w-full max-w-xs rounded-lg border border-white/15 bg-white/[0.06] px-3 text-[16px]" />
        </label>
      </header>

      <div ref={box} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {turns.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-[15px] text-white/80">
            Întreabă-mă orice: prețuri, oferte calculate, ce să propui unui client, idei unice pe domenii sau ce să răspunzi la obiecții. Prețurile sunt estimative; cel exact vine în ofertă.
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className={t.role === "user" ? "flex justify-end" : "flex"}>
            <p className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${t.role === "user" ? "bg-gradient-to-r from-[#FF6B1A] to-[#FF2E9A]" : "bg-white/[0.07]"}`}>{t.content}</p>
          </div>
        ))}
        {busy && <p className="text-sm text-white/50">Scrie…</p>}
      </div>

      <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-2">
        {QUICK.map((q) => (
          <button key={q} type="button" onClick={() => ask(q)} className="min-h-[40px] shrink-0 rounded-full border border-white/15 px-3 text-sm text-white/85">{q}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex gap-2 border-t border-white/10 p-3">
        <button type="button" onClick={toggleMic} aria-label={listening ? "Oprește microfonul" : "Pornește microfonul"} className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${listening ? "bg-red-500" : "bg-white/10"}`}>
          {listening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Scrie sau apasă microfonul…" className="min-h-[48px] flex-1 rounded-full border border-white/15 bg-white/[0.06] px-4 text-[16px]" />
        <button type="submit" disabled={busy} aria-label="Trimite" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF2E9A] disabled:opacity-50">
          <Send className="h-5 w-5" />
        </button>
      </form>
    </main>
  );
}
