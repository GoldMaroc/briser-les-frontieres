"use client";

import { useRef, useState, useEffect } from "react";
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
    tag: "COGNITION & ATTENTION",
    subtitle: "Cartographier les sources de surcharge avant d'agir et désengorger la mémoire de travail.",
    diagnostic:
      "Sans diagnostic rigoureux, toute intervention reste superficielle. La surcharge cognitive accumulée par les micro-décisions, l'entropie administrative et les sollicitations numériques désordonnées sature la mémoire de travail et dissout la volonté.",
    reponse:
      "Cartographie cognitive complète à 360° : questionnaire propriétaire, identification précise des points de friction mentale, fermeture des boucles décisionnelles ouvertes et clarification chirurgicale des priorités réelles.",
    livrable: "Cartographie cognitive complète sous 72 h + matrice des priorités souveraines.",
    deploiement: "Niveaux 1 (30J), 2 (3M) & 3 (9M)",
    metric: "+62% de bande passante libérée",
  },
  {
    letter: "O",
    num: "02",
    name: "Organiser",
    tag: "ARCHITECTURE SPATIALE & TEMPORELLE",
    subtitle: "Restructurer les flux, l'environnement (Tahara 360°) et sanctuariser l'agenda autour de la Salât.",
    diagnostic:
      "L'encombrement physique de l'habitat et la désorganisation de l'agenda sabotent directement la clarté d'esprit et le recueillement. L'éparpillement spatial et les urgences subies transforment la prière en contrainte stressante plutôt qu'en sanctuaire.",
    reponse:
      "L'Architecture de la Tahara 360° : optimisation ergonomique de votre sanctuaire de prière et de votre espace de travail, sanctuarisation de plages de concentration profonde et réalignement invariable du rythme quotidien autour des 5 prières sacrées.",
    livrable: "Plan d'organisation spatiale et temporelle sur-mesure + calendrier sanctuarisé.",
    deploiement: "Niveaux 1 (30J), 2 (3M) & 3 (9M)",
    metric: "5 prières à l'heure sanctuarisées",
  },
  {
    letter: "M",
    num: "03",
    name: "Maîtriser",
    tag: "MÉTACOGNITION & DISCIPLINE DU NAFS",
    subtitle: "Dompter les automatismes, éradiquer la procrastination (At-Taswîf) et maîtriser l'attention numérique.",
    diagnostic:
      "Le multitâche compulsif, la sur-stimulation algorithmique et le report systématique (At-Taswîf) créent une boucle de dépendance dopaminergique. Cette érosion de la volonté installe un sentiment toxique de culpabilité et d'impuissance.",
    reponse:
      "Formation pratique aux mécanismes cérébraux et discipline du Nafs : barrières infranchissables contre les distractions, protocoles de filtrage numérique radical et techniques d'exécution immédiate pour transformer l'intention en acte souverain.",
    livrable: "Guide personnel de maîtrise métacognitive + protocoles d'immunité attentionnelle.",
    deploiement: "Niveaux 2 (3M) & 3 (9M)",
    metric: "Rupture définitive avec At-Taswîf",
  },
  {
    letter: "E",
    num: "04",
    name: "Énergiser",
    tag: "SOMATIQUE & SYSTÈME NERVEUX",
    subtitle: "Réguler le tonus vagal, faire chuter le cortisol et restaurer la vitalité somatique pour habiter le Khuchu'.",
    diagnostic:
      "La volonté sans énergie physiologique s'effondre inévitablement. Le manque de récupération, le stress chronique en mode survie et la respiration superficielle transforment l'adoration en une suite de gestes mécaniques vidés de présence du cœur.",
    reponse:
      "Restauration somatique et métabolique : décompression posturale, synchronisation respiratoire pour stimuler le nerf vague, optimisation des rythmes du sommeil et rééducation de la vitalité pour habiter une présence vivante devant le Créateur.",
    livrable: "Programme d'énergisation somatique sur 8 semaines adapté aux contraintes réelles.",
    deploiement: "Niveaux 2 (3M) & 3 (9M)",
    metric: "-40% de cortisol dès 7 jours",
  },
  {
    letter: "S",
    num: "05",
    name: "Stabiliser",
    tag: "ISTIQAMA & SOUVERAINETÉ (EXCLUSIF MISSION 9 MOIS)",
    subtitle: "Ancrer les nouvelles pratiques dans la durée pour forger une constance inébranlable.",
    diagnostic:
      "Tout changement temporaire sans ancrage systémique finit par régresser. Sans accompagnement dans le temps long, les vieilles habitudes et la charge mentale reprennent le dessus dès que survient une période d'épreuve ou de grande fatigue.",
    reponse:
      "Ce pilier est l'apanage exclusif du Mandat Khalifa sur 9 mois : ancrage définitif de l'Istiqama (constance durable), sanctuarisation pérenne des rituels, tableau de bord de suivi souverain et veille haute fidélité pour que la transformation devienne une seconde nature.",
    livrable: "Tableau de bord de suivi souverain + revues mensuelles + veille continue.",
    deploiement: "Exclusif Mission 9 Mois (Accompagnement Élite)",
    metric: "100% de maintien & Istiqama inébranlable",
  },
];

