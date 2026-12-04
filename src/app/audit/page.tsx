import { Metadata } from "next";
import AuditClient from "@/components/pages/AuditClient";

export const metadata: Metadata = {
  title: "Auto-Évaluation de Charge Cognitive — Méthode C.O.M.E.S.",
  description:
    "Évaluez votre Indice de Souveraineté Cognitive en 2 minutes : charge extrinsèque, interruptions, Effet Zeigarnik et restauration attentionnelle. Audit complet C.O.M.E.S. payant, 100 % déduit en cas de poursuite.",
};

export default function AuditPage() {
  return <AuditClient />;
}
