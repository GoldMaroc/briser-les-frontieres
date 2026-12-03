import { Metadata } from "next";
import AuditClient from "@/components/pages/AuditClient";

export const metadata: Metadata = {
  title: "Diagnostic de Charge Cognitive Gratuit — Méthode C.O.M.E.S.",
  description:
    "Évaluez votre Indice de Souveraineté Cognitive en 2 minutes : charge extrinsèque, interruptions, Effet Zeigarnik et restauration attentionnelle.",
};

export default function AuditPage() {
  return <AuditClient />;
}
