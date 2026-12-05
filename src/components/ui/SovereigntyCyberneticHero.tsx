"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  SplitArrowButton,
  MaskedWordReveal,
  PromptDrum3D,
  PhotoFilmstripMarquee,
  FloatingMedallions,
  CylindricalCarousel3D,
} from "@/components/ui/KineticPrimitives";
import ShowcaseStage from "@/components/ui/ShowcaseStage";
import OethSimulator from "@/components/ui/OethSimulator";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

const HERO_SLIDES = [
  {
    src: "/images/blf-hero-studio.jpg",
    tag: "01 · INGÉNIERIE COGNITIVE",
    title: "Libérez le potentiel cognitif.",
    sub: "Méthode C.O.M.E.S. · Déduction OETH 30 % · Protocole Life-Reset.",
  },
  {
    src: "/images/blf-b2b-strategy.jpg",
    tag: "02 · ENTREPRISES & OETH",
    title: "Prévention RPS. Levier OETH 30 %.",
    sub: "Consultant TIH (RQTH à vie) · Art. D5212-22 & L1222-9.",
  },
  {
    src: "/images/blf-sanctuary-light.jpg",
    tag: "03 · ACCOMPAGNEMENT INDIVIDUEL",
    title: "Clarté mentale. Autonomie durable.",
    sub: "Protocole Life-Reset 8 Piliers · Audit déduit si poursuite C.O.M.E.S.",
  },
];

const THREE_POLES = [
  {
    tag: "B2B · −30 % OETH",
    title: "Entreprises & ETI",
    line: "Niveaux 1, 2 & 3 · Prévention burn-out + déduction fiscale.",
    img: "/images/blf-b2b-strategy.jpg",
    href: "/services/b2b",
  },
  {
    tag: "B2G · COHORTES",
    title: "Institutions Publiques",
    line: "France Travail, RSA, Missions Locales · Freins périphériques.",
    img: "/images/blf-cognitive-precision.jpg",
    href: "/services/b2g",
  },
  {
    tag: "PARTICULIERS · 8 PILIERS",
    title: "Protocole Life-Reset",
    line: "Accompagnement individuel · Audit payant déduit si poursuite C.O.M.E.S.",
    img: "/images/blf-sanctuary-light.jpg",
    href: "/particuliers",
  },
];

const ORBITAL_RINGS = [
  { w: 580, h: 860, depth: "18px", dur: "6.5s", delay: "-1.1s", op: "0.40", rot: "50.34deg" },
  { w: 860, h: 1220, depth: "30px", dur: "7.8s", delay: "-3.2s", op: "0.28", rot: "50.34deg" },
  { w: 1160, h: 1580, depth: "42px", dur: "9.0s", delay: "-5.0s", op: "0.18", rot: "50.34deg" },
];

