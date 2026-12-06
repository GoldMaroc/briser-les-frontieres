import { Metadata } from "next";
import Link from "next/link";
import OethSimulator from "@/components/ui/OethSimulator";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Déduction OETH & Simulateur en Ligne pour Entreprises (Art. D5212-22)",
  description:
    "Simulez votre contribution OETH après la fin de l'écrêtement (1er janvier 2025) et découvrez les leviers légaux mobilisables par les entreprises (maintien en emploi, dépenses déductibles, achats inclusifs jusqu'à 30 % HT).",
};

const OETH_FAQ = [
  {
    q: "Qu'est-ce qui change concrètement depuis la fin de l'écrêtement OETH ?",
    r: "Le dispositif transitoire d'écrêtement (qui limitait les hausses d'une année sur l'autre entre 2020 et 2024) a pris fin au 1er janvier 2025. Il ne s'applique donc plus depuis la déclaration DOETH relative à l'année 2025 (déclarée au printemps 2026 via la DSN d'avril, échéances des 5 ou 15 mai). Les entreprises d'au moins 20 ETP qui n'atteignent pas le seuil légal de 6 % paient désormais une contribution calculée directement sur l'écart réel au taux légal, sans plafonnement ni lissage transitoire.",
  },
  {
    q: "Quels sont les 3 leviers légaux pour réduire la contribution OETH ?",
    r: "Les employeurs peuvent activer trois leviers cumulables : (1) l'embauche et le maintien dans l'emploi de bénéficiaires (RQTH, etc.), (2) la sous-traitance et les achats inclusifs selon les règles de déductibilité en vigueur (Art. D5212-22 : jusqu'à 30 % du coût HT main-d'œuvre auprès d'Entreprises Adaptées, d'ESAT ou de prestataires éligibles), et (3) les dépenses déductibles autorisées (diagnostics/travaux d'accessibilité, actions de sensibilisation ou de formation, prestations d'accompagnement).",
  },
  {
    q: "Quels sont les plafonds légaux de déduction (50 % ou 75 %) ?",
    r: "Selon l'Article D5212-22, la déduction issue des contrats éligibles du secteur adapté/protégé est plafonnée à 50 % du montant total de votre contribution OETH si votre taux d'emploi direct de travailleurs handicapés est inférieur à 3 %, et portée à 75 % dès que ce taux atteint ou dépasse 3 %.",
  },
  {
    q: "Quand et comment s'effectue la déclaration nette en DSN ?",
    r: "La déclaration annuelle DOETH s'effectue en N+1 dans la DSN d'avril (échéances des 5 ou 15 mai) et porte sur le montant net de contribution après déductions autorisées. Briser les Frontières intègre ces enjeux OETH dès le cadrage de votre entreprise afin d'articuler au mieux prévention RPS, maintien dans l'emploi et dispositifs déductibles auxquels vous pouvez prétendre.",
  },
  {
    q: "Les interventions au domicile du salarié en télétravail sont-elles sécurisées URSSAF ?",
    r: "Oui. Les missions sont contractuellement encadrées au titre des obligations légales de l'employeur en matière d'ergonomie, de prévention des risques et de conformité du poste de télétravail (Articles L4121-1 à L4121-3 et L1222-9 du Code du travail), dans un cadre B2B strict excluant tout risque de requalification en avantage en nature.",
  },
];

