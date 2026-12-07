import type { Metadata } from "next";
import AdminClient from "@/components/pages/AdminClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Espace Direction & Pilotage — Briser les Frontières",
  description: "Espace privé 2FA de Briser les Frontières : CRM Contacts & Messagerie Pro, Studio Rapport Diagnostic RPS (14 pages PDF), suivi des rendez-vous et diffusion réseaux sociaux.",
  robots: {
    index: false, // Ne jamais indexer l'espace d'administration sur les moteurs de recherche
    follow: false,
  },
};

export default function AdminPage() {
  return (
    <div className="relative p-2 sm:p-4 bg-midnight min-h-screen md:h-screen w-full md:w-screen md:overflow-hidden overflow-y-auto flex flex-col">
      {/* Gradients prestigieux thématiques */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-[radial-gradient(circle_at_30%_0%,var(--color-midnight-light)_0%,var(--color-midnight)_70%)] pointer-events-none" />

      <div className="w-full h-full mx-auto relative z-10 flex flex-col">
        <AdminClient />
      </div>
    </div>
  );
}
