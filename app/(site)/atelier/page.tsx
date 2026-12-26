import type { Metadata } from "next";
import { AtelierHome } from "@/components/atelier/AtelierHome";

// Mostră: noua primă pagină „Fabrica live”. Neindexată până o aprobă Ionuț.
export const metadata: Metadata = {
  title: "Imperial Media — Atelier",
  robots: { index: false, follow: false },
};

export default function AtelierPage() {
  return <AtelierHome />;
}
