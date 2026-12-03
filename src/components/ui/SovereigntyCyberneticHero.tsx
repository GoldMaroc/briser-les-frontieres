"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  SplitArrowButton,
  MaskedWordReveal,
  PromptDrum3D,
  ComesArcWheel,
  FloatingMedallions,
  CylindricalCarousel3D,
} from "@/components/ui/KineticPrimitives";
import OethSimulator from "@/components/ui/OethSimulator";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

const ORBITAL_RINGS = [
  { w: 520, h: 780, depth: "16px", dur: "6.5s", delay: "-1.2s", op: "0.42", rot: "50.34deg" },
  { w: 720, h: 1040, depth: "24px", dur: "7.4s", delay: "-3.1s", op: "0.34", rot: "50.34deg" },
  { w: 940, h: 1320, depth: "32px", dur: "8.2s", delay: "-5.0s", op: "0.26", rot: "50.34deg" },
  { w: 1180, h: 1620, depth: "40px", dur: "9.1s", delay: "-2.4s", op: "0.18", rot: "50.34deg" },
];

export default function SovereigntyCyberneticHero() {
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven orbital zoom & smooth content exit (Trypico --hz architecture)
  const ringsScale = useTransform(heroScroll, [0, 1], [1, 1.48]);
  const ringsOpacity = useTransform(heroScroll, [0, 0.85, 1], [1, 0.55, 0.12]);
  const heroContentY = useTransform(heroScroll, [0, 1], [0, -70]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.72, 1], [1, 0.85, 0.15]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = heroStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", nx.toFixed(3));
    el.style.setProperty("--py", ny.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = heroStageRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] overflow-x-clip">
      
      {/* ═══════════════════════════════════════════════════════════════
          1. HERO ORBITAL PARALLAX + SCROLL-ZOOM TRACK (TRYPICO ENGINE)
          ═══════════════════════════════════════════════════════════════ */}
      <section ref={heroTrackRef} className="relative w-full h-[145vh] sm:h-[155vh]">
        <div
          ref={heroStageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="sticky top-0 h-[calc(100svh-4.5rem)] min-h-[620px] w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-[#030712] dark:via-[#070E20] dark:to-[#030712] border-b border-[var(--border)]"
        >
          {/* Ambient Luminous Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#087B53]/12 dark:bg-[#087B53]/22 blur-[120px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[35%] left-[60%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-amber-500/8 dark:bg-[#E2BA6E]/12 blur-[100px]"
          />

          {/* Concentric Tilted Orbital Rings (Mouse Parallax + Breathe + Scroll Zoom) */}
          <motion.div
            aria-hidden="true"
            style={{ scale: ringsScale, opacity: ringsOpacity }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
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
                    stroke="url(#blf-orbit-grad)"
                    strokeWidth={idx === 0 ? "1.6" : "1.1"}
                  />
                  <defs>
                    <linearGradient id="blf-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#087B53" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#34D399" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#E2BA6E" stopOpacity="0.85" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            ))}
          </motion.div>

          {/* Bottom soft atmospheric veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white dark:from-[#030712] to-transparent"
          />

          {/* Centered Editorial Hero Copy */}
          <motion.div
            style={{ y: heroContentY, opacity: heroContentOpacity }}
            className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex flex-wrap items-center justify-center gap-2"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-white/10 border border-[#087B53]/30 dark:border-white/15 backdrop-blur-md text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-[0.18em] shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#087B53] dark:bg-[#34D399] animate-pulse" />
                Ingénierie de la Souveraineté Cognitive
              </span>
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-amber-500/12 dark:bg-[#E2BA6E]/15 border border-amber-600/30 dark:border-[#E2BA6E]/30 backdrop-blur-md text-amber-800 dark:text-[#E2BA6E] font-mono text-[11px] font-bold uppercase tracking-wider">
                Consultant TIH · −30 % OETH
              </span>
            </motion.div>

            <MaskedWordReveal
              as="h1"
              text="Libérez le potentiel cognitif de vos équipes."
              accentWords={["cognitif"]}
              className="font-heading font-extrabold text-[clamp(2.2rem,5.4vw,4.6rem)] text-slate-900 dark:text-white tracking-[-0.035em] leading-[1.03] text-balance"
              delayStart={0.18}
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans"
            >
              La méthode propriétaire <strong>C.O.M.E.S.</strong> (INPI) réduit la surcharge mentale, prévient le burn-out et convertit votre contribution OETH en investissement rentable (Art. D5212-22) — complétée par le protocole <strong>Life-Reset</strong> (−50 % URSSAF SAP).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
            >
              <SplitArrowButton href="/oeth#simulateur" label="Simuler ma déduction OETH" variant="primary" />
              <SplitArrowButton href="/methode" label="Explorer C.O.M.E.S." variant="glass" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3 text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold"
            >
              <span>✓ TIH · RQTH à vie</span>
              <span>✓ Art. D5212-22 &amp; L1222-9</span>
              <span>✓ OSP NOVA (−50 % SAP)</span>
              <span>✓ RGPD Natif</span>
            </motion.div>
          </motion.div>

          {/* Indicateur de scroll */}
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-white/45">
            <span>Scrollez</span>
            <span className="animate-bounce">↓</span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. 3D INTERACTIVE SCENARIO DRUM (MEET BLF · TRYPICO DRUM)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-slate-50/80 dark:bg-[#050A18] border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10 text-center">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#087B53] dark:text-[#34D399] font-bold block">
              INGÉNIERIE DU RÉEL.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Votre capital cérébral. Votre levier financier."
              accentWords={["cérébral", "financier"]}
              className="font-heading font-extrabold text-[clamp(1.9rem,4vw,3.3rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
              Survolez ou cliquez un scénario pour explorer les problématiques résolues quotidiennement par Briser les Frontières.
            </p>
          </div>

          <PromptDrum3D />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. CURVED ARC WHEEL — LA MÉTHODE C.O.M.E.S. EN ACTION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#087B53] dark:text-[#E2BA6E] font-bold block">
              ARCHITECTURE PROPRIÉTAIRE INPI.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Cinq piliers. Une souveraineté mesurable."
              accentWords={["souveraineté"]}
              className="font-heading font-extrabold text-[clamp(1.9rem,3.8vw,3.2rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              À la croisée des sciences cognitives (Sweller, Kaplan ART, Zeigarnik) et de l&apos;ergonomie matérielle de terrain, chaque pilier produit des livrables auditables avant et après intervention.
            </p>
          </div>

          <ComesArcWheel />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. FLOATING GLASS MEDALLIONS — CHIFFRES & IMPACT TERRAIN
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-slate-50/80 dark:bg-[#050A18] border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 text-center space-y-10">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#087B53] dark:text-[#34D399] font-bold block">
              IMPACT QUANTIFIÉ &amp; ROI FIRST.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Des indicateurs tangibles. Zéro discours vague."
              accentWords={["tangibles"]}
              className="font-heading font-extrabold text-[clamp(1.9rem,3.8vw,3.1rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Face aux 120 milliards d&apos;euros annuels d&apos;absentéisme et à la fin de l&apos;écrêtement OETH, chaque mission démontre un double retour sur investissement cognitif et fiscal.
            </p>
          </div>

          <FloatingMedallions />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. DRAGGABLE 3D CYLINDRICAL CAROUSEL — NOS OFFRES B2B / B2G / SAP
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#087B53] dark:text-[#E2BA6E] font-bold block">
              INTERVENTIONS SUR-MESURE · GLISSEZ OU CLIQUEZ.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Entreprises, Institutions & Particuliers."
              accentWords={["Institutions"]}
              className="font-heading font-extrabold text-[clamp(1.9rem,3.8vw,3.2rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Faites pivoter le carrousel 3D pour explorer nos 3 niveaux B2B (déductibles OETH 30 %), nos cohortes B2G et le Protocole Life-Reset SAP (−50 % URSSAF).
            </p>
          </div>

          <CylindricalCarousel3D />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. SIMULATEUR DE DÉDUCTION OETH EN TEMPS RÉEL
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-slate-50/80 dark:bg-[#050A18] border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#087B53] dark:text-[#34D399] font-bold block">
              ARTICLE D5212-22 · FIN DE L&apos;ÉCRÊTEMENT OETH.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Simulez votre déduction OETH en 10 secondes."
              accentWords={["OETH"]}
              className="font-heading font-extrabold text-[clamp(1.9rem,3.8vw,3.1rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
          </div>

          <OethSimulator compact />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. LE FONDATEUR — MOUNIR BYAR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 dark:border-white/15 shadow-2xl group">
                <Image
                  src="/images/mounir-byar-fondateur.jpg"
                  alt="Mounir BYAR — Fondateur de Briser les Frontières, Consultant TIH"
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#0A1128]/90 backdrop-blur-md border border-white/15 text-white">
                  <div className="text-xs font-heading font-extrabold">Mounir BYAR</div>
                  <div className="text-[10.5px] font-mono text-[#34D399]">
                    Consultant TIH · RQTH à vie · SIREN 513 852 020
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold block">
                LE FONDATEUR &amp; LA KOSMOS ACADEMY.
              </span>
              <MaskedWordReveal
                as="h2"
                text="20 ans d'ingénierie. 15 000 foyers audités."
                accentWords={["15", "000"]}
                className="font-heading font-extrabold text-[clamp(1.8rem,3.4vw,2.9rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.08]"
              />
              <blockquote className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.04] border-l-4 border-[#087B53] text-sm sm:text-base italic text-slate-800 dark:text-slate-200">
                « La souveraineté cognitive, c&apos;est la capacité à reprendre le contrôle de son attention, de ses décisions et de son énergie mentale — pour soi, et pour son organisation. »
              </blockquote>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Travailleur Indépendant Handicapé (RQTH à vie) et Organisme de Services à la Personne déclaré NOVA, Mounir BYAR déploie la méthode <strong>C.O.M.E.S.</strong> sur toute la France (B2B / B2G) et le protocole <strong>Life-Reset</strong> sur le Grand Reims, tout en bâtissant la <strong>Kosmos Academy</strong> pour certifier un réseau national d&apos;Ingénieurs de la Souveraineté TIH.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <SplitArrowButton href="/a-propos" label="Découvrir le parcours" variant="primary" />
                <SplitArrowButton href="/audit" label="Test de charge cognitive" variant="glass" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          8. PRISE DE RENDEZ-VOUS IMMÉDIATE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 sm:py-28 bg-slate-50/80 dark:bg-[#050A18]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#087B53] dark:text-[#34D399] font-bold block">
              PREMIER ÉCHANGE OFFERT.
            </span>
            <MaskedWordReveal
              as="h2"
              text="Planifiez votre créneau en 3 clics."
              accentWords={["3", "clics"]}
              className="font-heading font-extrabold text-[clamp(1.8rem,3.6vw,3rem)] text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06]"
            />
          </div>
          <AgendaDoctolib />
        </div>
      </section>
    </div>
  );
}
