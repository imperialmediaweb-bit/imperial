// Layout separat pentru demo-urile de prezentare (/demo): fără meniul Imperial Media,
// neindexat — sunt exemple pe care Bogdan le arată clienților, nu pagini pentru Google.
import "../globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";

const inter = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: "Exemplu de site — Imperial Media",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen font-sans antialiased" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
