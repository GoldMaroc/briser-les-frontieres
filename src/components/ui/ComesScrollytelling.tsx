"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

export interface ComesPillar {
  letter: string;
  num: string;
  name: string;
  tag: string;
  subtitle: string;
  diagnostic: string;
  reponse: string;
  livrable: string;
  deploiement: string;
  metric: string;
}

export const COMES_DATA: ComesPillar[] = [
  {
    letter: "C",
    num: "01",
    name: "Clarifier",
    tag: "DIAGNOSTIC & CHARGE EXTRINSÈQUE",
    subtitle: "Cartographier précisément les sources de surcharge cognitive avant d'agir.",
    diagnostic:
      "Sans diagnostic rigoureux, toute action QVCT reste cosmétique. L'entropie visuelle, la complexité des tâches, les dossiers en suspens (Effet Zeigarnik) et la charge informationnelle saturent la mémoire de travail (Théorie de Sweller).",
    reponse:
      "Questionnaire propriétaire validé et analyse complète des facteurs de friction : interruptions, charge numérique, ergonomie du poste (bureau et télétravail) et indicateurs RH. Clôture immédiate des boucles ouvertes.",
    livrable: "Cartographie cognitive complète par service ou par poste, livrée sous 72 h.",
    deploiement: "Niveaux 1 (1 mois), 2 (3 mois) & 3 (9 mois) · B2G",
    metric: "Diagnostic complet sous 72 h",
  },
  {
    letter: "O",
    num: "02",
    name: "Organiser",
    tag: "ERGONOMIE SPATIALE & FLUX DE TRAVAIL",
    subtitle: "Restructurer l'environnement matériel et les flux pour protéger l'attention.",
    diagnostic:
      "Un espace de télétravail encombré et des processus documentaires défaillants imposent des centaines de micro-décisions inutiles par jour. Le cerveau s'épuise en régulation de bas niveau au détriment de la valeur ajoutée (charge germane).",
    reponse:
      "Intervention directe sur la matérialité de l'espace de travail (Art. L1222-9 du Code du travail) et co-construction de flux fluides : protocoles de réunions, communication asynchrone, simplification des outils et blocs de travail profond.",
    livrable: "Plan d'organisation cognitif, poste rationalisé et calendrier de mise en œuvre.",
    deploiement: "Niveaux 1 (1 mois), 2 (3 mois) & 3 (9 mois) · B2G",
    metric: "−68 % de charge cognitive ressentie",
  },
  {
    letter: "M",
    num: "03",
    name: "Maîtriser",
    tag: "MÉTACOGNITION & AUTORÉGULATION",
    subtitle: "Développer l'immunité attentionnelle et les compétences métacognitives.",
    diagnostic:
      "Sous pression permanente, le cerveau bascule en tunnel cognitif : le taux d'erreur grimpe de 28 % et le multitâche compulsif fragmente l'attention. Les injonctions managériales ne suffisent pas sans formation aux mécanismes cérébraux.",
    reponse:
      "Formation opérationnelle issue des sciences cognitives (Baddeley, Kahneman, Gross) : reconnaissance des signaux d'alerte de fatigue décisionnelle, matrices de priorisation charge/impact, gestion des interruptions et hygiène numérique.",
    livrable: "Modules de formation opérationnels + guide personnel de maîtrise cognitive.",
    deploiement: "Niveaux 2 (3 mois) & 3 (9 mois)",
    metric: "Exosquelette logistique & mental",
  },
  {
    letter: "E",
    num: "04",
    name: "Énergiser",
    tag: "RESTAURATION DE L'ATTENTION (KAPLAN ART)",
    subtitle: "Régénérer le capital cérébral et prévenir l'épuisement professionnel (RPS).",
    diagnostic:
      "L'attention dirigée est un réservoir biologique fini. L'hyperconnexion, la privation de récupération et l'absence de sas entre vie professionnelle et vie privée entraînent une charge allostatique toxique menant au burn-out (45 000 € / sinistre).",
    reponse:
      "Application de la Théorie de la Restauration de l'Attention (Rachel & Stephen Kaplan) : sanctuarisation de zones à « fascination douce », optimisation des cycles de micro/macro-pauses, rituels d'ouverture/clôture et droit effectif à la déconnexion.",
    livrable: "Programme d'énergisation cognitive sur 8 semaines adapté aux contraintes métier.",
    deploiement: "Niveaux 2 (3 mois) & 3 (9 mois)",
    metric: "−23 % d'absentéisme moyen",
  },
  {
    letter: "S",
    num: "05",
    name: "Stabiliser",
    tag: "ANCRAGE LONG TERME & MÉTROLOGIE QAI",
    subtitle: "Pérenniser la performance cognitive et piloter l'impact dans la durée.",
    diagnostic:
      "Sans gouvernance durable ni mesure objective, les organisations retombent dans leurs anciens réflexes sous 6 mois, annulant l'investissement initial en prévention des RPS.",
    reponse:
      "Transfert complet d'autonomie sur 9 mois (144 h) : tableaux de bord cognitifs mensuels, revues trimestrielles de direction, formation de référents internes et audits métrologiques continus de la Qualité de l'Air Intérieur (QAI : CO2, COV, hygrométrie).",
    livrable: "Plateforme de suivi + audits QAI + rapport annuel d'impact et SROI certifié.",
    deploiement: "Exclusif Niveau 3 — Programme Premium (9 mois / 144 h)",
    metric: "Souveraineté & autonomie pérenne",
  },
];

