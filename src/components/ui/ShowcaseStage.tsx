"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ═══════════════════════════════════════════════════════════════════════════
   SHOWCASE C.O.M.E.S. ADAPTATIF & OPTIMISÉ NEXT/IMAGE (WEBP / AVIF)
   • Desktop (≥ 1024px) : scène plein écran pinnée avec wipe fluide droite -> gauche
   • Mobile / Tablette (< 1024px) : navigation libre sans blocage de scroll,
     onglets tactiles C · O · M · E · S et photo 16:9 100 % dégagée
   ═══════════════════════════════════════════════════════════════════════════ */

export interface ShowcaseStageItem {
  letter: string;
  src: string;
  alt: string;
  metric: string;
  title: string;
  sub: string;
}

const SHOWCASE_STAGES: ShowcaseStageItem[] = [
  {
    letter: "C",
    src: "/images/blf-hero-studio.jpg",
    alt: "Pilier C — Clarifier : studio minimaliste et clarté cognitive",
    metric: "Diagnostic sous 72 h",
    title: "Clarifier.",
    sub: "Cartographier la surcharge cognitive et clore les boucles ouvertes.",
  },
  {
    letter: "O",
    src: "/images/blf-sanctuary-light.jpg",
    alt: "Pilier O — Organiser : espace de télétravail épuré Art. L1222-9",
    metric: "−68 % surcharge",
    title: "Organiser.",
    sub: "Restructurer le poste, le télétravail et les flux sans friction.",
  },
  {
    letter: "M",
    src: "/images/blf-b2b-strategy.jpg",
    alt: "Pilier M — Maîtriser : dirigeants et équipes en maîtrise cognitive",
    metric: "−28 % erreurs",
    title: "Maîtriser.",
    sub: "Former aux mécanismes cérébraux et neutraliser l'hyperconnexion.",
  },
  {
    letter: "E",
    src: "/images/blf-cognitive-precision.jpg",
    alt: "Pilier E — Énergiser : poste neuro-ergonomique et restauration attentionnelle",
    metric: "−23 % absentéisme",
    title: "Énergiser.",
    sub: "Régénérer le capital cérébral et prévenir l'épuisement (RPS).",
  },
  {
    letter: "S",
    src: "/images/blf-hero-studio.jpg",
    alt: "Pilier S — Stabiliser : gouvernance durable et métrologie QAI",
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
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const frames = frameRefs.current.filter((el): el is HTMLElement => el !== null);
      if (!showcaseRef.current || frames.length !== SHOWCASE_STAGES.length) return;

      const totalSteps = SHOWCASE_STAGES.length;

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "comesShowcaseTrigger",
          trigger: showcaseRef.current,
          start: "top top",
          end: "+=300%",
          pin: true,
          scrub: 0.55,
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
              }, 80);
            }
          },
        },
      });

      const wipeStarts = [0.22, 1.05, 1.88, 2.71];
      frames.forEach((frame, i) => {
        if (i === 0) return;
        tl.fromTo(
          frame,
          { clipPath: "inset(0 0 0 100%)", scale: 1.05 },
          { clipPath: "inset(0 0 0 0%)", scale: 1.0, ease: "none", duration: 0.72 },
          wipeStarts[i - 1]
        );
      });
      tl.set({}, {}, 3.6);

      ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
      }
    };
  }, []);

  const selectStage = (idx: number) => {
    setActiveStage(idx);
    stageIdxRef.current = idx;

    const st = ScrollTrigger.getById("comesShowcaseTrigger");
    if (st && window.innerWidth >= 1024) {
      const progressValues = [0.02, 0.25, 0.48, 0.71, 0.94];
      const targetScroll = st.start + (st.end - st.start) * progressValues[idx];
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  const current = SHOWCASE_STAGES[activeStage] || SHOWCASE_STAGES[0];

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          VERSION MOBILE & TABLETTE (< 1024px) — FLUIDE, SANS BLOCAGE SCROLL
          ═══════════════════════════════════════════════════════════════ */}
      <section className="lg:hidden w-full px-5 sm:px-8 py-16 bg-[#050914] text-white border-b border-white/10 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
            Méthode propriétaire C.O.M.E.S.
          </h2>
          <span className="px-3.5 py-1.5 rounded-full bg-[#087B53] text-white font-heading text-xs font-bold">
            {current.metric}
          </span>
        </div>

        {/* Sélecteur tactile instantané C O M E S */}
        <div
          className="grid grid-cols-5 gap-2 p-1.5 rounded-2xl bg-white/8 border border-white/15"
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
                className={`h-11 rounded-xl font-heading font-black text-base transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#050914] shadow-md"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {stage.letter}
              </button>
            );
          })}
        </div>

        {/* Photo 16:9 100 % pure sans texte par-dessus */}
        <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0D1B2A]">
          <div className="relative w-full aspect-[16/9]">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[50%_24%]"
            />
          </div>
          <div className="p-6 space-y-3">
            <div className="flex items-center gap-4">
              <span className="inline-block shrink-0 px-2 py-1 font-heading font-black text-5xl leading-[1.05] text-transparent bg-clip-text bg-gradient-to-b from-[#34D399] to-[#E2BA6E]">
                {current.letter}
              </span>
              <div>
                <h3 className="font-heading font-extrabold text-2xl text-white leading-tight">
                  {current.title}
                </h3>
                <p className="text-sm text-slate-300 mt-1">{current.sub}</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/methode"
                className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#E2BA6E]"
              >
                <span>Découvrir le protocole complet</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          VERSION DESKTOP (≥ 1024px) — SCÈNE PLEIN ÉCRAN PINNÉE + NEXT/IMAGE
          ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={showcaseRef}
        id="comes-showcase"
        className="hidden lg:block relative w-full h-svh min-h-[640px] overflow-hidden bg-[#050914] select-none"
      >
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
              <Image
                src={stage.src}
                alt={stage.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className="object-cover object-[50%_24%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/88 via-[#050914]/15 to-transparent" />
            </figure>
          ))}
        </div>

        {/* Barre haute sobre */}
        <div className="pointer-events-none absolute top-24 inset-x-0 z-30 px-14 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white font-heading text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            <span>Méthode propriétaire C.O.M.E.S.</span>
          </div>

          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#087B53] text-white font-heading text-xs font-bold tracking-wide shadow-lg">
            <span>{current.metric}</span>
          </div>
        </div>

        {/* HUD bas pleine largeur */}
        <div className="absolute bottom-12 inset-x-0 z-30 px-14 flex items-end justify-between gap-8">
          <div
            className={`max-w-3xl transition-all duration-300 ${
              captionBlur ? "opacity-40 blur-[4px] translate-y-2" : "opacity-100 blur-0 translate-y-0"
            }`}
          >
            <div className="flex items-center gap-6">
              <span className="inline-block shrink-0 px-2.5 py-1.5 font-heading font-black text-[clamp(5rem,10vw,9rem)] leading-[1.05] tracking-normal text-transparent bg-clip-text bg-gradient-to-b from-[#34D399] to-[#E2BA6E] drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
                {current.letter}
              </span>
              <div>
                <h2 className="font-heading font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.025em] text-white">
                  {current.title}
                </h2>
                <p className="mt-3 text-lg text-white/90 font-sans font-medium max-w-xl">
                  {current.sub}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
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
                    className={`h-11 rounded-full font-heading font-black text-sm transition-all duration-300 cursor-pointer flex items-center justify-center ${
                      isActive
                        ? "w-16 bg-white text-[#050914] shadow-md"
                        : "w-11 text-white/70 hover:text-white hover:bg-white/10"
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

        {/* Barre de progression continue */}
        <div className="absolute bottom-0 inset-x-0 z-40 h-1.5 bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-[#087B53] via-[#34D399] to-[#E2BA6E] transition-[width] duration-100"
            style={{ width: `${Math.max(5, scrollPct)}%` }}
          />
        </div>
      </section>
    </>
  );
}
