import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "À propos — Mounir BYAR, Consultant TIH & Fondateur de Briser les Frontières",
  description:
    "Découvrez le parcours de Mounir BYAR : 20+ ans d'ingénierie, 15 000+ foyers audités, statut Travailleur Indépendant Handicapé (TIH · RQTH à vie), créateur de la méthode C.O.M.E.S. et de la Kosmos Academy.",
};

const TIMELINE = [
  {
    period: "20+ ans d'expérience",
    title: "Ingénierie & Pilotage d'Opérations Complexes",
    desc: "Plus de vingt années consacrées à la coordination technique, à la synthèse architecturale et à la résolution de conflits structurels sur des opérations complexes en France et à l'international.",
  },
  {
    period: "15 000+ foyers audités",
    title: "Le Point de Bascule Empirique (Campagnes DPE)",
    desc: "Au fil de plus de 15 000 diagnostics de terrain dans toutes les strates de la société, une corrélation systématique s'impose : l'entropie spatiale et logistique génère directement surcharge mentale, fatigue chronique et perte de capacité d'action.",
  },
  {
    period: "2020 – 2025",
    title: "Formalisation de C.O.M.E.S. & du Protocole Life-Reset",
    desc: "Confrontation des observations de terrain aux sciences cognitives (Sweller, Kaplan ART, Zeigarnik, Baddeley, SAR). Dépôt de la propriété intellectuelle à l'INPI et tests itératifs en conditions réelles.",
  },
  {
    period: "Statut TIH · RQTH à vie",
    title: "Double Levier Cognitif & Fiscal (Art. D5212-22)",
    desc: "En tant que Travailleur Indépendant Handicapé (RQTH à vie · SIREN 513 852 020), Mounir BYAR permet aux entreprises assujetties à l'OETH de déduire 30 % du montant HT de la mission de leur contribution AGEFIPH.",
  },
  {
    period: "Déploiement National",
    title: "Kosmos Academy & Réseau d'Ingénieurs TIH",
    desc: "Standardisation des Standard Operating Procedures (SOP), formation de cohortes d'Ingénieurs de la Souveraineté certifiés TIH et déploiement B2B / B2G sur l'ensemble du territoire.",
  },
];

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO BIOGRAPHIQUE */}
      <section className="pt-16 pb-16 sm:pt-20 sm:pb-20 border-b border-[var(--border)] bg-gradient-to-b from-slate-50 to-white dark:from-[#0A1128] dark:to-[#0D1B2A]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <div className="lg:col-span-5">
            <div className="max-w-sm mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 dark:border-white/15 shadow-2xl bg-[#0A1128]">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src="/images/mounir-byar-studio.jpg"
                  alt="Portrait de Mounir BYAR, fondateur de Briser les Frontières"
                  fill
                  priority
                  className="object-cover object-[50%_15%]"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>
              <div className="p-4 bg-[#0A1128] border-t border-white/15 text-white">
                <div className="font-heading font-extrabold text-sm">Mounir BYAR</div>
                <div className="text-[11px] font-mono text-[#34D399]">
                  Consultant TIH · RQTH à vie · Reims (51)
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
                Fondateur de Briser les Frontières
              </span>
              <span className="inline-flex px-3 py-1 rounded-full bg-amber-500/10 border border-amber-600/30 text-amber-800 dark:text-[#E2BA6E] font-mono text-[11px] font-bold uppercase tracking-wider">
                SIREN 513 852 020 · Consultant TIH
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
              Mounir BYAR
            </h1>
            <p className="text-lg sm:text-xl font-heading font-bold text-[#087B53] dark:text-[#E2BA6E]">
              Consultant en Ingénierie de la Souveraineté Cognitive
            </p>

            <blockquote className="p-5 rounded-2xl bg-white dark:bg-[#0D1B2A] border-l-4 border-[#087B53] text-sm sm:text-base italic text-slate-800 dark:text-slate-200 shadow-xs">
              « On ne résout pas la surcharge mentale et l&apos;épuisement professionnel par des discours incantatoires. On les résout par l&apos;ingénierie du réel : en restructurant l&apos;espace, les flux et la charge cognitive. »
            </blockquote>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Basé à <strong>Reims (1 Rue Charles Marq, 51100)</strong> et intervenant sur toute la France, Mounir BYAR accompagne les <strong>entreprises (B2B)</strong> dans la prévention des RPS et l&apos;optimisation OETH, les <strong>institutions publiques (B2G)</strong> dans la levée des freins cognitifs à l&apos;emploi, ainsi que les <strong>particuliers</strong> via le Protocole Life-Reset.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                <span className="text-slate-500 dark:text-slate-400 block">Siège</span>
                <strong className="text-slate-900 dark:text-white">Reims (51100)</strong>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                <span className="text-slate-500 dark:text-slate-400 block">Téléphone</span>
                <a href="tel:+33615177702" className="font-bold text-[#087B53] dark:text-[#34D399]">
                  06 15 17 77 02
                </a>
              </div>
              <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                <span className="text-slate-500 dark:text-slate-400 block">Email</span>
                <a href="mailto:contact@briserlesfrontieres.fr" className="font-bold text-[#087B53] dark:text-[#34D399] break-all">
                  contact@briserlesfrontieres.fr
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
              >
                <span>Prendre rendez-vous</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/oeth#simulateur"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider"
              >
                <span>Simuler la déduction OETH</span>
              </Link>
              <a
                href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 dark:bg-white/10 hover:bg-[#087B53] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-sm transition-colors"
              >
                <span>↓ Brochure 2026–2027 (33 p. PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS & GENÈSE */}
      <section className="py-16 sm:py-20 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              PARCOURS &amp; GENÈSE TERRAIN
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              De l&apos;observation empirique à l&apos;ingénierie cognitive
            </h2>
          </div>

          <div className="space-y-4">
            {TIMELINE.map((step) => (
              <div
                key={step.title}
                className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-3">
                  <span className="inline-flex px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#E2BA6E] font-mono text-xs font-bold">
                    {step.period}
                  </span>
                </div>
                <div className="md:col-span-9 space-y-1.5">
                  <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENGAGEMENTS & VALEURS */}
      <section className="py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Pragmatisme &amp; ROI</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Zéro discours abstrait. Chaque mission repose sur des livrables tangibles, des indicateurs cognitifs avant/après et un retour sur investissement mesurable.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Confidentialité Absolue</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Secret professionnel intégral, conformité RGPD stricte, anonymisation des rapports collectifs DRH et stockage sécurisé en Union Européenne.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">Inclusion Économique Active</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Le statut TIH et le projet Kosmos Academy démontrent que le handicap est compatible avec le conseil stratégique à très haute valeur ajoutée.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
