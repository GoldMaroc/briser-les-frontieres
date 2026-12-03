"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ═══════════════════════════════════════════════════════════════
   1. SPLIT ARROW PILL BUTTON (SIGNATURE TRYPICO)
   Pill principale + cercle 42x42 avec swap diagonal ↗ au survol
   ═══════════════════════════════════════════════════════════════ */
export function SplitArrowButton({
  href,
  label,
  variant = "primary",
  className = "",
}: {
  href: string;
  label: string;
  variant?: "primary" | "glass" | "dark";
  className?: string;
}) {
  const pillStyles =
    variant === "primary"
      ? "bg-[#087B53] text-white group-hover:bg-[#065F41] dark:bg-white dark:text-[#050914] dark:group-hover:bg-slate-100 shadow-md"
      : variant === "dark"
      ? "bg-[#0A1128] text-white group-hover:bg-[#087B53] dark:bg-white/15 dark:text-white dark:group-hover:bg-white/25 border border-white/15"
      : "bg-slate-900/8 dark:bg-white/10 text-slate-900 dark:text-white border border-slate-900/15 dark:border-white/15 group-hover:bg-slate-900/14 dark:group-hover:bg-white/20 backdrop-blur-md";

  const circleStyles =
    variant === "primary"
      ? "bg-[#087B53] text-white group-hover:bg-[#065F41] dark:bg-white dark:text-[#050914]"
      : variant === "dark"
      ? "bg-[#0A1128] text-white group-hover:bg-[#087B53] dark:bg-white/15 dark:text-white border border-white/15"
      : "bg-slate-900/8 dark:bg-white/10 text-slate-900 dark:text-white border border-slate-900/15 dark:border-white/15 backdrop-blur-md";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 select-none active:scale-[0.97] transition-transform duration-200 ${className}`}
    >
      <span
        className={`h-[44px] px-6 rounded-full inline-flex items-center justify-center text-xs sm:text-[13px] font-heading font-bold tracking-wide transition-colors duration-300 ${pillStyles}`}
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
   Chaque mot monte depuis un masque overflow-hidden avec Expo ease
   ═══════════════════════════════════════════════════════════════ */
export function MaskedWordReveal({
  text,
  accentWords = [],
  className = "",
  as = "h1",
  delayStart = 0.15,
}: {
  text: string;
  accentWords?: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  delayStart?: number;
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
            className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] mr-[0.26em] last:mr-0 align-bottom"
          >
            <motion.span
              initial={{ y: "105%", opacity: 0.2 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.95,
                delay: delayStart + i * 0.055,
                ease: EXPO_EASE,
              }}
              className={`inline-block ${
                isAccent ? "text-[#087B53] dark:text-[#34D399]" : ""
              }`}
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
   3. 3D PROMPT DRUM (SIGNATURE TRYPICO)
   Tambour vertical glassmorphique 5 scénarios avec scale + blur
   ═══════════════════════════════════════════════════════════════ */
const DRUM_PROMPTS = [
  {
    tag: "B2B · DRH / QVCT",
    text: "« Réduire de 68 % la surcharge cognitive de nos managers en télétravail. »",
  },
  {
    tag: "B2B · DAF / OETH",
    text: "« Déduire 30 % de la mission de notre contribution OETH (Art. D5212-22). »",
  },
  {
    tag: "B2B · PRÉVENTION RPS",
    text: "« Éviter un burn-out à 45 000 € grâce à l'exosquelette logistique C.O.M.E.S. »",
  },
  {
    tag: "B2G · FRANCE TRAVAIL",
    text: "« Lever les freins cognitifs de nos allocataires avant la formation. »",
  },
  {
    tag: "SAP · PARTICULIERS",
    text: "« Restructurer mes 8 piliers de vie avec −50 % d'Avance Immédiate URSSAF. »",
  },
];

export function PromptDrum3D() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % DRUM_PROMPTS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused]);

  const len = DRUM_PROMPTS.length;

  return (
    <div
      className="relative w-full max-w-3xl mx-auto h-[290px] sm:h-[310px] flex items-center justify-center select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Halo lumineux central */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-1/2 -translate-y-1/2 h-24 rounded-full bg-[#087B53]/18 dark:bg-[#34D399]/18 blur-3xl"
      />

      {DRUM_PROMPTS.map((item, idx) => {
        let offset = idx - active;
        if (offset > len / 2) offset -= len;
        if (offset < -len / 2) offset += len;

        const abs = Math.abs(offset);
        const y = offset * 68;
        const scale = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.7;
        const opacity = abs === 0 ? 1 : abs === 1 ? 0.48 : 0.16;
        const blur = abs === 0 ? 0 : abs === 1 ? 1.5 : 5;
        const zIndex = 20 - abs * 5;

        return (
          <motion.button
            key={item.tag}
            type="button"
            onClick={() => setActive(idx)}
            animate={{
              y,
              scale,
              opacity,
              filter: `blur(${blur}px)`,
            }}
            transition={{
              duration: 0.9,
              ease: [0.32, 0.72, 0, 1],
            }}
            style={{ zIndex }}
            className={`absolute w-[94%] sm:w-[88%] px-5 sm:px-7 py-4 sm:py-5 rounded-2xl text-left backdrop-blur-xl transition-colors cursor-pointer ${
              abs === 0
                ? "bg-white dark:bg-white/12 border-2 border-[#087B53] dark:border-[#34D399]/60 shadow-[0_12px_40px_rgba(8,123,83,0.22)] dark:shadow-[0_0_45px_rgba(52,211,153,0.22)]"
                : "bg-slate-100/80 dark:bg-white/[0.05] border border-slate-300/70 dark:border-white/10"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="shrink-0 inline-flex self-start px-2.5 py-1 rounded-full bg-[#087B53]/12 dark:bg-[#34D399]/15 text-[#087B53] dark:text-[#34D399] font-mono text-[10px] font-bold uppercase tracking-wider">
                {item.tag}
              </span>
              <span className="text-xs sm:text-base font-heading font-bold text-slate-900 dark:text-white leading-snug">
                {item.text}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   4. CURVED ARC WHEEL — C · O · M · E · S (SIGNATURE MULTI-AI ARC)
   ═══════════════════════════════════════════════════════════════ */
const COMES_WHEEL = [
  {
    letter: "C",
    label: "CLARIFIER",
    metric: "Sous 72 h",
    science: "Sweller · Effet Zeigarnik",
    title: "Cartographie cognitive à 360°",
    desc: "Identification chirurgicale de la charge cognitive extrinsèque, clôture des boucles ouvertes et assainissement immédiat du poste de travail.",
  },
  {
    letter: "O",
    label: "ORGANISER",
    metric: "Art. L1222-9",
    science: "Ergonomie spatiale & flux",
    title: "Exosquelette matériel et numérique",
    desc: "Rationalisation physique du bureau/télétravail, protocoles de réunions efficaces, communication asynchrone et blocs de travail profond.",
  },
  {
    letter: "M",
    label: "MAÎTRISER",
    metric: "−28 % erreurs",
    science: "Baddeley · Kahneman · Gross",
    title: "Compétences métacognitives",
    desc: "Formation opérationnelle aux mécanismes cérébraux : détection de la fatigue décisionnelle, gestion des interruptions et hygiène numérique.",
  },
  {
    letter: "E",
    label: "ÉNERGISER",
    metric: "−23 % absentéisme",
    science: "Kaplan ART · Régulation SAR",
    title: "Restauration de l'attention dirigée",
    desc: "Sanctuarisation de zones à « fascination douce », rythmes de récupération et prévention mesurable de l'épuisement professionnel.",
  },
  {
    letter: "S",
    label: "STABILISER",
    metric: "QAI · 9 mois",
    science: "Métrologie CO2 / COV & SOP",
    title: "Gouvernance & autonomie pérenne",
    desc: "Ancrage comportemental sur 144 h (Niveau 3), tableaux de bord mensuels, référents internes et audits de Qualité de l'Air Intérieur.",
  },
];

export function ComesArcWheel() {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSelected((s) => (s + 1) % COMES_WHEEL.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const current = COMES_WHEEL[selected];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Roue verticale courbée façon Multi-AI Wheel */}
      <div className="lg:col-span-5 relative py-4">
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-4 top-2 bottom-2 w-12 border-l-2 border-dashed border-[#087B53]/30 dark:border-[#34D399]/30 rounded-l-[100%]"
        />
        <div className="space-y-2.5 sm:pl-10">
          {COMES_WHEEL.map((item, idx) => {
            const isActive = idx === selected;
            const dist = Math.abs(idx - selected);
            return (
              <button
                key={item.letter}
                type="button"
                onClick={() => setSelected(idx)}
                style={{
                  transform: `translateX(${dist === 0 ? 12 : dist === 1 ? 4 : 0}px)`,
                }}
                className={`w-full flex items-center justify-between px-5 py-3.5 rounded-2xl border-2 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer text-left ${
                  isActive
                    ? "bg-[#087B53] text-white border-[#087B53] dark:bg-white dark:text-[#050914] dark:border-white shadow-lg scale-[1.02]"
                    : "bg-white/70 dark:bg-white/[0.04] text-slate-500 dark:text-white/45 border-slate-200 dark:border-white/10 hover:border-[#087B53]/50 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-heading font-black text-base ${
                      isActive
                        ? "bg-white/20 text-white dark:bg-[#087B53] dark:text-white"
                        : "bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-white/70"
                    }`}
                  >
                    {item.letter}
                  </span>
                  <span className="font-mono font-bold tracking-[0.18em] text-xs sm:text-sm">
                    {item.label}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-mono font-semibold ${
                    isActive
                      ? "text-emerald-100 dark:text-[#087B53]"
                      : "text-slate-400 dark:text-white/30"
                  }`}
                >
                  {item.metric}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Console de télémétrie active */}
      <div className="lg:col-span-7">
        <motion.div
          key={current.letter}
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: EXPO_EASE }}
          className="relative p-7 sm:p-10 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-2xl overflow-hidden"
        >
          {/* Accent radial */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#087B53]/15 dark:bg-[#34D399]/15 blur-3xl"
          />

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087B53]/10 dark:bg-[#34D399]/15 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
                PILIER {selected + 1} / 5 · {current.science}
              </span>
              <span className="font-mono text-xs font-extrabold text-amber-800 dark:text-[#E2BA6E]">
                {current.metric}
              </span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="font-heading font-black text-5xl sm:text-6xl text-[#087B53] dark:text-[#34D399]">
                {current.letter}
              </span>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
                {current.title}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {current.desc}
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-white/10">
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                Propriété Intellectuelle INPI · Standard Operating Procedures (SOP)
              </span>
              <SplitArrowButton href="/methode" label="Explorer C.O.M.E.S." variant="primary" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5. FLOATING GLASS LENS MEDALLIONS (SIGNATURE MADE FOR LISTENING)
   Médaillons circulaires flottants indépendants + reflets verre
   ═══════════════════════════════════════════════════════════════ */
const MEDALLIONS = [
  { val: "30 %", sub: "Déduction OETH", size: "w-32 h-32 sm:w-36 sm:h-36", dur: "6.4s", delay: "-0.8s", y: "-10px", accent: true },
  { val: "−68 %", sub: "Charge cognitive", size: "w-28 h-28 sm:w-32 sm:h-32", dur: "7.2s", delay: "-2.1s", y: "-8px" },
  { val: "45 k€", sub: "Burn-out évité", size: "w-36 h-36 sm:w-44 sm:h-44", dur: "6.0s", delay: "-1.4s", y: "-12px", accent: true },
  { val: "−50 %", sub: "URSSAF SAP", size: "w-28 h-28 sm:w-32 sm:h-32", dur: "7.6s", delay: "-3.2s", y: "-9px" },
  { val: "15 000+", sub: "Audits terrain", size: "w-32 h-32 sm:w-36 sm:h-36", dur: "6.8s", delay: "-0.4s", y: "-11px" },
  { val: "−23 %", sub: "Absentéisme", size: "w-28 h-28 sm:w-32 sm:h-32", dur: "7.0s", delay: "-2.7s", y: "-8px" },
];

export function FloatingMedallions() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-4">
      {MEDALLIONS.map((m, idx) => (
        <motion.div
          key={m.val}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, delay: idx * 0.08, ease: EXPO_EASE }}
          style={
            {
              "--float-dur": m.dur,
              "--float-delay": m.delay,
              "--float-y": m.y,
            } as React.CSSProperties
          }
          className={`animate-kinetic-float relative rounded-full flex flex-col items-center justify-center text-center p-3 cursor-default transition-transform duration-300 hover:scale-110 ${m.size} ${
            m.accent
              ? "bg-gradient-to-br from-[#087B53] to-[#054A32] text-white shadow-[0_18px_45px_rgba(8,123,83,0.35)] border border-emerald-300/40"
              : "bg-white/90 dark:bg-white/[0.07] text-slate-900 dark:text-white border-2 border-slate-200 dark:border-white/15 shadow-xl backdrop-blur-xl"
          }`}
        >
          {/* Specular glass glare */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full bg-gradient-to-b from-white/30 via-transparent to-transparent opacity-60"
          />
          <span className="relative z-10 font-heading font-black text-xl sm:text-2xl tracking-tight">
            {m.val}
          </span>
          <span
            className={`relative z-10 text-[10px] font-mono uppercase tracking-wider mt-1 font-bold ${
              m.accent ? "text-emerald-100" : "text-slate-500 dark:text-slate-300"
            }`}
          >
            {m.sub}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   6. DRAGGABLE 3D CYLINDRICAL CAROUSEL (SIGNATURE CONNECT ON YOUR TERMS)
   Cartes disposées sur un cylindre 3D rotatif (drag + boutons)
   ═══════════════════════════════════════════════════════════════ */
const CYLINDER_CARDS = [
  {
    code: "B2B · NIVEAU 1",
    title: "Audit & Quick Wins",
    duration: "1 mois · Piliers C & O",
    price: "1 500 € – 3 500 € HT",
    net: "Déductible OETH −30 %",
    desc: "Intervention coup de poing sur la charge cognitive extrinsèque et les boucles ouvertes (Zeigarnik).",
    href: "/services/b2b",
    icon: "01",
  },
  {
    code: "B2B · NIVEAU 2",
    title: "Exosquelette Logistique",
    duration: "3 mois · Piliers C, O, M & E",
    price: "5 000 € – 9 000 € HT",
    net: "Déductible OETH −30 %",
    desc: "Protection RPS pour managers & talents clés : routines automatisées, hygiène numérique et Kaplan ART.",
    href: "/services/b2b",
    icon: "02",
  },
  {
    code: "B2B · NIVEAU 3",
    title: "Programme Premium QAI",
    duration: "9 mois · 144 h · Intégral",
    price: "21 600 € – 36 000 € HT",
    net: "Déductible OETH −30 %",
    desc: "Accompagnement C-Level ou retour post-burn-out avec ancrage long terme et métrologie Qualité de l'Air Intérieur.",
    href: "/services/b2b",
    icon: "03",
  },
  {
    code: "B2G · INSTITUTIONS",
    title: "Cohortes Insertion",
    duration: "Lots · France Travail / RSA",
    price: "800 € – 1 500 € HT / pers.",
    net: "Marchés publics & FSE+",
    desc: "Lever les freins périphériques et le tunnel cognitif des 35 % de demandeurs d'emploi bloqués avant la formation.",
    href: "/services/b2g",
    icon: "B2G",
  },
  {
    code: "SAP · PARTICULIERS",
    title: "Protocole Life-Reset",
    duration: "8 Piliers · Audit 60 min offert",
    price: "30 € / h net (60 € brut)",
    net: "Avance Immédiate −50 %",
    desc: "Restructuration complète de l'habitat, de l'administratif et du quotidien (OSP NOVA · Reims).",
    href: "/particuliers",
    icon: "SAP",
  },
];

export function CylindricalCarousel3D() {
  const [index, setIndex] = useState(1);
  const dragStartX = useRef<number | null>(null);
  const total = CYLINDER_CARDS.length;

  const step = (dir: number) => {
    setIndex((prev) => (prev + dir + total) % total);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (dx < -40) step(1);
    else if (dx > 40) step(-1);
    dragStartX.current = null;
  };

  return (
    <div className="space-y-8">
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative h-[430px] sm:h-[460px] w-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: "1150px" }}
      >
        {CYLINDER_CARDS.map((card, i) => {
          let offset = i - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const abs = Math.abs(offset);

          const rotateY = offset * -28;
          const translateX = offset * 310;
          const translateZ = abs === 0 ? 0 : abs === 1 ? -110 : -240;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.65 : 0.22;
          const scale = abs === 0 ? 1 : abs === 1 ? 0.9 : 0.78;

          return (
            <motion.div
              key={card.title}
              onClick={() => setIndex(i)}
              animate={{
                x: translateX,
                z: translateZ,
                rotateY,
                opacity,
                scale,
              }}
              transition={{
                duration: 0.75,
                ease: EXPO_EASE,
              }}
              style={{
                transformStyle: "preserve-3d",
                zIndex: 30 - abs * 10,
              }}
              className={`absolute w-[290px] sm:w-[330px] h-[395px] sm:h-[420px] rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-shadow ${
                abs === 0
                  ? "bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] dark:border-[#34D399]/70 shadow-[0_24px_65px_rgba(8,123,83,0.22)] dark:shadow-[0_24px_65px_rgba(0,0,0,0.65)]"
                  : "bg-slate-50/95 dark:bg-[#111E32]/85 border-2 border-slate-200 dark:border-white/10 shadow-lg"
              }`}
            >
              {/* Concentric ripple rings behind icon badge (PICO Connect style) */}
              <div className="relative flex items-center justify-between">
                <span className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                  {card.code}
                </span>
                <div className="relative w-12 h-12 flex items-center justify-center">
                  {abs === 0 && (
                    <span
                      aria-hidden="true"
                      className="animate-connect-ripple absolute inset-0 rounded-full border border-[#087B53]/50 dark:border-[#34D399]/50"
                    />
                  )}
                  <span className="relative z-10 w-11 h-11 rounded-full bg-[#087B53]/12 dark:bg-white/10 border border-[#087B53]/30 dark:border-white/20 flex items-center justify-center font-mono font-extrabold text-xs text-[#087B53] dark:text-[#E2BA6E]">
                    {card.icon}
                  </span>
                </div>
              </div>

              <div className="space-y-3 my-auto">
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white leading-tight">
                  {card.title}
                </h3>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {card.duration}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <div>
                  <div className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                    {card.price}
                  </div>
                  <div className="text-[11px] font-mono font-bold text-[#087B53] dark:text-[#34D399]">
                    {card.net}
                  </div>
                </div>
                <Link
                  href={card.href}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
                >
                  <span>Découvrir le détail</span>
                  <span>↗</span>
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Contrôles tactiles & indicateurs */}
      <div className="flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Offre précédente"
          className="w-11 h-11 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 hover:border-[#087B53] text-slate-900 dark:text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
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
                idx === index
                  ? "w-8 bg-[#087B53] dark:bg-[#34D399]"
                  : "w-2 bg-slate-300 dark:bg-white/25"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Offre suivante"
          className="w-11 h-11 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 hover:border-[#087B53] text-slate-900 dark:text-white flex items-center justify-center font-bold cursor-pointer transition-colors"
        >
          →
        </button>
      </div>
    </div>
  );
}
