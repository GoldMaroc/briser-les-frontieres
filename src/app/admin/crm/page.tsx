import type { Metadata } from "next";
import AdminCrmClient from "@/components/pages/AdminCrmClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "CRM Contacts & Messagerie Pro — Espace Privé",
  description: "Gestion confidentielle des contacts, suivi relances et envoi d'e-mails pro Briser les Frontières.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminCrmPage() {
  return <AdminCrmClient />;
}
