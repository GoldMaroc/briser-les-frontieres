import type { Metadata } from "next";
import AdminMissionsClient from "@/components/pages/AdminMissionsClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Missions & Rapports B2B (6 Modules) — Espace Privé",
  description:
    "Hub Dossier Client BLF : Diagnostic Score 24, Note DUERP/PAPRIPACT, Feuille de Route C.O.M.E.S., Ateliers, Synthèse Individuelle et Bilan d'Impact +6 mois.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminMissionsPage() {
  return <AdminMissionsClient />;
}
