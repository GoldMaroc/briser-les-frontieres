import { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Services Entreprises (B2B) — Prévention RPS, Méthode C.O.M.E.S. & OETH",
  description:
    "Accompagnement B2B sur-mesure pour DRH, DAF, Missions Handicap et Managers. 3 niveaux d'intervention C.O.M.E.S. conformes Art. L1222-9 et déductibles OETH à hauteur de 30 %.",
};

const B2B_LEVELS = [
  {
    level: "Niveau 1",
    title: "Audit & Quick Wins",
    duration: "1 mois · 2 à 4 jours",
    pillars: "Piliers C (Clarifier) & O (Organiser)",
    priceBrut: "1 500 € – 3 500 € HT",
    priceNet: "1 050 € – 2 450 € net après OETH*",
    target: "Équipes sous pic de charge · Pilote COMEX / DRH",
    points: [
      "Audit complet d'ergonomie cognitive du poste (bureau / télétravail)",
      "Cartographie de charge cognitive livrée sous 72 h",
      "Tri radical, élimination de l'entropie visuelle et clôture des boucles ouvertes (Zeigarnik)",
      "Budget compatible délégation DRH / Manager sans validation COMEX",
    ],
  },
  {
    level: "Niveau 2",
    title: "Exosquelette Logistique",
    duration: "3 mois",
    pillars: "Piliers C, O, M (Maîtriser) & E (Énergiser)",
    priceBrut: "5 000 € – 9 000 € HT",
    priceNet: "3 500 € – 6 300 € net après OETH*",
    target: "Middle-management & Talents stratégiques",
    featured: true,
    points: [
      "Intégralité du Niveau 1 + automatisation des routines documentaires",
      "Protocoles d'hygiène numérique anti-hyperconnexion et anti-multitâche",
      "Sanctuarisation de zones de restauration attentionnelle (Théorie ART de Kaplan)",
      "Rapport d'impact RH et indicateurs cognitifs à 90 jours",
    ],
  },
  {
    level: "Niveau 3",
    title: "Programme Premium",
    duration: "9 mois · 144 heures",
    pillars: "Intégralité C.O.M.E.S. + Pilier S (Stabiliser)",
    priceBrut: "21 600 € – 36 000 € HT",
    priceNet: "15 120 € – 25 200 € net après OETH*",
    target: "Dirigeants (C-Level) & Retour post-burn-out",
    points: [
      "Ancrage comportemental long terme et transfert total d'autonomie",
      "Métrologie environnementale continue : Qualité de l'Air Intérieur (CO2, COV, hygrométrie)",
      "Tableaux de bord mensuels et revues trimestrielles de direction",
      "Rapport SROI annuel certifié et documentation complète DSN / OETH",
    ],
  },
];

export default function ServicesB2BPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO B2B */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[var(--border)] bg-gradient-to-b from-slate-50 to-white dark:from-[#0A1128] dark:to-[#0D1B2A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] text-[11px] font-mono font-bold uppercase tracking-wider">
            Secteur Privé — Entreprises, ETI &amp; Grands Comptes
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight max-w-4xl leading-[1.08]">
            Protégez le <span className="text-[#087B53] dark:text-[#34D399]">capital cérébral</span> de vos équipes tout en optimisant votre OETH.
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
            Contrairement aux approches QVCT immatérielles, Briser les Frontières intervient directement sur la matérialité de l&apos;espace de travail et de télétravail pour réduire la charge cognitive extrinsèque, prévenir les arrêts longs et générer jusqu&apos;à <strong>30 % de déduction OETH</strong>.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Demander un devis / pilote</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/oeth#simulateur"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Simuler ma déduction OETH</span>
            </Link>
          </div>
        </div>
      </section>

      {/* LES 3 NIVEAUX D'OFFRES B2B */}
      <section className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              ARCHITECTURE D&apos;OFFRES GRADUÉE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
              3 Niveaux de Déploiement C.O.M.E.S.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
              Chaque devis est systématiquement assorti d&apos;une simulation du coût net après imputation de la déduction OETH de 30 % (Art. D5212-22).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {B2B_LEVELS.map((offer) => (
              <div
                key={offer.level}
                className={`p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] flex flex-col justify-between space-y-6 relative ${
                  offer.featured
                    ? "border-2 border-[#087B53] shadow-xl"
                    : "border-2 border-slate-300 dark:border-white/15 shadow-sm"
                }`}
              >
                {offer.featured && (
                  <div className="absolute -top-3 right-6 bg-[#087B53] text-white text-[10px] font-heading font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                    Cœur de cible Managers
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold">
                    <span className="text-[#087B53] dark:text-[#34D399] uppercase">{offer.level}</span>
                    <span className="text-slate-500 dark:text-slate-400">{offer.duration}</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                    {offer.title}
                  </h3>
                  <p className="text-xs font-mono font-bold text-amber-800 dark:text-[#E2BA6E]">
                    {offer.pillars}
                  </p>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                    <div className="text-xl font-heading font-extrabold text-slate-900 dark:text-white">
                      {offer.priceBrut}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399] mt-0.5">
                      {offer.priceNet}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Cible : {offer.target}
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {offer.points.map((pt) => (
                      <li key={pt} className="flex gap-2">
                        <span className="text-[#087B53] dark:text-[#34D399] font-bold">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/rendez-vous"
                  className={`w-full py-3 rounded-full text-center text-xs font-heading font-bold uppercase tracking-wider transition-all ${
                    offer.featured
                      ? "bg-[#087B53] hover:bg-[#065F41] text-white"
                      : "bg-slate-900 hover:bg-[#087B53] dark:bg-white/10 dark:hover:bg-[#E2BA6E] dark:hover:text-[#0A1128] text-white"
                  }`}
                >
                  Cadrer ce niveau →
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-6">
            * Estimation indicative après application de la déduction OETH de 30 % sur la part main-d&apos;œuvre HT (Art. D5212-22), dans la limite des plafonds légaux (50 % ou 75 %).
          </p>
        </div>
      </section>

      {/* PAR DÉCIDEUR : DRH / DAF / MANAGERS / COLLABORATEURS */}
      <section className="py-16 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              CONVERGENCE TRIPARTITE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Des bénéfices mesurables pour chaque direction
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-[11px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">DRH &amp; QVCT</span>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Prévention RPS &amp; DUERP</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Diagnostic anonymisé par service livré sous 72 h, réduction de l&apos;absentéisme (−23 % en moyenne), plan de prévention intégrable au DUERP et sécurisation des retours post-arrêt long.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-[11px] font-mono uppercase font-bold text-amber-800 dark:text-[#E2BA6E]">DAF &amp; Achats</span>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">ROI Fiscal &amp; Sécurité URSSAF</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Conversion directe d&apos;une pénalité OETH en investissement utile (30 % HT déductibles), packaging juridique blindé Art. L1222-9 / CESU préfinancé contre tout risque de requalification en avantage en nature.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-[11px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">Managers</span>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Pilotage sans surcharge</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Outils de délégation intelligente, protocoles de réunions efficaces, rituels d&apos;équipe protecteurs et détection précoce des signaux de fatigue décisionnelle.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-[11px] font-mono uppercase font-bold text-amber-800 dark:text-[#E2BA6E]">Mission Handicap &amp; RSE</span>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Achats inclusifs &amp; SROI (DPEF)</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Recours à une prestation intellectuelle de haut niveau portée par un Travailleur Indépendant Handicapé (TIH), valorisable directement dans votre Déclaration de Performance Extra-Financière.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
