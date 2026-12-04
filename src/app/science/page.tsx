import { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Socle Scientifique — Neuro-ergonomie, Charge Cognitive & SAR",
  description:
    "Les fondements scientifiques de Briser les Frontières : Théorie de la charge cognitive (Sweller), Attention Restoration Theory (Kaplan), Effet Zeigarnik, SAR et métrologie QAI.",
};

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1100px] mx-auto space-y-14">
        <div className="space-y-4">
          <span className="inline-flex px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            NEURO-ERGONOMIE &amp; SCIENCES COGNITIVES
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            L&apos;Ingénierie Cognitive fondée sur la preuve.
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
            Chaque intervention de la méthode <strong>C.O.M.E.S.</strong> et du protocole <strong>Life-Reset</strong> traduit des mécanismes neuropsychologiques établis en protocoles mesurables sur le terrain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">01 · JOHN SWELLER (1988)</span>
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Charge Cognitive Extrinsèque vs. Germane</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Le désordre matériel, les outils redondants et les sollicitations numériques non filtrées consomment la mémoire de travail avant même que la réflexion utile ne commence. En réduisant la charge extrinsèque, on libère immédiatement la capacité d&apos;analyse et de décision.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">02 · R. &amp; S. KAPLAN (1989)</span>
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Théorie de la Restauration de l&apos;Attention (ART)</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              L&apos;attention dirigée s&apos;épuise mécaniquement en continu. Nos protocoles conçoivent des espaces lisibles (cohérence spatiale) et des sas de « fascination douce » pour régénérer le capital cérébral et prévenir le burn-out.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">03 · BLUMA ZEIGARNIK (1927)</span>
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Clôture des Boucles Ouvertes</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Le cerveau maintient une tension nerveuse active pour toute tâche ou démarche administrative inachevée. Le traitement physique du chaos documentaire fait chuter instantanément l&apos;anxiété de fond et le tunnel cognitif.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-3">
            <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">04 · NEUROBIOLOGIE &amp; MÉTROLOGIE QAI</span>
            <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Régulation du SAR &amp; Qualité de l&apos;Air Intérieur</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              L&apos;optimisation du Système d&apos;Activation Réticulaire (SAR) filtre jusqu&apos;à 85 % des stimuli parasites et améliore la récupération. En Niveau 3, nos capteurs QAI (CO2, COV, hygrométrie) mesurent l&apos;impact environnemental direct sur la vigilance.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/methode"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider"
          >
            <span>Découvrir la méthode C.O.M.E.S.</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
          >
            <span>Réserver mon audit (déductible C.O.M.E.S.)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
