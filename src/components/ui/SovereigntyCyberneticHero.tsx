"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  SplitArrowButton,
  MaskedWordReveal,
  PromptDrum3D,
} from "@/components/ui/KineticPrimitives";
import ShowcaseStage from "@/components/ui/ShowcaseStage";
import OethSimulator from "@/components/ui/OethSimulator";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";
import { testimonials } from "@/lib/testimonials";

const HERO_SLIDES = [
  {
    src: "/images/blf-hero-studio.jpg",
    tag: "Ingénierie Cognitive",
    title: "Libérez le potentiel cognitif.",
    sub: "Méthode propriétaire C.O.M.E.S. · Prévention RPS & DUERP · Enjeux OETH.",
  },
  {
    src: "/images/blf-b2b-strategy.jpg",
    tag: "Entreprises & OETH",
    title: "Prévention RPS. Conformité DUERP & OETH.",
    sub: "Méthode propriétaire C.O.M.E.S. · Prise en compte OETH & télétravail Art. L1222-9.",
  },
  {
    src: "/images/blf-sanctuary-light.jpg",
    tag: "Accompagnement Individuel",
    title: "Clarté mentale. Autonomie durable.",
    sub: "Protocole Life-Reset 8 Piliers · Audit déduit si poursuite C.O.M.E.S.",
  },
];

const TRUST_SIGNALS = [
  { label: "Méthode propriétaire C.O.M.E.S.", detail: "Ingénierie organisationnelle en 5 piliers" },
  { label: "Prise en compte OETH", detail: "Cadre DOETH post-écrêtement & DSN d'avril" },
  { label: "Télétravail & RPS", detail: "Conformité Art. L1222-9 & DUERP" },
  { label: "Audit 100 % déduit", detail: "En cas de poursuite C.O.M.E.S." },
];

