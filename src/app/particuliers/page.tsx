import { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Particuliers (SAP) — Protocole Life-Reset & 8 Piliers (−50 % URSSAF)",
  description:
    "Organisme de Services à la Personne déclaré NOVA (SIREN 513 852 020). Protocole Life-Reset sur 8 piliers, Audit d'Immersion 60 min offert et Avance Immédiate URSSAF (-50 % immédiat). Grand Reims.",
};

const EIGHT_PILLARS = [
  {
    num: "I",
    title: "Gouvernance Administrative & Logistique",
    desc: "Assainissement des passifs (courriers, CAF, impôts), structuration documentaire, optimisation budgétaire et intermédiation avec les organismes tiers.",
  },
  {
    num: "II",
    title: "Management Familial & Éducatif",
    desc: "Ingénierie du rythme des enfants, soutien scolaire, accompagnement dans les déplacements et sécurisation des routines familiales.",
  },
  {
    num: "III",
    title: "Architecture de l'Espace & Habitat",
    desc: "Désencombrement physique, ergonomie du cadre de vie, entretien de la maison et petits travaux (dans les plafonds réglementaires SAP).",
  },
  {
    num: "IV",
    title: "Ingénierie & Optimisation Nutritionnelle",
    desc: "Planification alimentaire, logistique des courses, préparation de repas et rééducation culinaire pour stabiliser l'énergie quotidienne.",
  },
  {
    num: "V",
    title: "Ingénierie de la Vitalité (Équilibre Vital)",
    desc: "Remise en mouvement adaptée, assistance temporaire, assistance informatique et restauration de la confiance par l'action concrète.",
  },
  {
    num: "VI",
    title: "Coaching d'Excellence & Motivation",
    desc: "Neutralisation de l'isolement et des biais cognitifs négatifs, régulation du Système d'Activation Réticulaire (SAR) et relance de la dynamique sociale.",
  },
  {
    num: "VII",
    title: "Protocole Hygiène de Vie & Soins du Soi",
    desc: "Réactivation des rituels d'hygiène corporelle et mentale, gestion du linge et restauration du cadre de dignité personnelle.",
  },
  {
    num: "VIII",
    title: "Veille Stratégique (06h30 – 01h00)",
    desc: "Monitoring opérationnel étendu, vigilance temporaire à domicile et soutien actif sur une amplitude horaire unique pour ancrer durablement les nouveaux rituels.",
  },
];

const SAP_RATES = [
  { period: "Engagement Standard", hours: "06h30 — 21h00", brut: "60 € / h", net: "30 € / h" },
  { period: "Vigilance Nocturne", hours: "21h00 — 01h00", brut: "75 € / h", net: "37,50 € / h" },
  { period: "Disponibilité Samedi", hours: "Toute la journée", brut: "110 € / h", net: "55 € / h" },
  { period: "Urgence Dimanche", hours: "Toute la journée", brut: "150 € / h", net: "75 € / h" },
];

export default function ParticuliersPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO LIFE-RESET SAP */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[var(--border)] bg-gradient-to-b from-slate-50 to-white dark:from-[#0A1128] dark:to-[#0D1B2A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] text-[11px] font-mono font-bold uppercase tracking-wider">
              Organisme de Services à la Personne (OSP NOVA) · SIREN 513 852 020
            </span>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-600/30 text-amber-800 dark:text-[#E2BA6E] text-[11px] font-mono font-bold uppercase tracking-wider">
              Avance Immédiate URSSAF −50 %
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight max-w-4xl leading-[1.08]">
            Protocole <span className="text-[#087B53] dark:text-[#34D399]">« Life-Reset »</span> : restructurez votre environnement et reprenez la maîtrise.
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
            Face au burn-out, à la phobie administrative, à l&apos;isolement ou à une période de transition difficile, l&apos;aide ménagère classique ne suffit pas. Nous déployons une ingénierie de vie globale sur <strong>8 piliers</strong>, fondée sur la régulation cognitive (SAR), avec <strong>50 % pris en charge immédiatement par l&apos;État</strong>.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Réserver l&apos;Audit d&apos;Immersion 60 min (Offert)</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#tarifs-sap"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Voir les tarifs nets (−50 %)</span>
            </a>
          </div>
        </div>
      </section>

      {/* LES 8 PILIERS LIFE-RESET */}
      <section className="py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              GOUVERNANCE &amp; RÉACTIVATION DE VIE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
              Les 8 Piliers du Protocole Life-Reset
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              En agissant simultanément sur les stimuli externes (habitat, administration, nutrition, routines), nous abaissons la surcharge du Système d&apos;Activation Réticulaire (SAR) et restaurons une autonomie durable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EIGHT_PILLARS.map((p) => (
              <div
                key={p.num}
                className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 hover:border-[#087B53] transition-all space-y-3"
              >
                <span className="inline-flex w-9 h-9 rounded-lg bg-[#087B53]/10 text-[#087B53] dark:text-[#E2BA6E] items-center justify-center font-mono font-bold text-xs">
                  {p.num}
                </span>
                <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIT IMMERSION 60 MIN + GRILLE TARIFAIRE SAP */}
      <section id="tarifs-sap" className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] font-bold">
                ARTICLE 2 DU CONTRAT · CLAUSE DE DÉSENGAGEMENT LIBRE
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl">
                Audit Stratégique d&apos;Immersion de 60 minutes offert
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Mounir BYAR réalise gratuitement une cartographie multisectorielle de vos 8 piliers et structure votre feuille de route. À l&apos;issue de cette session, vous restez 100 % libre de ne pas poursuivre sans aucun honoraire exigé.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
              >
                <span>Planifier mon audit offert</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                Honoraires &amp; Coût Réel après Avance Immédiate URSSAF (−50 %)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Plafond global SAP : 12 000 €/an par foyer fiscal (Bricolage 500 €/an max 2h · Informatique 3 000 €/an · Jardinage 5 000 €/an).
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A] shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="px-6 py-4">Période d&apos;intervention</th>
                    <th className="px-6 py-4">Amplitude horaire</th>
                    <th className="px-6 py-4">Tarif Horaire (Brut)</th>
                    <th className="px-6 py-4 text-[#087B53] dark:text-[#34D399]">Votre Coût Réel (−50 % SAP)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                  {SAP_RATES.map((row) => (
                    <tr key={row.period}>
                      <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{row.period}</td>
                      <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{row.hours}</td>
                      <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-400">{row.brut}</td>
                      <td className="px-6 py-4 font-mono font-extrabold text-base text-[#087B53] dark:text-[#34D399]">
                        {row.net}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* GARANTIES CONTRACTUELLES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Secret Professionnel &amp; RGPD</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Discrétion absolue sur les informations privées, financières ou médicales, hébergement UE et droit à l&apos;effacement garanti à l&apos;issue du mandat.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Mandat de Confiance &amp; Sécurité</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Encadrement strict de la gestion des clés, protocole d&apos;inventaire / recommandation coffre bancaire et protocole d&apos;urgence avec Contact de Confiance.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Mode Prestataire Exclusif</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Interventions opérées directement par Mounir BYAR (Reims, 1 Rue Charles Marq), avec prise en charge de la configuration URSSAF et attestations fiscales annuelles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
