import type { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Espace Client C.O.M.E.S.® — Suivi & Livrables",
  description:
    "Accédez à votre espace confidentiel Briser les Frontières : suivi de l'Indice de Souveraineté Cognitive, fiches SOP, factures ventilées et attestations OETH.",
};

export default function EspaceClientPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/15 shadow-xl space-y-6 text-center">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-heading text-xs font-bold uppercase tracking-wider">
            Espace Confidentiel RGPD
          </span>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Espace Client C.O.M.E.S.®
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto">
            Retrouvez votre cartographie cognitive 360°, l&apos;évolution de votre Indice de Souveraineté Cognitive, vos fiches SOP personnalisées et vos attestations OETH DSN via votre lien d&apos;accès sécurisé.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              <span>Accéder à mon dossier</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
            >
              <span>Réserver un audit initial</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0D1B2A]/60 border border-slate-200 dark:border-white/10">
            <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">Cartographie 72 h</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Diagnostic initial &amp; priorités d&apos;action</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0D1B2A]/60 border border-slate-200 dark:border-white/10">
            <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">Fiches SOP &amp; Suivi</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Protocoles C.O.M.E.S. &amp; mesure avant/après</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#0D1B2A]/60 border border-slate-200 dark:border-white/10">
            <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">Attestations OETH</div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Factures ventilées prêtes pour la DSN d&apos;avril</p>
          </div>
        </div>
      </div>
    </div>
  );
}