export default function SovereigntyCyberneticHero() {
  const [slideIdx, setSlideIdx] = useState(0);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const bigPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  const { scrollYProgress: bigPhotoProgress } = useScroll({
    target: bigPhotoRef,
    offset: ["start end", "end start"],
  });
  const bigPhotoScale = useTransform(bigPhotoProgress, [0, 0.5, 1], [1.04, 1.0, 1.0]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = heroStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", nx.toFixed(3));
    el.style.setProperty("--py", ny.toFixed(3));
  };

  const slide = HERO_SLIDES[slideIdx];

  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] overflow-x-clip">
      
      {/* ═══════════════════════════════════════════════════════════════
          1. FULL-BLEED 100vw CINEMATIC HERO (FLEXION × TRYPICO)
          ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={heroStageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          heroStageRef.current?.style.setProperty("--px", "0");
          heroStageRef.current?.style.setProperty("--py", "0");
        }}
        className="relative w-full h-[calc(100svh-4.5rem)] min-h-[600px] max-h-[960px] overflow-hidden bg-[#050914] text-white"
      >
        {/* Background Photo Carousel with Live Ken Burns Motion */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.src}
            initial={{ opacity: 0, scale: 1.09 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_28%]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Dark Scrim for High Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050914]/92 via-[#050914]/38 to-[#050914]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050914]/75 via-transparent to-transparent"
        />

        {/* Mouse-Reactive Breathing Orbital Rings (Trypico) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          {ORBITAL_RINGS.map((ring, idx) => (
            <div
              key={idx}
              className="hero-ring-parallax absolute flex items-center justify-center"
              style={{ "--depth": ring.depth } as React.CSSProperties}
            >
              <svg
                width={ring.w}
                height={ring.h}
                viewBox={`0 0 ${ring.w} ${ring.h}`}
                fill="none"
                className="animate-ring-breathe max-w-none"
                style={
                  {
                    "--ring-rotate": ring.rot,
                    "--ring-dur": ring.dur,
                    "--ring-delay": ring.delay,
                    "--ring-op": ring.op,
                  } as React.CSSProperties
                }
              >
                <ellipse
                  cx={ring.w / 2}
                  cy={ring.h / 2}
                  rx={ring.w / 2 - 2}
                  ry={ring.h / 2 - 2}
                  stroke="url(#hero-orbit-grad)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="hero-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#E2BA6E" stopOpacity="0.7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          ))}
        </div>

        {/* Full-Width Editorial HUD (Bottom-Left Monumental Title + Bottom-Right Controls) */}
        <div className="relative z-10 w-full h-full px-5 sm:px-8 lg:px-14 pb-10 sm:pb-14 pt-8 flex flex-col justify-between">
          {/* Top live badge strip */}
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399]">
              <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
              {slide.tag}
            </span>
            <span className="hidden md:inline-flex px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 font-mono text-[11px] text-white/85 uppercase tracking-wider">
              Consultant TIH · RQTH à vie · SIREN 513 852 020
            </span>
          </div>

          {/* Bottom Content Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-4xl space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <h1 className="font-heading font-extrabold text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.04em] text-white">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-lg text-white/85 font-sans font-medium max-w-2xl">
                    {slide.sub}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <SplitArrowButton href="/oeth#simulateur" label="Simuler OETH 30 %" variant="white" />
                <SplitArrowButton href="/rendez-vous" label="Prendre RDV" variant="glass" />
              </div>
            </div>

            {/* Slide Switcher Pills */}
            <div className="flex items-center gap-2 self-start lg:self-end bg-black/45 backdrop-blur-md p-1.5 rounded-full border border-white/15">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.tag}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer ${
                    idx === slideIdx
                      ? "bg-white text-[#050914]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. FULL-WIDTH MANIFESTO + GIANT SCROLL-ZOOMED PHOTO STAGE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-24 space-y-12 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 font-mono text-xs uppercase tracking-[0.2em] text-[#087B53] dark:text-[#34D399] font-bold pt-2">
            L&apos;ESSENTIEL.
          </div>
          <div className="lg:col-span-9">
            <p className="font-heading font-bold text-[clamp(1.5rem,3.1vw,2.85rem)] leading-[1.18] tracking-[-0.025em] text-slate-900 dark:text-white">
              Nous bâtissons la{" "}
              <span className="px-2.5 py-0.5 rounded-lg bg-[#087B53]/12 dark:bg-[#34D399]/20 text-[#087B53] dark:text-[#34D399]">
                souveraineté cognitive
              </span>{" "}
              des entreprises et des particuliers — via la méthode{" "}
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/15 dark:bg-[#E2BA6E]/20 text-amber-800 dark:text-[#E2BA6E]">
                C.O.M.E.S.
              </span>{" "}
              (−30 % OETH) et le protocole{" "}
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900/10 dark:bg-white/15">
                Life-Reset
              </span>{" "}
              (8 piliers · audit déduit en cas de poursuite).
            </p>
          </div>
        </div>

        {/* Giant Full-Width Scroll-Zoomed Photo Stage (Native 16:9 ratio — zero harsh crop) */}
        <div
          ref={bigPhotoRef}
          className="relative w-full aspect-[16/9] max-h-[760px] rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl"
        >
          <motion.div style={{ scale: bigPhotoScale }} className="absolute inset-0">
            <Image
              src="/images/blf-cognitive-precision.jpg"
              alt="Poste de travail neuro-ergonomique — Ingénierie de la Souveraineté Cognitive"
              fill
              sizes="100vw"
              className="object-cover object-[50%_25%]"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#34D399] font-bold">
                NEURO-ERGONOMIE APPLIQUÉE
              </span>
              <h2 className="font-heading font-extrabold text-xl sm:text-3xl mt-1">
                Moins de friction. Plus de lucidité.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 font-mono text-xs font-bold">
                −68 % surcharge
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 font-mono text-xs font-bold">
                Diagnostic 72 h
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#087B53] font-mono text-xs font-bold">
                Art. D5212-22
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. FULL-WIDTH 3-COLUMN PHOTO CARDS (B2B · B2G · SAP)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)] bg-slate-50/70 dark:bg-[#050A18]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <MaskedWordReveal
            as="h2"
            text="Trois pôles. Zéro détour."
            accentWords={["pôles"]}
            accentClass="text-[#087B53] dark:text-[#34D399]"
            className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.03em]"
          />
          <SplitArrowButton href="/offres" label="Toutes les offres" variant="primary" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THREE_POLES.map((pole) => (
            <Link
              key={pole.title}
              href={pole.href}
              className="group relative rounded-3xl overflow-hidden bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 hover:border-[#087B53] dark:hover:border-[#34D399] shadow-md hover:shadow-2xl transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={pole.img}
                  alt={pole.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-[50%_22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-[11px] font-mono font-bold text-white uppercase tracking-wider border border-white/15">
                  {pole.tag}
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#34D399] transition-colors">
                    {pole.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {pole.line}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-full shrink-0 border-2 border-slate-300 dark:border-white/20 text-slate-800 dark:text-white group-hover:bg-[#087B53] group-hover:border-[#087B53] group-hover:text-white flex items-center justify-center transition-all">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. SCÈNE MONUMENTALE PLEIN ÉCRAN PINNÉE — C · O · M · E · S
          (SCROLL SUR PLACE AVEC WIPE PHOTO DROITE -> GAUCHE)
          ═══════════════════════════════════════════════════════════════ */}
      <ShowcaseStage />

      {/* ═══════════════════════════════════════════════════════════════
          4B. TAMBOUR 3D INTERACTIF EN DIRECT DU TERRAIN
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#34D399] font-bold">
              EN DIRECT DU TERRAIN
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white mt-1 tracking-[-0.03em]">
              Un levier concret par enjeu.
            </h2>
          </div>
          <PromptDrum3D />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. FILMSTRIP PHOTO PLEINE LARGEUR + MÉDAILLONS FLOTTANTS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] border-b border-[var(--border)] space-y-12">
        <div className="w-full px-5 sm:px-8 lg:px-14 text-center space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#34D399] font-bold">
            CHIFFRES CLÉS &amp; IMMERSION
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.03em]">
            L&apos;impact en un coup d&apos;œil.
          </h2>
        </div>

        <FloatingMedallions />
        <PhotoFilmstripMarquee />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. CARROUSEL CYLINDRIQUE 3D PHOTO (GLISSER / CLIQUER)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)] space-y-6">
        <div className="text-center space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            GLISSEZ POUR EXPLORER EN 3D
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.03em]">
            Tarifs &amp; Formats d&apos;Intervention
          </h2>
        </div>
        <CylindricalCarousel3D />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. SIMULATEUR OETH PLEINE LARGEUR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] border-b border-[var(--border)] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#34D399] font-bold">
              ART. D5212-22 · STATUT TIH
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white mt-1 tracking-[-0.03em]">
              Calculez votre déduction OETH.
            </h2>
          </div>
          <Link href="/oeth" className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#087B53] dark:text-[#E2BA6E] hover:underline">
            <span>Barème &amp; FAQ OETH</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>
        <OethSimulator compact />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          8. BANDEAU FONDATEUR MOUNIR BYAR (VISUEL & CONCIS)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="relative rounded-3xl overflow-hidden bg-[#050914] text-white border border-white/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-center p-6 sm:p-10 lg:p-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[300px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#E2BA6E]/50 shadow-2xl bg-[#0D1B2A]">
              <Image
                src="/images/mounir-byar-studio.jpg"
                alt="Mounir BYAR — Fondateur de Briser les Frontières"
                fill
                sizes="(max-width: 1024px) 300px, 320px"
                className="object-cover object-[50%_15%]"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#34D399] font-bold">
              MOUNIR BYAR · FONDATEUR · ÉDITION 2026–2027
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight">
              20 ans d&apos;ingénierie. 15 000+ foyers audités. Consultant TIH.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              « Reprendre le contrôle de son attention, de ses décisions et de son énergie mentale — par l&apos;ingénierie du réel. »
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <SplitArrowButton href="/a-propos" label="Le parcours & Kosmos Academy" variant="white" />
              <a
                href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>↓ Brochure Entreprise 2026–2027 (33 p.)</span>
              </a>
              <a
                href="/downloads/Briser-les-Frontieres-Plaquette-3-Volets-2026-2027.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
              >
                <span>↓ Plaquette 3 Volets (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          9. PRISE DE RENDEZ-VOUS 3 CLICS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] space-y-8">
        <div className="text-center space-y-2">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#34D399] font-bold">
            AUDIT PAYANT · 100 % DÉDUIT SI POURSUITE C.O.M.E.S.
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.03em]">
            Réservez votre créneau.
          </h2>
        </div>
        <AgendaDoctolib />
      </section>
    </div>
  );
}
