"use client";

// Chat „Întreabă senatorul” pentru propunere: întrebări rapide + câmp liber.

import { useRef, useState } from "react";

type Turn = { role: "user" | "assistant"; content: string };

const QUICK = [
  "Ce legi a inițiat senatorul?",
  "În ce comisii lucrează?",
  "Cum pot cere o audiență?",
  "Am o problemă cu drumul din comuna mea",
];

export function SenatorChat({ accent = "#0b2a5b" }: { accent?: string }) {
  const [turns, setTurns] = useState<Turn[]>([
    { role: "assistant", content: "Bună ziua! Sunt asistentul de pe site. Vă pot spune ce face senatorul în Senat sau vă pot ajuta să trimiteți o problemă cabinetului." },
  ]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  async function ask(q: string) {
    if (!q.trim() || busy) return;
    const next: Turn[] = [...turns, { role: "user", content: q.trim() }];
    setTurns(next); setText(""); setBusy(true);
    try {
      const r = await fetch("/api/propunere-asistent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const j = await r.json();
      setTurns([...next, { role: "assistant", content: j.reply ?? j.error ?? "Încercați din nou." }]);
    } catch {
      setTurns([...next, { role: "assistant", content: "Nu am putut răspunde acum. Încercați din nou." }]);
    } finally {
      setBusy(false);
      setTimeout(() => box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-white" style={{ borderColor: "rgba(11,42,91,0.15)" }}>
      <div className="px-5 py-3 text-sm font-semibold text-white" style={{ background: accent }}>Întreabă senatorul · asistent AI</div>
      <div ref={box} className="max-h-80 space-y-3 overflow-y-auto p-4">
        {turns.map((t, i) => (
          <div key={i} className={t.role === "user" ? "flex justify-end" : "flex"}>
            <p className="max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed" style={t.role === "user" ? { background: accent, color: "#fff" } : { background: "#eef2f8", color: "#0f1f3a" }}>
              {t.content}
            </p>
          </div>
        ))}
        {busy && <p className="text-sm text-[#5a6a82]">Scrie…</p>}
      </div>
      <div className="flex flex-wrap gap-2 border-t px-4 py-3" style={{ borderColor: "rgba(11,42,91,0.1)" }}>
        {QUICK.map((q) => (
          <button key={q} type="button" onClick={() => ask(q)} className="min-h-[40px] rounded-full border px-3 text-sm" style={{ borderColor: "rgba(11,42,91,0.2)", color: accent }}>{q}</button>
        ))}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex gap-2 border-t p-3" style={{ borderColor: "rgba(11,42,91,0.1)" }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Scrieți o întrebare…" className="min-h-[48px] flex-1 rounded-full border px-4 text-[16px]" style={{ borderColor: "rgba(11,42,91,0.2)" }} />
        <button type="submit" disabled={busy} className="min-h-[48px] rounded-full px-5 font-semibold text-white disabled:opacity-50" style={{ background: accent }}>Trimite</button>
      </form>
    </div>
  );
}
