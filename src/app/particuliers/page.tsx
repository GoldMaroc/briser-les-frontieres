import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Particuliers — Protocole Life-Reset & 8 Piliers",
  description:
    "Protocole Life-Reset sur 8 piliers pour particuliers et indépendants : habitat, administratif, routines et régulation cognitive (SAR). Audit payant intégralement déduit si poursuite avec la méthode C.O.M.E.S.",
};

const EIGHT_PILLARS = [
  { num: "I", title: "Gouvernance Administrative", desc: "Assainissement des dossiers, courriers, organisation budgétaire et flux documentaires." },
  { num: "II", title: "Management Familial", desc: "Structuration des routines familiales, organisation du quotidien et rythme éducatif." },
  { num: "III", title: "Architecture de l'Espace", desc: "Désencombrement physique, ergonomie du cadre de vie et clarté spatiale." },
  { num: "IV", title: "Optimisation Nutritionnelle", desc: "Planification alimentaire et logistique des repas pour stabiliser l'énergie." },
  { num: "V", title: "Ingénierie de la Vitalité", desc: "Remise en mouvement adaptée, assistance organisationnelle et regain de confiance." },
  { num: "VI", title: "Coaching Mental & SAR", desc: "Neutralisation des biais cognitifs, sortie de l'isolement et régulation du SAR." },
  { num: "VII", title: "Hygiène de Vie & Soins", desc: "Réactivation des rituels quotidiens et restauration d'un cadre de dignité." },
  { num: "VIII", title: "Veille Stratégique (06h30–01h00)", desc: "Suivi opérationnel sur amplitude étendue pour ancrer durablement vos nouveaux rituels." },
];

const RATES = [
  { period: "Audit Stratégique d'Immersion", hours: "60 minutes", tarif: "60 € (100 % déduit si poursuite C.O.M.E.S.)" },
  { period: "Engagement Standard", hours: "06h30 — 21h00", tarif: "60 € / h" },
  { period: "Vigilance Nocturne", hours: "21h00 — 01h00", tarif: "75 € / h" },
  { period: "Disponibilité Samedi", hours: "Journée entière", tarif: "110 € / h" },
  { period: "Urgence Dimanche", hours: "Journée entière", tarif: "150 € / h" },
];

export default function ParticuliersPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO LIFE-RESET PLEINE LARGEUR PHOTO */}
      <section className="relative w-full min-h-[440px] flex items-end overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <Image
          src="/images/blf-sanctuary-light.jpg"
          alt="Protocole Life-Reset — Accompagnement Individuel"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/55 to-transparent" />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 py-14 sm:py-18 space-y-5">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#087B53] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
            Accompagnement Individuel · 8 Piliers
          </span>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight max-w-4xl leading-[1.03]">
            Protocole <span className="text-[#34D399]">Life-Reset</span> : reprenez la maîtrise.
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Audit d&apos;Immersion 60 min (60 €) — <strong>100 % déduit</strong> si vous poursuivez avec la méthode C.O.M.E.S.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#050914] text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Réserver l&apos;Audit d&apos;Immersion (60 €)</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <a
              href="#tarifs-individuel"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Voir les tarifs</span>
            </a>
          </div>
        </div>
      </section>

      {/* LES 8 PILIERS */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-20 border-b border-[var(--border)]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            GOUVERNANCE &amp; RÉACTIVATION DE VIE
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
            Les 8 Piliers du Protocole Life-Reset
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {EIGHT_PILLARS.map((p) => (
            <div
              key={p.num}
              className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 hover:border-[#087B53] transition-all space-y-2.5"
            >
              <span className="inline-flex w-9 h-9 rounded-lg bg-[#087B53]/10 text-[#087B53] dark:text-[#E2BA6E] items-center justify-center font-mono font-bold text-xs">
                {p.num}
              </span>
              <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">
                {p.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* AUDIT PAYANT DÉDUCTIBLE + GRILLE TARIFAIRE */}
      <section id="tarifs-individuel" className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-20 bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] font-bold">
                AUDIT PAYANT · 100 % DÉDUIT EN CAS DE POURSUITE
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl">
                Audit Stratégique d&apos;Immersion — 60 minutes (60 €)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Cartographie complète de vos 8 piliers et remise de votre feuille de route. Si vous poursuivez l&apos;accompagnement avec la méthode <strong>C.O.M.E.S.</strong>, le montant de l&apos;audit est <strong>intégralement déduit</strong> de votre programme.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
              >
                <span>Réserver mon audit</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A] shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase text-slate-700 dark:text-slate-300">
                <tr>
                  <th className="px-6 py-4">Intervention</th>
                  <th className="px-6 py-4">Amplitude horaire</th>
                  <th className="px-6 py-4 text-[#087B53] dark:text-[#34D399]">Tarif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {RATES.map((row) => (
                  <tr key={row.period}>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{row.period}</td>
                    <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{row.hours}</td>
                    <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">
                      {row.tarif}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
