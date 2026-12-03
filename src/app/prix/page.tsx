import { Metadata } from "next";
import Link from "next/link";
import OethSimulator from "@/components/ui/OethSimulator";

export const metadata: Metadata = {
  title: "Grille Tarifaire & Optimisation Fiscale — B2B, B2G & SAP",
  description:
    "Tarifs transparents de Briser les Frontières : Niveaux B2B avec déduction OETH 30 %, lots B2G par cohortes et barème horaire Particuliers SAP avec −50 % d'Avance Immédiate URSSAF.",
};

export default function PrixPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1200px] mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            TRANSPARENCE TARIFAIRE &amp; LEVIERS FISCAUX
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Tarifs Bruts &amp; Coûts Nets Après Avantages Fiscaux
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Que vous soyez une entreprise (déduction OETH −30 %), un opérateur public (lots cohortes) ou un particulier (Avance Immédiate URSSAF −50 %), chaque tarif est structuré pour maximiser votre retour sur investissement.
          </p>
        </div>

        {/* TABLEAU B2B */}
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

        {/* TABLEAU B2G */}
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

        {/* TABLEAU SAP PARTICULIERS */}
        <section className="space-y-4">
          <h2 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
            3. Particuliers (SAP) — Protocole Life-Reset &amp; Avance Immédiate URSSAF (−50 %)
          </h2>
          <div className="overflow-x-auto rounded-2xl border-2 border-slate-300 dark:border-white/15 bg-white dark:bg-[#0D1B2A]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 dark:bg-white/5 border-b border-slate-200 dark:border-white/10 font-mono text-[11px] uppercase">
                <tr>
                  <th className="px-6 py-4">Période d&apos;intervention</th>
                  <th className="px-6 py-4">Horaires</th>
                  <th className="px-6 py-4">Tarif Brut</th>
                  <th className="px-6 py-4 text-[#087B53] dark:text-[#34D399]">Votre Coût Réel (−50 % SAP)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                <tr>
                  <td className="px-6 py-4 font-bold">Audit Stratégique d&apos;Immersion</td>
                  <td className="px-6 py-4 font-mono">60 minutes</td>
                  <td className="px-6 py-4 font-mono">Offert</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">0 € (Sans engagement)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Engagement Standard</td>
                  <td className="px-6 py-4 font-mono">06h30 — 21h00</td>
                  <td className="px-6 py-4 font-mono">60 € / h</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">30 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Vigilance Nocturne</td>
                  <td className="px-6 py-4 font-mono">21h00 — 01h00</td>
                  <td className="px-6 py-4 font-mono">75 € / h</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">37,50 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Disponibilité Samedi</td>
                  <td className="px-6 py-4 font-mono">Journée entière</td>
                  <td className="px-6 py-4 font-mono">110 € / h</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">55 € / h</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-bold">Urgence Dimanche</td>
                  <td className="px-6 py-4 font-mono">Journée entière</td>
                  <td className="px-6 py-4 font-mono">150 € / h</td>
                  <td className="px-6 py-4 font-mono font-extrabold text-[#087B53] dark:text-[#34D399]">75 € / h</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SIMULATEUR OETH */}
        <section className="space-y-4">
          <OethSimulator />
        </section>

        <div className="text-center">
          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
          >
            <span>Demander un devis personnalisé ou réserver un échange</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
