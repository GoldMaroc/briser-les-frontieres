"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ═══════════════════════════════════════════════════════════════
   1. SPLIT ARROW PILL BUTTON (SIGNATURE TRYPICO)
   ═══════════════════════════════════════════════════════════════ */
export function SplitArrowButton({
  href,
  label,
  variant = "primary",
  className = "",
}: {
  href: string;
  label: string;
  variant?: "primary" | "glass" | "white";
  className?: string;
}) {
  const pillStyles =
    variant === "white"
      ? "bg-white text-[#050914] group-hover:bg-slate-100 shadow-lg"
      : variant === "primary"
      ? "bg-[#087B53] text-white group-hover:bg-[#065F41] dark:bg-white dark:text-[#050914] dark:group-hover:bg-slate-100 shadow-md"
      : "bg-white/14 text-white border border-white/25 group-hover:bg-white/25 backdrop-blur-md";

  const circleStyles =
    variant === "white"
      ? "bg-white text-[#050914] group-hover:bg-slate-100 shadow-lg"
      : variant === "primary"
      ? "bg-[#087B53] text-white group-hover:bg-[#065F41] dark:bg-white dark:text-[#050914] shadow-md"
      : "bg-white/14 text-white border border-white/25 group-hover:bg-white/25 backdrop-blur-md";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 select-none active:scale-[0.97] transition-transform duration-200 ${className}`}
    >
      <span
        className={`h-[44px] px-6 rounded-full inline-flex items-center justify-center text-xs sm:text-[13px] font-heading font-bold tracking-wide transition-colors duration-300 whitespace-nowrap ${pillStyles}`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`relative w-[44px] h-[44px] rounded-full shrink-0 overflow-hidden inline-flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 ${circleStyles}`}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%]"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </span>
    </Link>
  );
}

/* ═══════════════════════════════════════════════════════════════
   2. MASKED WORD-BY-WORD REVEAL (SIGNATURE TRYPICO)
   ═══════════════════════════════════════════════════════════════ */
export function MaskedWordReveal({
  text,
  accentWords = [],
  className = "",
  as = "h1",
  delayStart = 0.12,
  accentClass = "text-[#34D399]",
}: {
  text: string;
  accentWords?: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  delayStart?: number;
  accentClass?: string;
}) {
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag className={className}>
      {words.map((word, i) => {
        const clean = word.replace(/[.,;:!?«»]/g, "").toLowerCase();
        const isAccent = accentWords.some((a) => clean.includes(a.toLowerCase()));
        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] mr-[0.25em] last:mr-0 align-bottom"
          >
            <motion.span
              initial={{ y: "105%", opacity: 0.15 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.9,
                delay: delayStart + i * 0.055,
                ease: EXPO_EASE,
              }}
              className={`inline-block ${isAccent ? accentClass : ""}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3. HIGH-CONTRAST EXECUTIVE SPOTLIGHT SHOWCASE (ZERO BLUR, ZERO TRUNCATE)
   ═══════════════════════════════════════════════════════════════ */
const DRUM_PROMPTS = [
  {
    tag: "B2B · DRH",
    metric: "−68 %",
    title: "Réduction de la surcharge cognitive en 90 jours",
    sub: "Méthode propriétaire C.O.M.E.S. · Postes de travail & télétravail Art. L1222-9.",
    href: "/services/b2b",
  },
  {
    tag: "B2B · DAF",
    metric: "−30 %",
    title: "Déduits directement de votre contribution OETH",
    sub: "Prise en compte des leviers OETH pour les entreprises éligibles · Déclaration nette en DSN d'avril (5 ou 15 mai).",
    href: "/oeth",
  },
  {
    tag: "Prévention RPS",
    metric: "45 000 €",
    title: "Coût moyen d'un seul burn-out évité en entreprise",
    sub: "Un arrêt longue durée prévenu finance plusieurs accompagnements C.O.M.E.S.",
    href: "/services/b2b",
  },
  {
    tag: "B2G · Insertion",
    metric: "35 %",
    title: "Lever les freins cognitifs avant la formation",
    sub: "Cohortes France Travail, RSA & Missions Locales — Piliers Clarifier & Organiser.",
    href: "/services/b2g",
  },
  {
    tag: "Particuliers",
    metric: "100 %",
    title: "Audit initial déduit si vous poursuivez avec C.O.M.E.S.",
    sub: "Protocole Life-Reset sur 8 piliers · Tarification transparente dès 60 €/h.",
    href: "/particuliers",
  },
];

export function PromptDrum3D() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % DRUM_PROMPTS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [paused]);

  const current = DRUM_PROMPTS[active];

  return (
    <div
      className="w-full space-y-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Sélecteur de profils net & lisible */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {DRUM_PROMPTS.map((item, idx) => {
          const isActive = idx === active;
          return (
            <button
              key={item.tag}
              type="button"
              onClick={() => setActive(idx)}
              className={`px-4 py-2 rounded-full text-xs font-heading font-bold tracking-wide transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0A1128] text-white dark:bg-white dark:text-[#050914] shadow-md"
                  : "bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20"
              }`}
            >
              {item.tag}
            </button>
          );
        })}
      </div>

      {/* Carte vedette haute visibilité (zéro texte flouté, zéro coupure ...) */}
      <motion.div
        key={current.tag}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EXPO_EASE }}
        className="rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-2xl p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center text-left"
      >
        <div className="md:col-span-4 md:border-r border-white/15 md:pr-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#087B53]/30 border border-[#34D399]/40 text-[#34D399] font-heading text-xs font-bold uppercase tracking-wider">
            {current.tag}
          </span>
          <div className="font-heading font-black text-4xl sm:text-6xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#E2BA6E] mt-3 leading-none">
            {current.metric}
          </div>
        </div>

        <div className="md:col-span-8 space-y-3">
          <h3 className="font-heading font-extrabold text-xl sm:text-3xl text-white leading-snug">
            {current.title}
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {current.sub}
          </p>
          <div className="pt-1">
            <Link
              href={current.href}
              className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#E2BA6E] hover:text-white transition-colors"
            >
              <span>Découvrir ce dispositif</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   4. CURVED ARC WHEEL — C · O · M · E · S (ULTRA-CONCIS)
   ═══════════════════════════════════════════════════════════════ */
