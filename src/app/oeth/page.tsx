import { Metadata } from "next";
import Link from "next/link";
import OethSimulator from "@/components/ui/OethSimulator";
import ArrowIcon from "@/components/ui/ArrowIcon";
import {
  SMIC_HORAIRE_BRUT,
  SMIC_MENSUEL_BRUT,
  SMIC_DATE_VIGUEUR,
  OETH_BRACKETS,
  OETH_ELIGIBILITY_STATEMENT,
  formatEuros,
} from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Éligibilité & Simulateur OETH (Art. D5212-22)",
  description:
    "Simulez votre contribution OETH après la fin de l'écrêtement (1er janvier 2025) et calculez votre déduction de 30 % du coût de main-d'œuvre HT (art. D5212-22 du Code du travail).",
};

const OETH_FAQ = [
  {
    q: "Qu'est-ce qui change concrètement depuis la fin de l'écrêtement OETH ?",
    r: "Le dispositif transitoire d'écrêtement (qui limitait les hausses d'une année sur l'autre entre 2020 et 2024) a pris fin au 1er janvier 2025. Il ne s'applique plus depuis la déclaration DOETH relative à l'année 2025 (déclarée en DSN d'avril, échéances des 5 ou 15 mai). Les entreprises d'au moins 20 ETP sous le seuil légal de 6 % paient désormais une contribution calculée directement sur l'écart au taux légal, sans amortisseur.",
  },
  {
    q: "Comment fonctionne concrètement la déduction de 30 % HT en comptabilité et en DSN ?",
    r: "À l'issue de la mission, vous recevez une facture ventilée isolant la part main-d'œuvre HT ainsi qu'une attestation annuelle récapitulative. Votre service paie ou cabinet comptable reporte simplement 30 % de ce montant dans la DSN d'avril N+1 (échéances des 5 ou 15 mai), dans la limite du plafond légal applicable à votre taux d'emploi direct.",
  },
  {
    q: "Quels sont les plafonds légaux de déduction (50 % ou 75 %) ?",
    r: "Selon l'article D5212-22 du Code du travail, la déduction est plafonnée à 50 % du montant de votre contribution OETH brute si votre taux d'emploi direct est inférieur à 3 %, et portée à 75 % dès que ce taux atteint ou dépasse 3 %.",
  },
  {
    q: "Quand s'applique la contribution majorée à 1 500 × le SMIC horaire brut ?",
    r: "Conformément à l'article D5212-21 du Code du travail, au-delà de 3 années consécutives sans action (soit à compter de la 4e année), le coefficient est porté à 1 500 × le SMIC horaire brut par bénéficiaire manquant, quel que soit l'effectif de l'entreprise.",
  },
  {
    q: "Les interventions sur l'organisation du travail hybride sont-elles sécurisées URSSAF ?",
    r: "Oui. Les prestations sont contractuellement encadrées en B2B au titre des obligations légales de l'employeur en matière de prévention des risques professionnels (art. L4121-1 à L4121-3, DUERP) et de suivi de la charge de travail en télétravail (art. L1222-9), excluant tout risque de requalification en avantage en nature.",
  },
];

export default function OethPage() {
  const smicFormatted = SMIC_HORAIRE_BRUT.toFixed(2).replace(".", ",");
  const smicMensuelFormatted = new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(SMIC_MENSUEL_BRUT);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      {/* HERO OETH */}
      <section className="bg-[#0A1128] text-white pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-[#E2BA6E] text-[11px] font-mono font-bold uppercase tracking-wider">
            Obligation Légale Annuelle · Art. L5212-2, D5212-20, D5212-21 &amp; D5212-22
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl tracking-tight max-w-4xl leading-[1.08]">
            Éligibilité OETH :{" "}
            <span className="text-[#34D399]">30 % du coût de main-d&apos;œuvre HT déductibles.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {OETH_ELIGIBILITY_STATEMENT}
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
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Réserver un échange de diagnostic gratuit (45 min)</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MÉCANISME EN 3 ÉTAPES */}
      <section className="py-16 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              CADRE RÉGLEMENTAIRE DAF &amp; DRH
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Le mécanisme de déduction en 3 étapes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">01</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Fin de l&apos;écrêtement (≥ 20 ETP)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Depuis le 1er janvier 2025, la contribution annuelle est calculée sans amortisseur sur l&apos;écart au seuil légal de 6 % (400×, 500× ou 600× le SMIC horaire brut selon l&apos;effectif, art. D5212-20).
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">02</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Prestations éligibles (Art. D5212-22)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Les prestations intellectuelles de Briser les Frontières (Intervention Pilote, accompagnement C.O.M.E.S.) ouvrent droit à une déduction égale à <strong>30 % du coût de main-d&apos;œuvre HT</strong>.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
              <span className="text-3xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">03</span>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                Imputation nette en DSN d&apos;avril
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Déduction plafonnée à <strong>50 %</strong> de la contribution brute (si taux d&apos;emploi direct &lt; 3 %) ou <strong>75 %</strong> (si taux ≥ 3 %). <strong>Facture ventilée (part main-d&apos;œuvre) et attestation annuelle fournies</strong> pour votre DSN d&apos;avril (échéances des 5 ou 15 mai).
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

      {/* BARÈME OFFICIEL CALCULÉ DYNAMIQUEMENT */}
      <section className="py-16 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              BARÈME RÉGLEMENTAIRE · ART. D5212-20 &amp; D5212-21
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              Coût annuel par bénéficiaire manquant
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Calculé dynamiquement sur le SMIC horaire brut officiel de <strong>{smicFormatted} €</strong> au {SMIC_DATE_VIGUEUR} (soit {smicMensuelFormatted} € mensuel brut pour 151,67 h). Le SMIC retenu pour la DOETH est celui en vigueur au 31 décembre de l&apos;année déclarée.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A] shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-6 py-4">Effectif / Situation légale</th>
                  <th className="px-6 py-4">Coefficient légal</th>
                  <th className="px-6 py-4">Montant estimé (SMIC {smicFormatted} €)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {OETH_BRACKETS.map((row) => (
                  <tr
                    key={row.label}
                    className={row.isMajoration ? "bg-orange-50/70 dark:bg-orange-500/10" : ""}
                  >
                    <td className="px-6 py-4 font-semibold">
                      {row.label}{" "}
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        ({row.article})
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold">
                      × {row.coeff.toLocaleString("fr-FR")} SMIC horaire brut
                    </td>
                    <td
                      className={`px-6 py-4 font-mono font-extrabold ${
                        row.isMajoration
                          ? "text-red-700 dark:text-red-400"
                          : "text-[#C2410C] dark:text-orange-400"
                      }`}
                    >
                      {formatEuros(row.coeff * SMIC_HORAIRE_BRUT)} / an
                    </td>
                  </tr>
                ))}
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
                  <span className="text-[#087B53] dark:text-[#E2BA6E] font-mono text-lg shrink-0 group-open:rotate-45 transition-transform">
                    +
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