export default function ComesScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(COMES_DATA.length - 1, Math.floor(latest * COMES_DATA.length));
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  const handlePillarClick = (idx: number) => {
    setActiveIndex(idx);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = containerTop + (idx / COMES_DATA.length) * totalHeight + 10;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const pillar = COMES_DATA[activeIndex] || COMES_DATA[0];

  return (
    <div ref={containerRef} className="relative w-full h-[320vh] sm:h-[350vh]">
      <div className="sticky top-20 sm:top-24 w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center py-6 sm:py-8 overflow-hidden z-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          
          {/* EN-TÊTE FIXE */}
          <div className="mb-6 sm:mb-8 text-left">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              MÉTHODE PROPRIÉTAIRE C.O.M.E.S. · 5 PILIERS OPÉRATIONNELS
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight mt-1.5">
              L&apos;Architecture Complète de la Méthode C.O.M.E.S.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Une approche systémique issue de la neuro-ergonomie et des sciences cognitives (Sweller, Baddeley, Kaplan, Zeigarnik) avec des livrables mesurables avant et après intervention.
            </p>
          </div>

          {/* BARRE DE NAVIGATION INTERACTIVE C • O • M • E • S */}
          <div className="flex items-center gap-2 sm:gap-3 mb-6 pb-2 overflow-x-auto no-scrollbar">
            {COMES_DATA.map((p, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={p.letter}
                  type="button"
                  onClick={() => handlePillarClick(idx)}
                  className={`group relative flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl border-2 transition-all cursor-pointer font-heading font-extrabold text-sm sm:text-base ${
                    isActive
                      ? "bg-[#087B53] text-white border-[#087B53] dark:bg-[#E2BA6E] dark:text-[#0A1128] dark:border-[#E2BA6E] shadow-md scale-105"
                      : "bg-white dark:bg-[#0D1B2A] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:border-[#087B53] hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <span className="text-base sm:text-lg">{p.letter}</span>
                  <span className="hidden md:inline font-sans font-semibold text-xs tracking-normal">
                    {p.name}
                  </span>
                  {p.letter === "S" && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold ml-1">
                      Niv. 3
                    </span>
                  )}
                </button>
              );
            })}

            <div className="ml-auto hidden lg:flex items-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
              <span>Scrollez pour explorer chaque pilier</span>
              <span className="animate-bounce">↓</span>
            </div>
          </div>

          {/* CARTE DYNAMIQUE UNIQUE DU PILIER ACTIF */}
          <div className="relative w-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-xl overflow-hidden min-h-[340px] sm:min-h-[360px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={pillar.letter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* COLONNE GAUCHE */}
                <div className="lg:col-span-3 space-y-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-5xl sm:text-6xl font-black text-[#087B53] dark:text-[#E2BA6E]">
                      {pillar.letter}
                    </span>
                    <span className="font-mono text-base text-[var(--text-secondary)] font-semibold">
                      // {pillar.num}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)] font-bold">
                    {pillar.tag}
                  </p>
                  <div className="pt-1">
                    <span className="inline-flex text-[11px] font-mono bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] px-3 py-1 rounded-full font-bold border border-[#087B53]/25">
                      {pillar.metric}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-[var(--text-secondary)] pt-1">
                    Déploiement : <strong className="text-[var(--text-primary)]">{pillar.deploiement}</strong>
                  </p>
                </div>

                {/* COLONNE CENTRALE */}
                <div className="lg:col-span-4 space-y-2">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
                    {pillar.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#087B53] dark:text-[#E2BA6E] leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* COLONNE DROITE */}
                <div className="lg:col-span-5 space-y-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-sans">
                  <div>
                    <strong className="text-[var(--text-primary)] block mb-1 font-heading">
                      Le Diagnostic Scientifique :
                    </strong>
                    <p>{pillar.diagnostic}</p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border)]">
                    <strong className="text-[#087B53] dark:text-[#34D399] block mb-1 font-heading">
                      L&apos;Intervention Opérationnelle :
                    </strong>
                    <p>{pillar.reponse}</p>
                  </div>
                  <div className="pt-3 border-t border-[var(--border)] text-xs font-mono text-[var(--text-primary)]">
                    <strong className="text-[#087B53] dark:text-[#E2BA6E]">Livrable :</strong> {pillar.livrable}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* JAUGE DE PROGRESSION BASSE */}
            <div className="w-full h-1.5 bg-slate-200 dark:bg-white/10">
              <motion.div
                className="h-full bg-[#087B53] dark:bg-[#E2BA6E]"
                initial={false}
                animate={{ width: `${((activeIndex + 1) / COMES_DATA.length) * 100}%` }}
                transition={{ duration: 0.35 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
