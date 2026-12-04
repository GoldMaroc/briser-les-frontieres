import { Metadata } from "next";
import Link from "next/link";
import OethSimulator from "@/components/ui/OethSimulator";

export const metadata: Metadata = {
  title: "Grille Tarifaire & Déduction OETH — B2B, B2G & Particuliers",
  description:
    "Tarifs transparents de Briser les Frontières : Niveaux B2B avec déduction OETH 30 %, lots B2G par cohortes et accompagnement individuel Life-Reset (audit payant déduit si poursuite C.O.M.E.S.).",
};

export default function PrixPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-5 sm:px-8 lg:px-14">
      <div className="max-w-[1320px] mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            TRANSPARENCE TARIFAIRE &amp; OETH 30 %
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Tarifs &amp; Conditions d&apos;Intervention
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Tout audit initial est payant et <strong>intégralement déduit</strong> si vous poursuivez la démarche avec la méthode <strong>C.O.M.E.S.</strong>
          </p>
        </div>

        {/* 1. B2B */}
        <section className="space-y-4">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            1. Entreprises (B2B) — Méthode C.O.M.E.S. &amp; Déduction OETH 30 %
          </h2>
          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-6 py-4">Niveau</th>
                  <th className="px-6 py-4">Durée &amp; Piliers</th>
                  <th className="px-6 py-4">Tarif Brut HT</th>
                  <th className="px-6 py-4 text-[#087B53] dark:text-[#34D399]">Coût Net Estimé (−30 % OETH)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                <tr>
                  <td className="px-6 py-4 font-bold">Niveau 1 — Audit &amp; Quick Wins</td>
                  <td className="px-6 py-4">1 mois (2–4 j) · C &amp; O</td>
                  <td className="px-6 py-4 font-mono">1 500 € – 3 500 € HT</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">1 050 € – 2 450 € HT</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Niveau 2 — Exosquelette Logistique</td>
                  <td className="px-6 py-4">3 mois · C, O, M &amp; E</td>
                  <td className="px-6 py-4 font-mono">5 000 € – 9 000 € HT</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">3 500 € – 6 300 € HT</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Niveau 3 — Programme Premium</td>
                  <td className="px-6 py-4">9 mois (144 h) · C.O.M.E.S. + QAI</td>
                  <td className="px-6 py-4 font-mono">21 600 € – 36 000 € HT</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">15 120 € – 25 200 € HT</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. B2G */}
        <section className="space-y-4">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            2. Institutions Publiques (B2G) — Commande Publique par Cohortes
          </h2>
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Offre dédiée</span>
              <strong className="text-base font-heading text-slate-900 dark:text-white">Niveau 1 (Piliers C &amp; O)</strong>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Tarif par bénéficiaire</span>
              <strong className="text-base font-mono text-[#087B53] dark:text-[#34D399]">800 € – 1 500 € HT</strong>
            </div>
            <div>
              <span className="font-mono text-[11px] uppercase text-slate-500 block">Format cohorte (ex. 50 pers.)</span>
              <strong className="text-base font-mono text-slate-900 dark:text-white">50 000 € – 75 000 € HT</strong>
            </div>
          </div>
        </section>

        {/* 3. PARTICULIERS (SANS SAP) */}
        <section className="space-y-4">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            3. Particuliers &amp; Accompagnement Individuel — Protocole Life-Reset
          </h2>
          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-6 py-4">Prestation</th>
                  <th className="px-6 py-4">Amplitude / Durée</th>
                  <th className="px-6 py-4 text-[#087B53] dark:text-[#34D399]">Tarif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                <tr>
                  <td className="px-6 py-4 font-bold">Audit Stratégique d&apos;Immersion</td>
                  <td className="px-6 py-4 font-mono">60 minutes</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">
                    60 € (100 % déduit si poursuite C.O.M.E.S.)
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Engagement Standard</td>
                  <td className="px-6 py-4 font-mono">06h30 — 21h00</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-slate-900 dark:text-white">60 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Vigilance Nocturne</td>
                  <td className="px-6 py-4 font-mono">21h00 — 01h00</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-slate-900 dark:text-white">75 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Disponibilité Samedi</td>
                  <td className="px-6 py-4 font-mono">Journée entière</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-slate-900 dark:text-white">110 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Urgence Dimanche</td>
                  <td className="px-6 py-4 font-mono">Journée entière</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-slate-900 dark:text-white">150 € / h</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <OethSimulator />

        <div className="text-center">
          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
          >
            <span>Réserver mon audit (déductible C.O.M.E.S.)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
