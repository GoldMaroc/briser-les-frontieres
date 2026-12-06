"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";
import ArrowIcon from "@/components/ui/ArrowIcon";
import {
  SITE_CONFIG,
  SMIC_HORAIRE_BRUT,
  SMIC_DATE_VIGUEUR,
  OETH_BRACKETS,
  OETH_ELIGIBILITY_STATEMENT,
  formatEuros,
} from "@/lib/siteConfig";

const TRUST_SIGNALS = [
  { label: "Prévention RPS & DUERP", detail: "Conformité Art. L4121-1 à L4121-3" },
  { label: "Organisation & Télétravail", detail: "Suivi de la charge · Art. L1222-9" },
  { label: "Éligibilité OETH (30 % HT)", detail: "Art. D5212-22 · Attestation DSN fournie" },
  { label: "Grille Score 24", detail: "Diagnostic objectif · Livrable sous 48 h" },
];

const NATIONAL_FIGURES = [
  {
    value: "4,3 % à 5,1 %",
    label:
      "Taux d'absentéisme dans le secteur privé en France. Les arrêts longs concentrent près des deux tiers (~64 %) des journées perdues.",
    source: "Sources : Baromètres Malakoff Humanis & WTW",
  },
  {
    value: "37,8 %",
    label:
      "Part des troubles psychologiques dans les arrêts de plus de 30 jours (1re cause devant les TMS) — et plus de 44 % chez les cadres et managers.",
    source: "Source : Baromètre Absentéisme Malakoff Humanis",
  },
  {
    value: "23 min 15 s",
    label:
      "Temps moyen nécessaire à un collaborateur pour retrouver sa pleine concentration après une interruption sur une tâche complexe.",
    source: "Source : Pr Gloria Mark, UC Irvine (études terrain)",
  },
];

const COMPARISON_ROWS = [
  {
    classic: "Webinaires génériques ou conférences théoriques sans effet durable au poste de travail.",
    terrain: "Observation directe des postes, des flux, des réunions et des canaux numériques de votre équipe.",
  },
  {
    classic: "Discours individuel renvoyant la gestion du stress sur le seul salarié.",
    terrain: "Action concrète sur les causes organisationnelles : priorités, règles collectives et interruptions.",
  },
  {
    classic: "Aucun indicateur factuel avant/après ni traçabilité exploitable par la direction.",
    terrain: "Mesure objective via la Grille Score 24 et plan d'actions livré sous 48 h intégrable au DUERP.",
  },
  {
    classic: "Déploiement lourd et coûteux imposé d'emblée à l'ensemble de l'entreprise.",
    terrain: "Porte d'entrée pragmatique : une Intervention Pilote sur 5 à 10 personnes pour valider sur pièces.",
  },
];

const COMES_STEPS = [
  {
    letter: "C",
    title: "Clarifier",
    desc: "Cartographier les priorités réelles, les sources d'interruptions récurrentes et les zones de flou dans la répartition des décisions.",
  },
  {
    letter: "O",
    title: "Organiser",
    desc: "Restructurer les flux de travail, les séquences de concentration, les règles de coordination d'équipe et le fonctionnement hybride / télétravail.",
  },
  {
    letter: "M",
    title: "Maîtriser",
    desc: "Instaurer une hygiène numérique sobre : règles d'usage des messageries, hiérarchisation des urgences, cadence et format des réunions.",
  },
  {
    letter: "É",
    title: "Énergiser",
    desc: "Réduire l'usure attentionnelle par des ajustements concrets de l'environnement de travail, des rythmes opérationnels et des pauses utiles.",
  },
  {
    letter: "S",
    title: "Stabiliser",
    desc: "Formaliser des règles simples et autonomes, puis vérifier leur tenue dans le temps par une re-mesure objective à la Grille Score 24.",
  },
];