const THREE_POLES = [
  {
    tag: "B2B · DUERP & OETH",
    title: "Entreprises & ETI",
    line: "Niveaux 1, 2 & 3 · Prévention burn-out, DUERP et enjeux OETH.",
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

const OFFER_MATRIX = [
  {
    badge: "B2B · Niveau 1",
    title: "Audit & Quick Wins",
    duration: "1 mois (Piliers C & O)",
    price: "1 500 – 3 500 € HT",
    net: "Net OETH : 1 050 – 2 450 €",
    desc: "Cartographie cognitive sous 72 h, clôture Zeigarnik et restructuration du poste.",
    href: "/services/b2b",
    highlight: false,
  },
  {
    badge: "B2B · Niveau 2 · Recommandé",
    title: "Exosquelette Logistique",
    duration: "3 mois (Piliers C, O, M & E)",
    price: "5 000 – 9 000 € HT",
    net: "Net OETH : 3 500 – 6 300 €",
    desc: "Protection managers & talents clés, protocoles anti-hyperconnexion et rapport RH 90 j.",
    href: "/services/b2b",
    highlight: true,
  },
  {
    badge: "B2B · Niveau 3 · C-Level",
    title: "Programme Premium & QAI",
    duration: "9 mois · 144 h (C.O.M.E.S. intégral)",
    price: "21 600 – 36 000 € HT",
    net: "Net OETH : 15 120 – 25 200 €",
    desc: "Dirigeants ou reprise post-burn-out, audits Qualité de l'Air Intérieur et autonomie totale.",
    href: "/services/b2b",
    highlight: false,
  },
];

const FEATURED_TESTIMONIALS = testimonials.filter((t) =>
  ["b2b-1", "b2b-2", "b2g-1"].includes(t.id)
);

export default function SovereigntyCyberneticHero() {
  const [slideIdx, setSlideIdx] = useState(0);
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

  const slide = HERO_SLIDES[slideIdx];

  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] overflow-x-clip">
      {/* ═══════════════════════════════════════════════════════════════
          1. HERO PLEINE LARGEUR LUMINEUX & STATUTAIRE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full h-[calc(100svh-4.5rem)] min-h-[580px] max-h-[880px] overflow-hidden bg-[#050914] text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.src}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.0 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Dégradé bas uniquement pour laisser les visuels respirer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050914]/88 via-[#050914]/20 to-transparent"
        />

        <div className="relative z-10 w-full h-full px-5 sm:px-8 lg:px-14 pb-10 sm:pb-14 pt-8 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 font-heading text-xs font-bold tracking-wide text-white">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" />
              {slide.tag}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-4xl space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <h1 className="font-heading font-extrabold text-[clamp(2.3rem,5.8vw,5.2rem)] leading-[1.0] tracking-[-0.035em] text-white">
                    {slide.title}
                  </h1>
                  <p className="text-sm sm:text-lg text-white/90 font-sans font-medium max-w-2xl">
                    {slide.sub}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <SplitArrowButton href="/oeth#simulateur" label="Simuler OETH 30 %" variant="white" />
                <SplitArrowButton href="/rendez-vous" label="Réserver un audit" variant="glass" />
              </div>
            </div>

            <div className="flex items-center gap-2 self-start lg:self-end bg-black/45 backdrop-blur-md p-1.5 rounded-full border border-white/15">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.tag}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold transition-all cursor-pointer ${
                    idx === slideIdx
                      ? "bg-white text-[#050914]"
                      : "text-white/75 hover:text-white"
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
          1B. BARRE DE RÉASSURANCE INSTITUTIONNELLE IMMÉDIATE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full bg-[#0A1128] text-white border-b border-white/10">
        <div className="w-full px-5 sm:px-8 lg:px-14 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_SIGNALS.map((item) => (
            <div key={item.label} className="border-l-2 border-[#34D399]/70 pl-3.5">
              <div className="font-heading font-extrabold text-xs sm:text-sm text-white">
                {item.label}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300 mt-0.5">
                {item.detail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. MANIFESTO ÉPURÉ + GRANDE PHOTO NEURO-ERGONOMIE 100 % PURE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 space-y-10 border-b border-[var(--border)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <h2 className="max-w-4xl font-heading font-extrabold text-[clamp(1.7rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.025em] text-slate-900 dark:text-white">
            Souveraineté cognitive pour les entreprises et les particuliers — via la méthode propriétaire{" "}
            <span className="text-[#087B53] dark:text-[#34D399]">C.O.M.E.S.</span> et le protocole{" "}
            <span className="text-amber-700 dark:text-[#E2BA6E]">Life-Reset</span>.
          </h2>
          <a
            href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
            download
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0A1128] hover:bg-[#087B53] dark:bg-white dark:text-[#050914] dark:hover:bg-slate-200 text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors w-fit"
          >
            <span>↓ Brochure B2B (4 p. PDF)</span>
          </a>
        </div>

        <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-2xl bg-[#0A1128]">
          <div
            ref={bigPhotoRef}
            className="relative w-full aspect-[16/9] max-h-[680px] overflow-hidden"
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
          </div>

          <div className="px-6 py-5 sm:px-10 sm:py-7 bg-[#0A1128] text-white flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                Moins de friction. Plus de lucidité.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Neuro-ergonomie appliquée · Audit initial payant, 100 % déduit si poursuite C.O.M.E.S.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 font-heading text-xs font-bold text-white">
                −68 % surcharge
              </span>
              <span className="px-4 py-2 rounded-full bg-white/10 border border-white/15 font-heading text-xs font-bold text-white">
                Diagnostic 72 h
              </span>
              <span className="px-4 py-2 rounded-full bg-[#087B53] font-heading text-xs font-bold text-white">
                −30 % OETH
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. LES 3 PÔLES D'INTERVENTION (PHOTOS 100 % PURE)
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {THREE_POLES.map((pole) => (
            <Link
              key={pole.title}
              href={pole.href}
              className="group relative rounded-3xl overflow-hidden bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/12 hover:border-[#087B53] dark:hover:border-[#34D399] shadow-md hover:shadow-2xl transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={pole.img}
                  alt={pole.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-[50%_22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 flex-1">
                <div className="space-y-1.5">
                  <span className="inline-block text-[11px] font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                    {pole.tag}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#34D399] transition-colors">
                    {pole.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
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
          4. MÉTHODE C.O.M.E.S.® (FLUIDE MOBILE / PINNÉ DESKTOP)
          ═══════════════════════════════════════════════════════════════ */}
      <ShowcaseStage />

      {/* ═══════════════════════════════════════════════════════════════
          5. ENJEUX & IMPACT CHIFFRÉ (HAUT CONTRASTE)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.03em]">
              Un levier concret par enjeu.
            </h2>
          </div>
          <PromptDrum3D />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. GRILLE CLAIRE DES OFFRES & TARIFS (TOUT LISIBLE EN 1 COUP D'ŒIL)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] border-b border-[var(--border)] space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.03em]">
              Tarifs &amp; Formats d&apos;Intervention
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Transparence totale : déduction OETH 30 % en B2B, facturation directe sans frais cachés pour les particuliers.
            </p>
          </div>
          <Link href="/prix" className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline">
            <span>Voir la grille complète</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        {/* 3 Niveaux B2B */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {OFFER_MATRIX.map((offer) => (
            <div
              key={offer.title}
              className={`rounded-3xl p-7 flex flex-col justify-between space-y-6 transition-all ${
                offer.highlight
                  ? "bg-[#0A1128] text-white border-2 border-[#087B53] shadow-2xl"
                  : "bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/12 shadow-sm"
              }`}
            >
              <div className="space-y-3">
                <span
                  className={`inline-block text-[11px] font-heading font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                    offer.highlight
                      ? "bg-[#087B53] text-white"
                      : "bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399]"
                  }`}
                >
                  {offer.badge}
                </span>
                <h3 className={`font-heading font-extrabold text-2xl ${offer.highlight ? "text-white" : "text-slate-900 dark:text-white"}`}>
                  {offer.title}
                </h3>
                <div className={`text-xs font-mono ${offer.highlight ? "text-slate-300" : "text-slate-500 dark:text-slate-400"}`}>
                  {offer.duration}
                </div>
                <p className={`text-sm leading-relaxed ${offer.highlight ? "text-slate-300" : "text-slate-600 dark:text-slate-300"}`}>
                  {offer.desc}
                </p>
              </div>

              <div className={`pt-5 border-t space-y-3 ${offer.highlight ? "border-white/15" : "border-slate-200 dark:border-white/10"}`}>
                <div>
                  <div className={`font-heading font-black text-2xl ${offer.highlight ? "text-white" : "text-slate-900 dark:text-white"}`}>
                    {offer.price}
                  </div>
                  <div className="text-xs font-heading font-bold text-[#34D399] dark:text-[#34D399] mt-0.5">
                    {offer.net}
                  </div>
                </div>
                <Link
                  href={offer.href}
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-colors ${
                    offer.highlight
                      ? "bg-white text-[#0A1128] hover:bg-slate-100"
                      : "bg-slate-900 dark:bg-white/10 text-white hover:bg-[#087B53]"
                  }`}
                >
                  <span>Détails du programme</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Barre B2G + Particuliers + Téléchargements PDF */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-amber-700 dark:text-[#E2BA6E]">
                Institutions B2G · France Travail &amp; Collectivités
              </span>
              <div className="font-heading font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">
                800 – 1 500 € HT / bénéficiaire
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Cohortes Niveau 1 (lots 50 pers. : 50–75 k€) · Chorus Pro &amp; FSE+
              </p>
            </div>
            <Link
              href="/services/b2g"
              className="shrink-0 px-5 py-2.5 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-xs font-heading font-bold uppercase tracking-wider text-slate-900 dark:text-white text-center"
            >
              Offre B2G
            </Link>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                Particuliers · Protocole Life-Reset (8 Piliers)
              </span>
              <div className="font-heading font-extrabold text-lg text-slate-900 dark:text-white mt-0.5">
                60 € / h · Audit 60 € déduit à 100 %
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Facturation directe transparente (hors SAP) · Amplitude 06h30–01h00
              </p>
            </div>
            <Link
              href="/particuliers"
              className="shrink-0 px-5 py-2.5 rounded-full border-2 border-[#087B53] text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399] hover:bg-[#087B53] hover:text-white text-center transition-colors"
            >
              Offre Life-Reset
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. PREUVE SOCIALE — RETOURS TERRAIN DRH, DAF & B2G
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)] space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.03em]">
            Retours terrain vérifiés.
          </h2>
          <Link href="/temoignages" className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline">
            <span>Tous les témoignages</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="p-7 rounded-3xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/12 shadow-sm flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-heading font-bold px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399]">
                    {item.period}
                  </span>
                  {item.score && (
                    <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300">
                      {item.score}/100
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  « {item.text} »
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                  {item.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.role} {item.location ? `· ${item.location}` : ""}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          8. SIMULATEUR OETH PLEINE LARGEUR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] border-b border-[var(--border)] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.03em]">
            Calculez votre déduction OETH.
          </h2>
          <Link href="/oeth" className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline">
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
          9. BANDEAU FONDATEUR & DOCUMENTATION 2026–2027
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
            <span className="font-heading text-xs uppercase tracking-[0.18em] text-[#E2BA6E] font-bold">
              Mounir BYAR · Fondateur &amp; Consultant en Ingénierie Cognitive
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight">
              20 ans d&apos;ingénierie. 15 000+ foyers audités. Cap sur 2027.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl">
              « Reprendre le contrôle de son attention, de ses décisions et de son énergie mentale — par l&apos;ingénierie du réel. »
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <SplitArrowButton href="/a-propos" label="Découvrir le parcours" variant="white" />
              <a
                href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>↓ Brochure B2B (4 p.)</span>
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
          10. AUDIT INITIAL & PRISE DE RENDEZ-VOUS 3 CLICS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="w-full px-5 sm:px-8 lg:px-14 py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18] space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.03em]">
            Réservez votre audit initial.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            L&apos;audit est payant (60 € en individuel / sur devis B2B–B2G) et{" "}
            <strong className="text-slate-900 dark:text-white">100 % déduit</strong> si vous poursuivez avec la méthode C.O.M.E.S.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 pt-2 text-xs font-heading font-bold text-slate-800 dark:text-slate-200">
            <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/15">
              ✓ Cartographie 360° sous 72 h
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/15">
              ✓ Indice de Souveraineté / 100
            </span>
            <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/15">
              ✓ Simulation OETH 30 % chiffrée
            </span>
          </div>
        </div>
        <AgendaDoctolib />
      </section>
    </div>
  );
}
