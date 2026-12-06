import { Metadata } from "next";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

export const metadata: Metadata = {
  title: "Prendre Rendez-vous — Audit & Cadrage | Briser les Frontières",
  description:
    "Réservez votre audit ou cadrage stratégique B2B/OETH, B2G ou Individuel Life-Reset avec Mounir BYAR. L'audit initial est payant et intégralement déduit si vous poursuivez avec la méthode C.O.M.E.S.",
};

export default function RendezVousPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pt-16 pb-24 px-5 sm:px-8 lg:px-14">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087B53] dark:bg-[#34D399]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
              AUDIT PAYANT · 100 % DÉDUIT SI POURSUITE C.O.M.E.S.
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Planifiez votre Audit avec Mounir BYAR
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Sélectionnez votre profil : <strong>Entreprise B2B / OETH</strong>, <strong>Institution publique B2G</strong> ou <strong>Particulier Life-Reset</strong>. Le montant de l&apos;audit initial est <strong>intégralement déduit</strong> si vous poursuivez avec la méthode <strong>C.O.M.E.S.</strong>
          </p>

          <div className="pt-1 flex flex-wrap justify-center items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400">
            <span>📞 Ligne directe : <strong className="text-slate-900 dark:text-white">06 15 17 77 02</strong></span>
            <span>•</span>
            <span>📍 1 Rue Charles Marq, 51100 Reims</span>
            <span>•</span>
            <span className="text-[#087B53] dark:text-[#34D399] font-bold">✓ Méthode propriétaire C.O.M.E.S.</span>
          </div>
        </div>

        <AgendaDoctolib />
      </div>
    </div>
  );
}
