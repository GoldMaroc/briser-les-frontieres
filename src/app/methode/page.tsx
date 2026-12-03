import { Metadata } from "next";
import Link from "next/link";
import ComesScrollytelling from "@/components/ui/ComesScrollytelling";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "La Méthode C.O.M.E.S. — Ingénierie de la Souveraineté Cognitive",
  description:
    "Découvrez les 5 piliers de la méthode propriétaire C.O.M.E.S. (INPI) : Clarifier, Organiser, Maîtriser, Énergiser, Stabiliser. Neuro-ergonomie, Sweller, Kaplan ART et Kosmos Academy.",
};

const SCIENTIFIC_BASES = [
  {
    author: "John Sweller (1988)",
    concept: "Théorie de la Charge Cognitive",
    desc: "La mémoire de travail dispose d'une capacité biologique limitée. L'entropie matérielle et les frictions numériques génèrent une charge extrinsèque qui paralyse la charge germane (analyse, création de valeur).",
  },
  {
    author: "Rachel & Stephen Kaplan (1989)",
    concept: "Attention Restoration Theory (ART)",
    desc: "L'attention dirigée s'épuise face aux sollicitations continues. Seuls des environnements cohérents offrant une « fascination douce » permettent de régénérer le capital cérébral et de prévenir le burn-out.",
  },
  {
    author: "Bluma Zeigarnik (1927)",
    concept: "Effet Zeigarnik & Boucles Ouvertes",
    desc: "Chaque tâche administrative, dossier ou décision laissée en suspens maintient une tension nerveuse active en arrière-plan. Clore physiquement les boucles libère instantanément la bande passante mentale.",
  },
  {
    author: "Baddeley, Kahneman & Gross",
    concept: "Mémoire de Travail & Régulation",
    desc: "L'intégration de l'architecture de la mémoire de travail, des systèmes de pensée (Système 1 / Système 2) et de la régulation émotionnelle ancre des comportements durables et mesurables.",
  },
];

export default function MethodePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO MÉTHODE */}
      <section className="pt-16 pb-14 sm:pt-20 sm:pb-16 border-b border-[var(--border)] bg-gradient-to-b from-slate-50 to-white dark:from-[#0A1128] dark:to-[#0D1B2A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] text-[11px] font-mono font-bold uppercase tracking-wider">
            Propriété Intellectuelle INPI · Protocole C.O.M.E.S.
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight max-w-4xl leading-[1.08]">
            La Méthode <span className="text-[#087B53] dark:text-[#34D399]">C.O.M.E.S.</span> : l&apos;ergonomie cognitive appliquée au réel.
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 max-w-3xl leading-relaxed">
            Contrairement aux séminaires de sensibilisation ou aux approches purement déclaratives, C.O.M.E.S. intervient sur la <strong>matérialité de l&apos;espace de travail</strong>, les <strong>flux d&apos;information</strong> et les <strong>compétences métacognitives</strong> pour produire des résultats auditables avant/après.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/audit"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Évaluer ma charge cognitive</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/oeth#simulateur"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Simuler la déduction OETH 30 %</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SCROLLYTELLING DYNAMIQUE C -> O -> M -> E -> S */}
      <section className="border-b border-[var(--border)]">
        <ComesScrollytelling />
      </section>

      {/* SOCLE SCIENTIFIQUE */}
      <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              FONDEMENTS ACADÉMIQUES
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Une méthode ancrée dans les sciences cognitives
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCIENTIFIC_BASES.map((item) => (
              <div
                key={item.concept}
                className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5"
              >
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                  {item.author}
                </span>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                  {item.concept}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KOSMOS ACADEMY & STANDARDISATION SOP */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#E2BA6E] font-bold">
                INFRASTRUCTURE PÉDAGOGIQUE &amp; QUALITÉ
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl">
                La Kosmos Academy &amp; les Standard Operating Procedures (SOP)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Pour garantir une reproductibilité industrielle à l&apos;échelle nationale, la méthode C.O.M.E.S. est standardisée au sein de la <strong>Kosmos Academy</strong> : grilles de diagnostic normées, suivi digital des SOP pas-à-pas, trajectoire de certification <strong>Qualiopi</strong> et intégration de la métrologie environnementale <strong>QAI / THQSE</strong>.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/services/b2b"
                className="w-full py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-center text-xs font-heading font-bold uppercase tracking-wider"
              >
                Voir les 3 Niveaux B2B →
              </Link>
              <Link
                href="/rendez-vous"
                className="w-full py-3 rounded-full border border-white/25 hover:bg-white/10 text-white text-center text-xs font-heading font-bold uppercase tracking-wider"
              >
                Démarrer un diagnostic gratuit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
