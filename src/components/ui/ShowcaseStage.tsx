"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ═══════════════════════════════════════════════════════════════════════════
   SHOWCASE C.O.M.E.S. PLEIN ÉCRAN PINNÉ (GSAP SCROLLTRIGGER — SCROLL SUR PLACE)
   • Au scroll : la page reste verrouillée sur place (pin: true)
   • 5 scènes HD monumentales (C · O · M · E · S) qui se balaient droite -> gauche
   • Lettre géante + 1 ligne d'essentiel + métrique clé + sélecteur C O M E S cliquable
   ═══════════════════════════════════════════════════════════════════════════ */

export interface ShowcaseStageItem {
  letter: string;
  src: string;
  alt: string;
  tag: string;
  metric: string;
  title: string;
  sub: string;
}

const SHOWCASE_STAGES: ShowcaseStageItem[] = [
  {
    letter: "C",
    src: "/images/blf-hero-studio.jpg",
    alt: "Pilier C — Clarifier : studio minimaliste et clarté cognitive",
    tag: "01 // CLARIFIER · SWELLER & ZEIGARNIK",
    metric: "Diagnostic sous 72 h",
    title: "Clarifier.",
    sub: "Cartographier la surcharge cognitive et clore les boucles ouvertes.",
  },
  {
    letter: "O",
    src: "/images/blf-sanctuary-light.jpg",
    alt: "Pilier O — Organiser : espace de télétravail épuré Art. L1222-9",
    tag: "02 // ORGANISER · ART. L1222-9",
    metric: "−68 % surcharge",
    title: "Organiser.",
    sub: "Restructurer le poste, le télétravail et les flux sans friction.",
  },
  {
    letter: "M",
    src: "/images/blf-b2b-strategy.jpg",
    alt: "Pilier M — Maîtriser : dirigeants et équipes en maîtrise cognitive",
    tag: "03 // MAÎTRISER · MÉTACOGNITION",
    metric: "−28 % erreurs",
    title: "Maîtriser.",
    sub: "Former aux mécanismes cérébraux et neutraliser l'hyperconnexion.",
  },
  {
    letter: "E",
    src: "/images/blf-cognitive-precision.jpg",
    alt: "Pilier E — Énergiser : poste neuro-ergonomique et restauration de l'attention Kaplan ART",
    tag: "04 // ÉNERGISER · KAPLAN ART & NEURO-ERGONOMIE",
    metric: "−23 % absentéisme",
    title: "Énergiser.",
    sub: "Régénérer le capital cérébral et prévenir l'épuisement (RPS).",
  },
  {
    letter: "S",
    src: "/images/blf-hero-studio.jpg",
    alt: "Pilier S — Stabiliser : gouvernance durable et métrologie QAI",
    tag: "05 // STABILISER · NIVEAU 3 & MÉTROLOGIE QAI",
    metric: "Autonomie 9 mois",
    title: "Stabiliser.",
    sub: "Ancrer durablement les pratiques avec audits QAI et tableaux de bord.",
  },
];

