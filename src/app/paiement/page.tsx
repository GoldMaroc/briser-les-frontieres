import { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Modalités de Facturation & Financement — Briser les Frontières",
  description:
    "Facturation B2B avec attestation OETH 30 % (Art. D5212-22), commande publique B2G et facturation directe Particuliers avec audit initial 100 % déduit en cas de poursuite C.O.M.E.S.",
};

export default function PaiementPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            FACTURATION &amp; AVANTAGES FISCAUX
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Modalités de Règlement &amp; Financement
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Chaque mission débute par un audit initial payant, intégralement déduit (100 %) si la démarche se poursuit avec la méthode C.O.M.E.S.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399] uppercase">B2B · Entreprises</span>
            <h2 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Facture &amp; Attestation OETH</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Virement bancaire sur devis / bon de commande, accompagné de la facture ventilée main-d&apos;œuvre TIH et de l&apos;attestation DSN pour la déduction OETH de 30 % (Art. D5212-22).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-amber-800 dark:text-[#E2BA6E] uppercase">B2G · Institutions</span>
            <h2 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Chorus Pro &amp; Conventions</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Facturation conforme aux marchés publics, conventions France Travail, Conseils Départementaux, Missions Locales et appels à projets FSE+.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399] uppercase">Particuliers · Life-Reset</span>
            <h2 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Facturation Directe &amp; Audit Déduit</h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Règlement par virement bancaire ou carte bancaire sur facture directe (tarifs horaires transparents à partir de 60 €/h). L&apos;Audit d&apos;Immersion initial (60 €) est 100 % déduit en cas de poursuite avec la méthode C.O.M.E.S.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
          >
            <span>Réserver mon audit (100 % déductible)</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/oeth#simulateur"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
          >
            <span>Simuler ma déduction OETH</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
