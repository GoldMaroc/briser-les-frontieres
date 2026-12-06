import { Metadata } from "next";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Prendre Rendez-vous — Échange de cadrage gratuit (15 min)",
  description:
    "Réservez un échange de cadrage gratuit de 15 minutes avec Mounir Byar pour évaluer la pertinence d'une Intervention Pilote / Diagnostic Express pour votre PME (20 à 150 salariés).",
};

export default function RendezVousPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pt-16 pb-24 px-5 sm:px-8 lg:px-14">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087B53] dark:bg-[#34D399]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
              ÉCHANGE DE CADRAGE GRATUIT · 15 MINUTES · SANS ENGAGEMENT
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Planifiez votre échange de cadrage avec {SITE_CONFIG.founder}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Un échange direct de <strong>15 minutes</strong> (téléphone ou visioconférence) destiné aux dirigeants, DRH, DAF et responsables d&apos;exploitation pour vérifier si une <strong>Intervention Pilote / Diagnostic Express</strong> répond à vos priorités opérationnelles.
          </p>

          <div className="pt-1 flex flex-wrap justify-center items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <span>
              Ligne directe : <strong className="text-slate-900 dark:text-white">{SITE_CONFIG.phoneDisplay}</strong>
            </span>
            <span>•</span>
            <span>{SITE_CONFIG.address}</span>
            <span>•</span>
            <span className="text-[#087B53] dark:text-[#34D399] font-bold">✓ Méthode propriétaire C.O.M.E.S.</span>
          </div>
        </div>

        <AgendaDoctolib />
      </div>
    </div>
  );
}