export default function OethPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO URGENCE OETH */}
      <section className="bg-[#0A1128] text-white pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-[11px] font-mono font-bold uppercase tracking-wider">
            Obligation Légale Annuelle · Art. D5212-22 du Code du Travail
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight max-w-4xl leading-[1.08]">
            Transformez votre contribution OETH en{" "}
            <span className="text-[#34D399]">investissement cognitif rentable.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Le dispositif transitoire d&apos;écrêtement OETH (2020–2024) a pris fin au <strong className="text-white">1er janvier 2025</strong> et ne s&apos;applique plus depuis la DOETH 2025 (déclarée au printemps 2026 via la DSN d&apos;avril, échéances des 5 ou 15 mai). Calcul désormais <strong className="text-white">sans amortisseur ni lissage</strong> : Briser les Frontières intègre pleinement ces enjeux OETH dans son accompagnement des entreprises pouvant mobiliser les dispositifs de déduction légaux (maintien en emploi, dépenses déductibles et achats inclusifs jusqu&apos;à{" "}
            <strong className="text-[#E2BA6E]">30 % du montant HT</strong>).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#simulateur"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Lancer le simulateur OETH</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Demander un chiffrage DAF / DRH</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MÉCANISME EN 3 ÉTAPES */}
      <section className="py-16 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              INGÉNIERIE RÉGLEMENTAIRE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Le mécanisme de déduction en 3 étapes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">01</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Calcul sans amortisseur (≥ 20 ETP)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Sans l&apos;écrêtement transitoire (terminé le 1er janvier 2025, effectif dès la DOETH 2025 / DSN d&apos;avril 2026), l&apos;écart au seuil légal de 6 % est facturé au tarif plein (400, 500 ou 600 × SMIC horaire par unité manquante).
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">02</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Les 3 leviers de réduction légaux
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Embauche &amp; maintien dans l&apos;emploi, dépenses déductibles autorisées (formation, sensibilisation, accompagnement) et <strong>sous-traitance inclusive (EA / ESAT / prestataires éligibles)</strong> permettant aux entreprises d&apos;activer jusqu&apos;à <strong>30 % de déduction HT</strong> (Art. D5212-22).
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">03</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Déclaration nette en DSN d&apos;avril
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Imputation jusqu&apos;à 50 % (taux direct &lt; 3 %) ou <strong>75 %</strong> (taux direct ≥ 3 %) lors de la DSN d&apos;avril N+1 (échéances des <strong>5 ou 15 mai</strong>) sur présentation des attestations officielles de vos prestataires éligibles (EA / ESAT / travailleurs indépendants bénéficiaires). Briser les Frontières intervient hors statut EA/ESAT/TIH sur la prévention DUERP et le maintien dans l&apos;emploi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIMULATEUR INTERACTIF */}
      <section id="simulateur" className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <OethSimulator />
        </div>
      </section>

      {/* BARÈME OFFICIEL */}
      <section className="py-16 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
          <div className="text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              BARÈME RÉGLEMENTAIRE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Coût annuel d&apos;un travailleur handicapé manquant
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A] shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-6 py-4">Effectif / Situation légale</th>
                  <th className="px-6 py-4">Coefficient légal (Code du travail)</th>
                  <th className="px-6 py-4">Estimation / unité manquante (SMIC 12,51 € au 1er déc. 2026)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                <tr>
                  <td className="px-6 py-4 font-semibold">20 à 249 salariés</td>
                  <td className="px-6 py-4 font-mono font-bold">× 400 SMIC horaire brut</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#C2410C] dark:text-orange-400">5 004 € / an</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">250 à 749 salariés</td>
                  <td className="px-6 py-4 font-mono font-bold">× 500 SMIC horaire brut</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#C2410C] dark:text-orange-400">6 255 € / an</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">750 salariés et plus</td>
                  <td className="px-6 py-4 font-mono font-bold">× 600 SMIC horaire brut</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#C2410C] dark:text-orange-400">7 506 € / an</td>
                </tr>
                <tr className="bg-orange-50/70 dark:bg-orange-500/10">
                  <td className="px-6 py-4 font-semibold">Au-delà de 3 années consécutives sans action (soit à compter de la 4e année · Art. D5212-21)</td>
                  <td className="px-6 py-4 font-mono font-bold">× 1 500 SMIC horaire brut</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-red-700 dark:text-red-400">18 765 € / an</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ OETH */}
      <section className="py-16">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="text-center mb-8">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              QUESTIONS FRÉQUENTES DAF &amp; DRH
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Tout comprendre sur la déduction OETH
            </h2>
          </div>

          <div className="space-y-3">
            {OETH_FAQ.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 overflow-hidden"
              >
                <summary className="px-6 py-4 font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer flex items-center justify-between gap-4 select-none">
                  <span>{item.q}</span>
                  <span className="text-[#087B53] dark:text-[#E2BA6E] font-mono group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5">
                  {item.r}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
