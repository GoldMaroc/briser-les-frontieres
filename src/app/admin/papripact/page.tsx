import type { Metadata } from "next";
import AdminPapripactClient from "@/components/pages/AdminPapripactClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Module PAPRIPACT (CSE & Exports) — Espace Privé",
  description:
    "Création, pilotage, archivage 40 ans et exports PDF/XLSX/CSV/XML des PAPRIPACT clients Briser les Frontières.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPapripactPage() {
  return <AdminPapripactClient />;
}