export default function ShowcaseStage() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);
  const stageIdxRef = useRef<number>(0);
  const stageTimerRef = useRef<number | null>(null);

  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);
  const [scrollPct, setScrollPct] = useState<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const frames = frameRefs.current.filter((el): el is HTMLElement => el !== null);

    const ctx = gsap.context(() => {
      if (!showcaseRef.current || frames.length !== SHOWCASE_STAGES.length) return;

      const totalSteps = SHOWCASE_STAGES.length; // 5

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "comesShowcaseTrigger",
          trigger: showcaseRef.current,
          start: "top top",
          end: "+=360%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self: { progress: number }) => {
            setScrollPct(Math.round(self.progress * 100));
            const nextIdx = Math.min(totalSteps - 1, Math.floor(self.progress * totalSteps));

            if (nextIdx !== stageIdxRef.current) {
              stageIdxRef.current = nextIdx;
              setCaptionBlur(true);
              if (stageTimerRef.current !== null) {
                window.clearTimeout(stageTimerRef.current);
              }
              stageTimerRef.current = window.setTimeout(() => {
                stageTimerRef.current = null;
                setActiveStage(nextIdx);
                setCaptionBlur(false);
              }, 90);
            }
          },
        },
      });

      // 4 transitions wipe fluide droite -> gauche (C->O, O->M, M->E, E->S)
      const wipeStarts = [0.22, 1.12, 2.02, 2.92];
      frames.forEach((frame, i) => {
        if (i === 0) return;
        tl.fromTo(
          frame,
          { clipPath: "inset(0 0 0 100%)", scale: 1.07 },
          { clipPath: "inset(0 0 0 0%)", scale: 1.0, ease: "none", duration: 0.78 },
          wipeStarts[i - 1]
        );
      });
      tl.set({}, {}, 3.9);

      ScrollTrigger.refresh();
    }, showcaseRef);

    return () => {
      ctx.revert();
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
      }
    };
  }, []);

  const selectStage = (idx: number) => {
    setActiveStage(idx);
    stageIdxRef.current = idx;

    const st = ScrollTrigger.getById("comesShowcaseTrigger");
    if (st) {
      const progressValues = [0.02, 0.25, 0.48, 0.71, 0.94];
      const targetScroll = st.start + (st.end - st.start) * progressValues[idx];
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const current = SHOWCASE_STAGES[activeStage] || SHOWCASE_STAGES[0];

  return (
    <section
      ref={showcaseRef}
      id="comes-showcase"
      className="relative w-full h-svh min-h-[640px] overflow-hidden bg-[#050914] select-none"
    >
      {/* PILE DE 5 PHOTOS HD PLEIN ÉCRAN AVEC WIPE HORIZONTAL AU SCROLL */}
      <div className="relative w-full h-full">
        {SHOWCASE_STAGES.map((stage, i) => (
          <figure
            key={stage.letter}
            ref={(el) => {
              frameRefs.current[i] = el;
            }}
            className="absolute inset-0 w-full h-full m-0 overflow-hidden"
            style={{
              zIndex: i + 1,
              clipPath: i === 0 ? "inset(0 0 0 0%)" : "inset(0 0 0 100%)",
            }}
          >
            <img
              src={stage.src}
              alt={stage.alt}
              className="w-full h-full object-cover object-[50%_24%]"
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/92 via-[#050914]/35 to-[#050914]/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050914]/80 via-[#050914]/25 to-transparent" />
          </figure>
        ))}
      </div>

      {/* BARRE HAUTE : MÉTHODE C.O.M.E.S. + MÉTRIQUE EN DIRECT */}
      <div className="pointer-events-none absolute top-20 sm:top-24 inset-x-0 z-30 px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
          <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
          <span>Méthode C.O.M.E.S. · Scrollez</span>
        </div>

        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#087B53]/90 backdrop-blur-md border border-emerald-300/35 text-white font-mono text-xs font-extrabold tracking-wider shadow-lg">
          <span>{current.metric}</span>
        </div>
      </div>

      {/* HUD BAS PLEINE LARGEUR : LETTRE MONUMENTALE + TITRE + SÉLECTEUR C O M E S */}
      <div className="absolute bottom-8 sm:bottom-12 inset-x-0 z-30 px-5 sm:px-8 lg:px-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        
        {/* Gauche : Lettre monumentale & texte ultra-court */}
        <div
          className={`max-w-3xl transition-all duration-300 ${
            captionBlur ? "opacity-40 blur-[4px] translate-y-2" : "opacity-100 blur-0 translate-y-0"
          }`}
        >
          <span className="block font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#34D399] mb-2">
            {current.tag}
          </span>

          <div className="flex items-center gap-4 sm:gap-6">
            <span className="inline-block shrink-0 px-2.5 py-1.5 font-heading font-black text-[clamp(4.5rem,10.5vw,9rem)] leading-[1.05] tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-[#34D399] to-[#E2BA6E] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
              {current.letter}
            </span>
            <div>
              <h2 className="font-heading font-extrabold text-[clamp(2.2rem,5.5vw,4.8rem)] leading-[1.04] tracking-[-0.025em] text-white">
                {current.title}
              </h2>
              <p className="mt-2 sm:mt-3 text-sm sm:text-lg text-white/85 font-sans font-medium max-w-xl">
                {current.sub}
              </p>
            </div>
          </div>
        </div>

        {/* Droite : Sélecteur interactif C · O · M · E · S + Lien Méthode */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 shadow-2xl"
            role="tablist"
            aria-label="Piliers de la méthode C.O.M.E.S."
          >
            {SHOWCASE_STAGES.map((stage, i) => {
              const isActive = activeStage === i;
              return (
                <button
                  key={stage.letter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectStage(i)}
                  className={`h-10 sm:h-11 rounded-full font-heading font-black text-sm transition-all duration-300 cursor-pointer flex items-center justify-center ${
                    isActive
                      ? "w-14 sm:w-16 bg-white text-[#050914] shadow-md"
                      : "w-10 sm:w-11 text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {stage.letter}
                </button>
              );
            })}
          </div>

          <Link
            href="/methode"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white hover:text-[#050914] backdrop-blur-md border border-white/25 text-white text-xs font-heading font-bold uppercase tracking-wider transition-all whitespace-nowrap"
          >
            <span>Protocole complet</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>
      </div>

      {/* BARRE DE PROGRESSION CONTINUE EN BAS D'ÉCRAN */}
      <div className="absolute bottom-0 inset-x-0 z-40 h-1.5 bg-white/15">
        <div
          className="h-full bg-gradient-to-r from-[#087B53] via-[#34D399] to-[#E2BA6E] transition-[width] duration-100"
          style={{ width: `${Math.max(5, scrollPct)}%` }}
        />
      </div>
    </section>
  );
}
