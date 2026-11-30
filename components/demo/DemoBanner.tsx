// Banda fixă de sus: arată clar că e un exemplu / o propunere făcută de Imperial Media.
import Link from "next/link";

export function DemoBanner({ forName, subtle }: { forName?: string; subtle?: boolean }) {
  if (subtle) {
    // variantă discretă, pentru propunerile către persoane publice: o linie subțire, fără buton
    return (
      <div className="bg-[#081f45] px-4 py-1.5 text-center text-[11.5px] tracking-wide text-white/70">
        Propunere de site{forName ? ` pentru ${forName}` : ""} · realizată de <a href="https://imperial-media.ro" className="text-[#f2b705] underline-offset-2 hover:underline">Imperial Media</a>
      </div>
    );
  }
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between gap-3 bg-[#0b0a10] px-4 py-2.5 text-[13px] text-white shadow-lg">
      <p className="min-w-0 leading-snug">
        {forName ? (
          <>
            <span className="font-semibold">Propunere de site pentru {forName}</span>
            <span className="text-white/70"> · realizată de Imperial Media</span>
          </>
        ) : (
          <>
            <span className="font-semibold">Exemplu de site realizat de Imperial Media</span>
            <span className="hidden text-white/70 sm:inline"> · aici apare firma ta · 0741 970 247</span>
          </>
        )}
      </p>
      <Link
        href="https://imperial-media.ro/estimare"
        className="shrink-0 rounded-full bg-gradient-to-r from-[#FF6B1A] to-[#FF2E9A] px-4 py-2 text-[13px] font-semibold text-white"
      >
        {forName ? "Vreau site-ul" : "Vreau site-ul meu"}
      </Link>
    </div>
  );
}