export default function ComesScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Hook Framer Motion useScroll pour verrouiller la progression
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Découpage en 5 tranches équitables pour C, O, M, E, S
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalPillars = COMES_DATA.length;
    // Index de 0 à 4
    const newIndex = Math.min(
      Math.floor(latest * totalPillars),
      totalPillars - 1
    );
    if (newIndex >= 0 && newIndex !== activeIndex) {
      setActiveIndex(newIndex);
    }
  });

  // Permet aussi de sauter directement à une lettre en cliquant dessus
  const handlePillarClick = (idx: number) => {
    setActiveIndex(idx);
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = containerTop + (idx / COMES_DATA.length) * totalHeight + 10;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const pillar = COMES_DATA[activeIndex] || COMES_DATA[0];

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320vh] sm:h-[350vh]"
    >
      {/* ═══════════════════════════════════════════════════════════════
          CONTENEUR STICKY : RESTE EN PLACE PENDANT LE SCROLL
          ═══════════════════════════════════════════════════════════════ */}
      <div className="sticky top-20 sm:top-24 w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center py-6 sm:py-8 overflow-hidden z-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
          
          {/* EN-TÊTE ÉDITORIAL FIXE */}
          <div className="mb-6 sm:mb-8 text-left">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              LES 5 PILIERS D&apos;ACTION OPÉRATIONNELLE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight mt-1.5">
              L&apos;Architecture Complète du Protocole C.O.M.E.S.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Chaque pilier s&apos;attaque à un niveau d&apos;entropie précis. La Salât est le sceau divin invariable qui unifie l&apos;ensemble, soutenu par une rigueur scientifique sans compromis.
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
                  className={`group relative flex items-center gap-2 px-3.5 sm:px-5 py-2 rounded-xl border transition-all cursor-pointer font-heading font-extrabold text-sm sm:text-base ${
                    isActive
                      ? "bg-[#087B53] text-white border-[#087B53] dark:bg-[#E2BA6E] dark:text-[#0A1128] dark:border-[#E2BA6E] shadow-md scale-105"
                      : "bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[#087B53]/50 hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="text-base sm:text-lg">{p.letter}</span>
                  <span className="hidden md:inline font-sans font-medium text-xs tracking-normal">
                    {p.name}
                  </span>
                  {p.letter === "S" && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 dark:text-amber-900 font-bold ml-1">
                      9M
                    </span>
                  )}
                </button>
              );
            })}

            <div className="ml-auto hidden lg:flex items-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
              <span>Scrollez pour faire défiler</span>
              <span className="animate-bounce">↓</span>
            </div>
          </div>

          {/* ═══════════════════════════════════════════════════════════════
              CARTE DYNAMIQUE UNIQUE DU PILIER ACTIF (STYLE SCREENSHOT)
              ═══════════════════════════════════════════════════════════════ */}
          <div className="relative w-full rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-xl overflow-hidden min-h-[340px] sm:min-h-[360px] flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={pillar.letter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                {/* COLONNE GAUCHE (LETTRE MONUMENTALE & TAG) */}
                <div className="lg:col-span-3 space-y-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-5xl sm:text-6xl font-black text-[#087B53] dark:text-[#E2BA6E]">
                      {pillar.letter}
                    </span>
                    <span className="font-mono text-base text-[var(--text-secondary)] font-semibold">
                      // {pillar.num}
                    </span>
                  </div>

                  <span className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)] font-bold">
                    {pillar.tag}
                  </span>

                  <div className="inline-block px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] text-[10.5px] font-mono font-bold border border-[#087B53]/20">
                    {pillar.metric}
                  </div>

                  <div className="text-[11px] font-mono text-[var(--text-secondary)] pt-1.5">
                    Déploiement :{" "}
                    <strong className="text-[var(--text-primary)]">
                      {pillar.deploiement}
                    </strong>
                  </div>
                </div>

                {/* COLONNE CENTRALE (NOM & SOUS-TITRE) */}
                <div className="lg:col-span-4 space-y-2.5">
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] leading-tight">
                    {pillar.name}
                  </h3>
                  <p className="text-sm font-sans text-[var(--text-primary)] dark:text-[#E2BA6E] font-medium leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* COLONNE DROITE (DIAGNOSTIC, RÉPONSE & LIVRABLE) */}
                <div className="lg:col-span-5 space-y-3.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-sans">
                  <div>
                    <strong className="text-[var(--text-primary)] block font-semibold mb-1">
                      Le Diagnostic Réel :
                    </strong>
                    <p className="leading-relaxed">{pillar.diagnostic}</p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)]">
                    <strong className="text-[#087B53] dark:text-[#34D399] block font-semibold mb-1">
                      La Réponse du Protocole :
                    </strong>
                    <p className="leading-relaxed">{pillar.reponse}</p>
                  </div>

                  <div className="pt-2 border-t border-[var(--border)] font-mono text-[11px] text-[var(--text-primary)]">
                    <span className="text-[#087B53] dark:text-[#E2BA6E] font-bold">
                      Livrable :{" "}
                    </span>
                    {pillar.livrable}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* JAUGE DE PROGRESSION DISCRÈTE EN BAS DE CARTE */}
            <div className="w-full bg-[var(--border)]/40 h-1 relative overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#087B53] to-[#E2BA6E]"
                animate={{ width: `${((activeIndex + 1) / COMES_DATA.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
