import type { Metadata } from "next";
import { PremiumHome } from "@/components/premium/PremiumHome";

// Previzualizare: noua primă pagină. Neindexată până o aprobă Ionuț.
export const metadata: Metadata = {
  title: "Imperial Media — Tu ai ideea. Noi o aducem la viață.",
  robots: { index: false, follow: false },
};

export default function NouPage() {
  return <PremiumHome />;
}