const COMES_WHEEL = [
  { letter: "C", label: "CLARIFIER", metric: "Sous 72 h", line: "Cartographie cognitive & clôture Zeigarnik." },
  { letter: "O", label: "ORGANISER", metric: "Art. L1222-9", line: "Poste, télétravail & flux sans friction." },
  { letter: "M", label: "MAÎTRISER", metric: "−28 % erreurs", line: "Métacognition & hygiène numérique." },
  { letter: "E", label: "ÉNERGISER", metric: "Kaplan ART", line: "Restauration attentionnelle & prévention RPS." },
  { letter: "S", label: "STABILISER", metric: "QAI · 9 mois", line: "Ancrage durable & qualité de l'air intérieur." },
];

export function ComesArcWheel() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSelected((s) => (s + 1) % COMES_WHEEL.length);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-2.5">
      {COMES_WHEEL.map((item, idx) => {
        const isActive = idx === selected;
        const dist = Math.abs(idx - selected);
        return (
          <button
            key={item.letter}
            type="button"
            onClick={() => setSelected(idx)}
            style={{ transform: `translateX(${dist === 0 ? 10 : dist === 1 ? 4 : 0}px)` }}
            className={`w-full flex items-center justify-between gap-4 px-5 py-3.5 rounded-2xl border-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer text-left ${
              isActive
                ? "bg-[#087B53] text-white border-[#087B53] dark:bg-white dark:text-[#050914] dark:border-white shadow-lg"
                : "bg-white/80 dark:bg-white/[0.04] text-slate-600 dark:text-white/50 border-slate-200 dark:border-white/10 hover:border-[#087B53]/50"
            }`}
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span
                className={`w-9 h-9 rounded-xl shrink-0 flex items-center justify-center font-heading font-black text-lg ${
                  isActive
                    ? "bg-white/20 text-white dark:bg-[#087B53] dark:text-white"
                    : "bg-slate-200/70 dark:bg-white/10 text-slate-800 dark:text-white/80"
                }`}
              >
                {item.letter}
              </span>
              <div className="min-w-0">
                <div className="font-mono font-bold tracking-[0.16em] text-xs">{item.label}</div>
                <div
                  className={`text-xs truncate mt-0.5 ${
                    isActive ? "text-emerald-50 dark:text-slate-700 font-medium" : "text-slate-500 dark:text-white/40"
                  }`}
                >
                  {item.line}
                </div>
              </div>
            </div>
            <span
              className={`shrink-0 text-[11px] font-mono font-bold ${
                isActive ? "text-emerald-100 dark:text-[#087B53]" : "text-slate-400 dark:text-white/30"
              }`}
            >
              {item.metric}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5. FULL-WIDTH PHOTO FILMSTRIP MARQUEE (FLEXION / TRYPICO MOTION)
   ═══════════════════════════════════════════════════════════════ */
const FILMSTRIP_PHOTOS = [
  { src: "/images/blf-cognitive-precision.jpg", caption: "Neuro-Ergonomie · Poste & Posture" },
  { src: "/images/blf-hero-studio.jpg", caption: "Ergonomie Cognitive · Art. L1222-9" },
  { src: "/images/blf-b2b-strategy.jpg", caption: "Conseil B2B · DRH & DAF" },
  { src: "/images/blf-sanctuary-light.jpg", caption: "Sanctuaire Télétravail & Life-Reset" },
];

export function PhotoFilmstripMarquee() {
  const doubled = [...FILMSTRIP_PHOTOS, ...FILMSTRIP_PHOTOS];
  return (
    <div className="relative w-full overflow-hidden py-3">
      <div className="animate-footer-marquee flex items-center gap-5 px-4">
        {doubled.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            className="group w-[320px] sm:w-[440px] lg:w-[520px] rounded-2xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/12 bg-white dark:bg-[#0D1B2A] shadow-md"
          >
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 768px) 320px, 520px"
                className="object-cover object-[50%_22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3 text-xs font-heading font-bold text-slate-800 dark:text-slate-200 tracking-wide">
              {item.caption}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   6. FLOATING GLASS MEDALLIONS
   ═══════════════════════════════════════════════════════════════ */
const MEDALLIONS = [
  { val: "30 %", sub: "OETH HT", size: "w-28 h-28 sm:w-36 sm:h-36", dur: "5.8s", delay: "-0.5s", y: "-10px", accent: true },
  { val: "−68 %", sub: "Charge", size: "w-24 h-24 sm:w-32 sm:h-32", dur: "6.8s", delay: "-1.9s", y: "-9px" },
  { val: "45 k€", sub: "Burn-out", size: "w-32 h-32 sm:w-40 sm:h-40", dur: "5.4s", delay: "-1.1s", y: "-12px", accent: true },
  { val: "100 %", sub: "Audit déduit", size: "w-24 h-24 sm:w-32 sm:h-32", dur: "7.1s", delay: "-2.9s", y: "-8px" },
  { val: "15 000+", sub: "Audits", size: "w-28 h-28 sm:w-36 sm:h-36", dur: "6.2s", delay: "-0.3s", y: "-11px" },
  { val: "−23 %", sub: "Absences", size: "w-24 h-24 sm:w-32 sm:h-32", dur: "6.6s", delay: "-2.4s", y: "-9px" },
];

export function FloatingMedallions() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7">
      {MEDALLIONS.map((m, idx) => (
        <motion.div
          key={m.val}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay: idx * 0.06, ease: EXPO_EASE }}
          style={{ "--float-dur": m.dur, "--float-delay": m.delay, "--float-y": m.y } as React.CSSProperties}
          className={`animate-kinetic-float relative rounded-full flex flex-col items-center justify-center text-center p-3 transition-transform duration-300 hover:scale-110 ${m.size} ${
            m.accent
              ? "bg-gradient-to-br from-[#087B53] to-[#054A32] text-white shadow-[0_18px_45px_rgba(8,123,83,0.35)] border border-emerald-300/40"
              : "bg-white/95 dark:bg-white/[0.08] text-slate-900 dark:text-white border-2 border-slate-200 dark:border-white/15 shadow-xl backdrop-blur-xl"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full bg-gradient-to-b from-white/30 via-transparent to-transparent opacity-60"
          />
          <span className="relative z-10 font-heading font-black text-xl sm:text-2xl tracking-tight">
            {m.val}
          </span>
          <span className={`relative z-10 text-[10px] font-mono uppercase tracking-wider mt-0.5 font-bold ${m.accent ? "text-emerald-100" : "text-slate-500 dark:text-slate-300"}`}>
            {m.sub}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   7. DRAGGABLE 3D PHOTO CYLINDRICAL CAROUSEL (OFFRES B2B/B2G/SAP)
   ═══════════════════════════════════════════════════════════════ */
const CYLINDER_CARDS = [
  {
    code: "B2B · NIVEAU 1",
    title: "Audit & Quick Wins",
    price: "1 500 – 3 500 € HT",
    net: "−30 % OETH · 1 mois",
    line: "Piliers C & O · Résultats sous 72 h.",
    img: "/images/blf-hero-studio.jpg",
    href: "/services/b2b",
  },
  {
    code: "B2B · NIVEAU 2",
    title: "Exosquelette Logistique",
    price: "5 000 – 9 000 € HT",
    net: "−30 % OETH · 3 mois",
    line: "Managers · Piliers C, O, M & E.",
    img: "/images/blf-b2b-strategy.jpg",
    href: "/services/b2b",
  },
  {
    code: "B2B · NIVEAU 3",
    title: "Programme Premium",
    price: "21 600 – 36 000 € HT",
    net: "−30 % OETH · 9 mois / QAI",
    line: "C-Level & Post-Burn-out · 144 h.",
    img: "/images/blf-cognitive-precision.jpg",
    href: "/services/b2b",
  },
  {
    code: "B2G · PUBLIC",
    title: "Cohortes Insertion",
    price: "800 – 1 500 € HT / pers.",
    net: "France Travail · RSA · FSE+",
    line: "Levée des freins cognitifs (35 %).",
    img: "/images/blf-b2b-strategy.jpg",
    href: "/services/b2g",
  },
  {
    code: "PARTICULIERS · 8 PILIERS",
    title: "Protocole Life-Reset",
    price: "60 € / h (Tarif standard)",
    net: "Audit payant déduit si poursuite C.O.M.E.S.",
    line: "8 Piliers à domicile · Veille 06h30–01h00.",
    img: "/images/blf-sanctuary-light.jpg",
    href: "/particuliers",
  },
];

export function CylindricalCarousel3D() {
  const [index, setIndex] = useState(1);
  const dragStartX = useRef<number | null>(null);
  const total = CYLINDER_CARDS.length;

  const step = (dir: number) => setIndex((prev) => (prev + dir + total) % total);

  return (
    <div className="space-y-7">
      <div
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current === null) return;
          const dx = e.clientX - dragStartX.current;
          if (dx < -40) step(1);
          else if (dx > 40) step(-1);
          dragStartX.current = null;
        }}
        className="relative h-[490px] sm:h-[520px] w-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: "1200px" }}
      >
        {CYLINDER_CARDS.map((card, i) => {
          let offset = i - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const abs = Math.abs(offset);

          const rotateY = offset * -24;
          const translateX = offset * 340;
          const translateZ = abs === 0 ? 0 : abs === 1 ? -110 : -240;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.68 : 0.2;
          const scale = abs === 0 ? 1 : abs === 1 ? 0.9 : 0.78;

          return (
            <motion.div
              key={card.title}
              onClick={() => setIndex(i)}
              animate={{ x: translateX, z: translateZ, rotateY, opacity, scale }}
              transition={{ duration: 0.7, ease: EXPO_EASE }}
              style={{ transformStyle: "preserve-3d", zIndex: 30 - abs * 10 }}
              className={`absolute w-[300px] sm:w-[360px] h-[460px] sm:h-[490px] rounded-3xl overflow-hidden flex flex-col justify-between ${
                abs === 0
                  ? "bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] dark:border-[#34D399]/75 shadow-[0_24px_70px_rgba(8,123,83,0.25)]"
                  : "bg-slate-50 dark:bg-[#111E32] border-2 border-slate-200 dark:border-white/10 shadow-lg"
              }`}
            >
              {/* Photo 100 % pure sans texte superposé */}
              <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
                <Image src={card.img} alt={card.title} fill sizes="360px" className="object-cover object-[50%_22%]" />
              </div>

              {/* Contenu net & structuré sous la photo */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[10.5px] font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                    {card.code}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 pt-0.5">
                    {card.line}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-white/10">
                  <div>
                    <div className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                      {card.price}
                    </div>
                    <div className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">
                      {card.net}
                    </div>
                  </div>
                  <Link
                    href={card.href}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
                  >
                    <span>Voir l&apos;offre</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Offre précédente"
          className="w-11 h-11 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 hover:border-[#087B53] text-slate-900 dark:text-white flex items-center justify-center font-bold cursor-pointer"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {CYLINDER_CARDS.map((c, idx) => (
            <button
              key={c.title}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={c.title}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === index ? "w-8 bg-[#087B53] dark:bg-[#34D399]" : "w-2 bg-slate-300 dark:bg-white/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Offre suivante"
          className="w-11 h-11 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 hover:border-[#087B53] text-slate-900 dark:text-white flex items-center justify-center font-bold cursor-pointer"
        >
          →
        </button>
      </div>
    </div>
  );
}