export default function SovereigntyCyberneticHero() {
  const smicFormatted = SMIC_HORAIRE_BRUT.toFixed(2).replace(".", ",");

  return (
    <div className="bg-[var(--bg)] text-[var(--text-primary)]">
      {/* ═══════════════════════════════════════════════════════════════
          1. HERO INSTITUTIONNEL B2B PME
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[420px] rounded-full bg-gradient-to-br from-[#087B53]/30 via-[#34D399]/10 to-[#E2BA6E]/20 blur-[120px]"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-[#E2BA6E] text-[11px] font-mono font-bold uppercase tracking-[0.16em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              <span>Intervention opérationnelle PME (20 à 150 salariés) · Reims, Grand Est &amp; France</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-[-0.025em] text-white">
              Réduisez la surcharge mentale, les frictions organisationnelles et l&apos;absentéisme de vos équipes —{" "}
              <span className="text-[#34D399]">sans discours théorique.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              J&apos;interviens directement sur site auprès des dirigeants, DRH, DAF et équipes encadrantes pour objectiver la charge mentale opérationnelle, réorganiser les flux de travail et installer une hygiène numérique sobre. Format d&apos;entrée maîtrisé (<strong>Intervention Pilote</strong>) et <strong>éligibilité OETH à hauteur de 30 % du coût de main-d&apos;œuvre HT</strong> (art. D5212-22).
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider shadow-lg transition-colors"
              >
                <span>Réserver un échange gratuit (15 min)</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
              <a
                href="#pilote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/10 text-white text-xs sm:text-sm font-heading font-semibold uppercase tracking-wider transition-colors"
              >
                <span>Découvrir l&apos;Intervention Pilote</span>
              </a>
              <a
                href={SITE_CONFIG.brochurePdfPath}
                download
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#E2BA6E]/40 bg-[#E2BA6E]/10 hover:bg-[#E2BA6E]/20 text-[#E2BA6E] text-xs font-heading font-bold uppercase tracking-wider transition-colors"
              >
                <span>↓ Brochure B2B (4 p. PDF)</span>
              </a>
            </div>
          </div>

          {/* Bandeau de réassurance factuel en 4 points */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_SIGNALS.map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-white/[0.04] border border-white/10"
              >
                <div className="font-heading font-bold text-sm text-white">
                  {item.label}
                </div>
                <div className="text-xs text-slate-300 mt-1">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. LE CONSTAT TERRAIN SOURCÉ + PHOTO NEURO-ERGONOMIQUE
          ═══════════════════════════════════════════════════════════════ */}
      <section id="constat" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 py-16 sm:py-22 space-y-12 border-b border-[var(--border)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E]">
              01 · LE CONSTAT TERRAIN
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-900 dark:text-white leading-tight">
              La surcharge mentale est un risque opérationnel et financier mesurable.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Dans les PME de 20 à 150 salariés, la perte de lucidité ne résulte pas d&apos;un manque de compétence des équipes : elle provient d&apos;une accumulation d&apos;interruptions, de boucles ouvertes (<strong>Zeigarnik, 1927</strong>) et de charge extrinsèque générée par les outils et procédures floues (<strong>Sweller, 1988</strong>).
            </p>
          </div>
        </div>

        {/* 3 données nationales sourcées */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NATIONAL_FIGURES.map((item) => (
            <div
              key={item.value}
              className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 shadow-xs space-y-2.5"
            >
              <div className="font-heading font-extrabold text-3xl sm:text-4xl text-[#0A1128] dark:text-white">
                {item.value}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.label}
              </p>
              <div className="pt-1 text-[11px] font-mono font-semibold text-[#087B53] dark:text-[#34D399]">
                {item.source}
              </div>
            </div>
          ))}
        </div>

        {/* Grande photo neuro-ergonomique sans contre-jour ni surcharge visuelle */}
        <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-xl bg-[#0A1128]">
          <div className="relative w-full aspect-[16/9] max-h-[620px] overflow-hidden">
            <Image
              src="/images/blf-cognitive-precision.jpg"
              alt="Poste de travail neuro-ergonomique sans contre-jour ni surcharge visuelle — Briser les Frontières"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="p-5 sm:p-6 bg-[#0A1128] text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/10">
            <div>
              <h3 className="font-heading font-bold text-lg text-white">
                Moins de friction. Plus de lucidité au poste de travail.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Ergonomie opérationnelle, cadre légal DUERP (art. L4121-1 à L4121-3) et suivi du travail hybride (art. L1222-9).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono font-bold">
              <span className="px-3 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
                Grille Score 24
              </span>
              <span className="px-3 py-1.5 rounded-full bg-white/10 text-slate-200 border border-white/15">
                Livrable DUERP 48 h
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#087B53] text-white">
                Éligible OETH 30 % HT
              </span>
            </div>
          </div>
        </div>

        {/* Tableau comparatif 2 colonnes */}
        <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 dark:border-white/15 bg-white dark:bg-[#0D1B2A] shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10">
                <th className="px-6 py-4 font-heading font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-white/5 w-1/2">
                  Approches théoriques classiques
                </th>
                <th className="px-6 py-4 font-heading font-bold text-white bg-[#0A1128] w-1/2">
                  Approche terrain Briser les Frontières
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.classic}>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400 align-top">
                    {row.classic}
                  </td>
                  <td className="px-6 py-4 text-slate-900 dark:text-white font-medium bg-emerald-50/40 dark:bg-[#087B53]/10 align-top">
                    {row.terrain}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. L'OFFRE PORTE D'ENTRÉE : INTERVENTION PILOTE / DIAGNOSTIC EXPRESS
          ═══════════════════════════════════════════════════════════════ */}
      <section id="pilote" className="py-16 sm:py-22 bg-slate-50/70 dark:bg-[#081022] border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E]">
                02 · L&apos;OFFRE PORTE D&apos;ENTRÉE
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
                Intervention Pilote / Diagnostic Express
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Un format court et maîtrisé pour objectiver les frictions sur une équipe cible avant d&apos;envisager un déploiement plus large — sans engagement pluriannuel.
              </p>
            </div>
            <Link
              href="/rendez-vous"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors w-fit"
            >
              <span>Échange de cadrage gratuit (15 min)</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">01 · CADRAGE GRATUIT</span>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Échange 15 minutes</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Point direct avec la direction, la DRH ou le DAF pour confirmer le périmètre et la pertinence du format pilote.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">02 · SUR SITE</span>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Demi-journée ou 1 journée</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Intervention ciblée auprès d&apos;une équipe de <strong>5 à 10 cadres ou collaborateurs</strong> exposés à la charge mentale.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2.5">
              <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">03 · MESURE OBJECTIVE</span>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Grille Score 24</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Évaluation factuelle avant/après des interruptions, des flux et de l&apos;hygiène numérique. Constats collectifs anonymisés (RGPD).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] space-y-2.5 shadow-sm">
              <span className="text-xs font-mono font-bold text-[#087B53] dark:text-[#34D399]">04 · LIVRABLE 48 H</span>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Plan d&apos;actions DUERP</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Rapport de synthèse livré sous 48 h, exploitable par la direction et directement intégrable au <strong>DUERP</strong> (art. L4121-1 à L4121-3).
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0D1B2A] border border-dashed border-[#087B53]/50 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Suite possible sur devis après le pilote :</strong> accompagnement équipe sur <strong>1 à 3 mois</strong> pour ancrer durablement les règles d&apos;organisation et mesurer l&apos;évolution sur la Grille Score 24 — sans engagement automatique.
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. MÉTHODE PROPRIÉTAIRE C.O.M.E.S.
          ═══════════════════════════════════════════════════════════════ */}
      <section id="methode" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 py-16 sm:py-22 space-y-10 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-3xl">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E]">
            03 · INGÉNIERIE ORGANISATIONNELLE EN 5 ÉTAPES
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            Méthode propriétaire C.O.M.E.S.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Un protocole pragmatique, sans jargon clinique ni concepts abstraits, conçu pour agir sur les conditions concrètes d&apos;exécution au quotidien.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {COMES_STEPS.map((step) => (
            <div
              key={step.letter}
              className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-xl bg-[#0A1128] text-[#E2BA6E] font-heading font-extrabold text-xl flex items-center justify-center">
                {step.letter}
              </div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. BLOC ÉLIGIBILITÉ OETH 30 % HT (NEUTRE & SANS STIGMATISATION)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="bg-[#0A1128] text-white py-16 sm:py-22 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#E2BA6E]">
              04 · LEVIER FINANCIER ENTREPRISES ≥ 20 ETP
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight text-white">
              Éligibilité OETH : 30 % du coût de main-d&apos;œuvre HT déductibles.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Le dispositif transitoire d&apos;écrêtement OETH a pris fin au <strong className="text-white">1er janvier 2025</strong> (applicable dès la DOETH 2025 en DSN d&apos;avril, échéances des 5 ou 15 mai). Les entreprises assujetties (≥ 20 ETP) sous le seuil de 6 % sont désormais facturées sans amortisseur.
            </p>
            <div className="p-5 rounded-2xl bg-white/[0.06] border-l-4 border-[#E2BA6E] text-xs sm:text-sm text-slate-100 leading-relaxed">
              {OETH_ELIGIBILITY_STATEMENT}
            </div>
            <div className="pt-2">
              <Link
                href="/oeth#simulateur"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>Simuler ma déduction OETH en ligne</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] overflow-hidden">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-wider text-[#E2BA6E] font-bold">
                  Barème légal (Art. D5212-20 &amp; D5212-21)
                </span>
                <span className="text-slate-400">SMIC {smicFormatted} € ({SMIC_DATE_VIGUEUR})</span>
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <tbody className="divide-y divide-white/10">
                  {OETH_BRACKETS.map((row) => (
                    <tr
                      key={row.label}
                      className={row.isMajoration ? "bg-[#E2BA6E]/15" : ""}
                    >
                      <td className="px-5 py-3.5 text-slate-200">{row.label}</td>
                      <td className="px-5 py-3.5 font-mono font-bold text-white whitespace-nowrap text-right">
                        {row.coeff.toLocaleString("fr-FR")} × SMIC ({formatEuros(row.coeff * SMIC_HORAIRE_BRUT)})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. QUI INTERVIENT ? (MOUNIR BYAR — PORTRAIT STUDIO)
          ═══════════════════════════════════════════════════════════════ */}
      <section id="intervenant" className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-14 py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 rounded-3xl p-7 sm:p-10 shadow-sm">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-white/15 shadow-lg">
              <Image
                src="/images/mounir-byar-studio.jpg"
                alt="Mounir Byar — Fondateur de Briser les Frontières"
                fill
                sizes="(max-width: 1024px) 280px, 300px"
                className="object-cover object-[50%_15%]"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E]">
              05 · QUI INTERVIENT DANS VOTRE ENTREPRISE ?
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white leading-tight">
              {SITE_CONFIG.founder} — Fondateur de {SITE_CONFIG.brand}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              J&apos;interviens personnellement dans votre entreprise, sans sous-traitance commerciale ni discours formaté. Mon approche s&apos;appuie sur plus de <strong>20 ans de conduite et coordination de projets complexes</strong> et plus de <strong>15 000 diagnostics et visites de terrain</strong> réalisés.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <strong className="text-[#087B53] dark:text-[#34D399]">✓</strong> Ancrage Reims, Marne &amp; Grand Est — France entière
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <strong className="text-[#087B53] dark:text-[#34D399]">✓</strong> Intervention directe du fondateur (zéro sous-traitance)
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <strong className="text-[#087B53] dark:text-[#34D399]">✓</strong> Démarche 100 % organisationnelle &amp; opérationnelle
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <strong className="text-[#087B53] dark:text-[#34D399]">✓</strong> Posture strictement non clinique (ni médecin, ni psychologue)
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_CONFIG.brochurePdfPath}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0A1128] hover:bg-[#087B53] dark:bg-white dark:text-[#050914] dark:hover:bg-slate-200 text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>↓ Télécharger la Brochure B2B (4 pages · PDF)</span>
              </a>
              <a
                href={SITE_CONFIG.trifoldPdfPath}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
              >
                <span>↓ Plaquette 3 Volets (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. PLANNING INTERACTIF — ÉCHANGE DE CADRAGE GRATUIT (15 MIN)
          ═══════════════════════════════════════════════════════════════ */}
      <section id="agenda" className="py-16 sm:py-22 bg-slate-50/70 dark:bg-[#050A18]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E]">
              06 · PASSER À L&apos;ACTION SANS ENGAGEMENT
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
              Réservez votre échange de cadrage gratuit (15 min)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Sélectionnez directement un créneau dans l&apos;agenda ci-dessous ou appelez le{" "}
              <a href={SITE_CONFIG.phoneHref} className="font-bold text-[#087B53] dark:text-[#34D399] underline">
                {SITE_CONFIG.phoneDisplay}
              </a>.
            </p>
          </div>

          <AgendaDoctolib />
        </div>
      </section>
    </div>
  );
}
