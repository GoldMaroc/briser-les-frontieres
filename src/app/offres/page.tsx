import { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Nos Offres & Accompagnements — B2B, B2G & Particuliers",
  description:
    "Solutions Briser les Frontières : Méthode C.O.M.E.S. Entreprises (déductible OETH 30 %), Dispositifs B2G (France Travail) et Protocole Life-Reset Individuel.",
};

export default function OffresPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
      <div className="max-w-[1320px] mx-auto space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            CATALOGUE OFFICIEL DES PRESTATIONS
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Trois pôles d&apos;intervention, une seule exigence.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            L&apos;audit initial est payant et <strong>100 % déduit</strong> si vous poursuivez avec la méthode <strong>C.O.M.E.S.</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1128] hover:bg-[#087B53] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
            >
              <span>↓ Télécharger la Brochure 2026–2027 (33 pages · PDF)</span>
            </a>
            <a
              href="/downloads/Briser-les-Frontieres-Plaquette-3-Volets-2026-2027.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
            >
              <span>↓ Plaquette Commerciale 3 Volets (PDF)</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-lg flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">Pôle 1 · B2B Entreprises</span>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Méthode C.O.M.E.S. (Niveaux 1, 2 &amp; 3)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Ergonomie cognitive, prévention des RPS et aménagement du télétravail (Art. L1222-9) avec déduction fiscale de <strong>30 % sur votre contribution OETH</strong>.
              </p>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-white/10">
                <div>• Niveau 1 (1 mois) : 1 500 € – 3 500 € HT</div>
                <div>• Niveau 2 (3 mois) : 5 000 € – 9 000 € HT</div>
                <div>• Niveau 3 (9 mois / 144h) : 21 600 € – 36 000 € HT</div>
              </div>
            </div>
            <Link
              href="/services/b2b"
              className="w-full py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-center text-xs font-heading font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>Explorer l&apos;offre B2B</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase font-bold text-amber-800 dark:text-[#E2BA6E]">Pôle 2 · B2G Institutions</span>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Levée des Freins Cognitifs à l&apos;Emploi
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Interventions en cohortes Niveau 1 (Piliers Clarifier &amp; Organiser) pour France Travail, Conseils Départementaux, Missions Locales et Cap Emploi.
              </p>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-white/10">
                <div>• Par bénéficiaire : 800 € – 1 500 € HT</div>
                <div>• Lot type 50 bénéficiaires : 50 000 € – 75 000 €</div>
                <div>• Financement : Marchés publics / AAP / FSE+</div>
              </div>
            </div>
            <Link
              href="/services/b2g"
              className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-[#087B53] text-white text-center text-xs font-heading font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>Explorer l&apos;offre B2G</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-8 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">Pôle 3 · Particuliers</span>
              <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Protocole « Life-Reset » (8 Piliers)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Accompagnement individuel à domicile (Reims) ou en visio. Audit d&apos;Immersion 60 min payant et <strong>100 % déduit</strong> si poursuite C.O.M.E.S.
              </p>
              <div className="text-xs font-mono text-slate-700 dark:text-slate-300 space-y-1.5 pt-2 border-t border-slate-200 dark:border-white/10">
                <div>• Audit d&apos;Immersion (60 min) : 60 € (déductible)</div>
                <div>• Horaires standards : 60 € / h</div>
                <div>• Veille nocturne / week-end : 75 € à 150 € / h</div>
              </div>
            </div>
            <Link
              href="/particuliers"
              className="w-full py-3.5 rounded-full border-2 border-[#087B53] text-[#087B53] hover:bg-[#087B53] hover:text-white text-center text-xs font-heading font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
            >
              <span>Explorer Life-Reset</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
