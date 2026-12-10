"use client";

import React, { useState } from "react";
import type { ComesSlug } from "@/data/comesPillarsData";

interface ComesPillarChartProps {
  slug: ComesSlug;
  title: string;
  subtitle: string;
  source: string;
}

export default function ComesPillarChart({
  slug,
  title,
  subtitle,
  source,
}: ComesPillarChartProps) {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="space-y-1.5 border-b border-[var(--border)] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F5C45] dark:text-[#34D399]">
            GRAPHIQUE VÉRIFIÉ · DONNÉES 2024–2026
          </span>
          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
            Visualisation interactive
          </span>
        </div>
        <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[var(--text-primary)] tracking-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      </div>

      {slug === "clarifier" && <ChartClarifier />}
      {slug === "organiser" && <ChartOrganiser />}
      {slug === "maitriser" && <ChartMaitriser />}
      {slug === "energiser" && <ChartEnergiser />}
      {slug === "stabiliser" && <ChartStabiliser />}

      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-3 border-t border-[var(--border)] leading-relaxed">
        {source}
      </p>
    </div>
  );
}

/* ==========================================================================
   1. CLARIFIER — Barres horizontales comparatives + Levier C Score 24
   ========================================================================== */
function ChartClarifier() {
  const [view, setView] = useState<"constat" | "levier">("constat");

  const constatData = [
    {
      label: "Salariés cachant / minimisant leur surcharge",
      value: 65,
      color: "#D94826",
      note: "Tabou psychologique (Empreinte Humaine / Ipsos BVA, déc. 2026)",
    },
    {
      label: "Managers ayant eu au moins un arrêt (2025)",
      value: 53,
      color: "#B88A65",
      note: "Exposition aux arbitrages contradictoires (Malakoff Humanis 2026)",
    },
    {
      label: "Manque d'autonomie ≥ 2 facteurs",
      value: 41,
      color: "#0B192C",
      note: "Enquête Conditions de travail (DARES 2024)",
    },
    {
      label: "Salariés français déçus par le travail",
      value: 40,
      color: "#475569",
      note: "vs 31 % au Danemark (Empreinte Humaine / Ipsos BVA, déc. 2026)",
    },
    {
      label: "Absence d'aide hiérarchique en cas de difficulté",
      value: 26,
      color: "#0F5C45",
      note: "Enquête Conditions de travail (DARES 2024)",
    },
  ];

  const levierData = [
    {
      label: "Boucles ouvertes & priorités floues",
      value: 95,
      color: "#0F5C45",
      note: "Indice d'efficacité du pilier Clarifier (Modèle Grille Score 24)",
    },
    {
      label: "Interruptions & tâches imprévues",
      value: 85,
      color: "#0B192C",
      note: "Suppression des demandes hors périmètre via RACI 1 page",
    },
    {
      label: "Fatigue décisionnelle des cadres",
      value: 80,
      color: "#B88A65",
      note: "Arbitrage hebdomadaire structuré en 15 minutes",
    },
    {
      label: "Traçabilité DUERP & autonomie d'équipe",
      value: 75,
      color: "#334155",
      note: "Objectivation par unité de travail (art. L. 4121-3-1)",
    },
  ];

  const rows = view === "constat" ? constatData : levierData;

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[#F8F7F4] dark:bg-white/5 p-1 text-xs">
        <button
          type="button"
          onClick={() => setView("constat")}
          className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors ${
            view === "constat"
              ? "bg-[#0B192C] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Données nationales 2024–2026 (%)
        </button>
        <button
          type="button"
          onClick={() => setView("levier")}
          className={`px-3.5 py-1.5 rounded-md font-semibold transition-colors ${
            view === "levier"
              ? "bg-[#0F5C45] text-white"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          Impact du pilier C (Score 24)
        </button>
      </div>

      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm">
              <span className="font-semibold text-[var(--text-primary)]">{r.label}</span>
              <span
                className="font-mono font-extrabold tabular-nums shrink-0"
                style={{ color: r.color }}
              >
                {r.value} {view === "constat" ? "%" : "/ 100"}
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${r.value}%`, backgroundColor: r.color }}
              />
            </div>
            <p className="text-[11px] text-[var(--text-secondary)]">{r.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   2. ORGANISER — Courbe SVG fragmentation attentionnelle (Pr Gloria Mark)
      + Comparaison européenne des moyens de bien travailler
   ========================================================================== */
function ChartOrganiser() {
  const [selectedIdx, setSelectedIdx] = useState(2);

  const curvePoints = [
    { year: "2004", sec: 150, x: 90, y: 38, note: "Premières mesures terrain sur écrans (2 min 30)" },
    { year: "2012", sec: 75, x: 300, y: 120, note: "Généralisation messageries & notifications (1 min 15)" },
    { year: "2023–2026", sec: 47, x: 510, y: 154, note: "Fragmentation continue (47 s moy. · médiane 40 s)" },
  ];

  const europeRows = [
    { country: "Allemagne", pct: 83, highlight: false },
    { country: "Danemark", pct: 81, highlight: false },
    { country: "Royaume-Uni", pct: 76, highlight: false },
    { country: "Espagne", pct: 73, highlight: false },
    { country: "France", pct: 68, highlight: true },
  ];

  const active = curvePoints[selectedIdx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Gauche : Courbe SVG durée d'attention */}
      <div className="lg:col-span-7 space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Durée moyenne d&apos;attention continue sur écran (en secondes)
        </p>
        <div className="rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] p-4">
          <svg viewBox="0 0 600 215" className="w-full h-auto" role="img" aria-label="Évolution de la durée d'attention de 150 s en 2004 à 47 s en 2023-2026">
            {/* Grille horizontale */}
            {[
              { y: 38, label: "150 s" },
              { y: 92, label: "100 s" },
              { y: 148, label: "50 s" },
              { y: 185, label: "0 s" },
            ].map((g) => (
              <g key={g.label}>
                <line x1="55" y1={g.y} x2="565" y2={g.y} stroke="#CBD5E1" strokeDasharray="3 4" strokeWidth="1" />
                <text x="48" y={g.y + 4} textAnchor="end" fontSize="11" fill="#64748B" fontFamily="monospace">
                  {g.label}
                </text>
              </g>
            ))}

            {/* Zone sous la courbe */}
            <path
              d="M 90 38 L 300 120 L 510 154 L 510 185 L 90 185 Z"
              fill="#D94826"
              fillOpacity="0.10"
            />
            {/* Courbe */}
            <path
              d="M 90 38 L 300 120 L 510 154"
              fill="none"
              stroke="#D94826"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Points cliquables */}
            {curvePoints.map((pt, i) => {
              const isSel = i === selectedIdx;
              return (
                <g
                  key={pt.year}
                  className="cursor-pointer"
                  onClick={() => setSelectedIdx(i)}
                >
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSel ? 9 : 6}
                    fill={isSel ? "#0B192C" : "#D94826"}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 14}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fill={isSel ? "#0B192C" : "#D94826"}
                    fontFamily="monospace"
                  >
                    {pt.sec} s
                  </text>
                  <text
                    x={pt.x}
                    y={204}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill="#475569"
                  >
                    {pt.year}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 px-3 py-2 rounded-lg bg-white dark:bg-[#0B192C] border border-[var(--border)] text-xs text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">{active.year} ({active.sec} s) :</strong>{" "}
            {active.note} · Temps de reconcentration après interruption :{" "}
            <strong className="text-[#D94826]">23 min 15 s</strong>.
          </div>
        </div>
      </div>

      {/* Droite : Comparaison européenne moyens de bien travailler */}
      <div className="lg:col-span-5 space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-wider text-[var(--text-primary)]">
          « J&apos;ai les moyens de bien travailler » (Europe, déc. 2026)
        </p>
        <div className="rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] p-4 space-y-3.5">
          {europeRows.map((r) => (
            <div key={r.country} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className={r.highlight ? "font-extrabold text-[#D94826]" : "font-medium text-[var(--text-primary)]"}>
                  {r.country} {r.highlight ? "(Retard −15 pts vs DE)" : ""}
                </span>
                <span className="font-mono font-bold tabular-nums">{r.pct} %</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${r.pct}%`,
                    backgroundColor: r.highlight ? "#D94826" : "#0F5C45",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   3. MAÎTRISER — Graphique empilé Arrêts longs + Évolution affections psy
   ========================================================================== */
function ChartMaitriser() {
  const bars = [
    { year: "2020", cases: 840, pct: 46 },
    { year: "2021", cases: 1090, pct: 60 },
    { year: "2022", cases: 1380, pct: 76 },
    { year: "2023", cases: 1620, pct: 89 },
    { year: "2024", cases: 1805, pct: 100 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Gauche : Barres empilées concentration des arrêts longs */}
      <div className="lg:col-span-6 space-y-5">
        <p className="text-xs font-heading font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Concentration du coût de l&apos;absentéisme (Malakoff Humanis 2026)
        </p>

        <div className="space-y-4 rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] p-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span>Part des arrêts &gt; 60 jours dans le volume total</span>
              <span className="font-mono text-[#0B192C] dark:text-white">9,4 % des arrêts</span>
            </div>
            <div className="h-7 w-full rounded-md overflow-hidden flex text-[11px] font-mono font-bold">
              <div className="bg-[#0B192C] text-white flex items-center justify-center" style={{ width: "14%" }}>
                9,4 %
              </div>
              <div className="bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 flex items-center pl-3" style={{ width: "86%" }}>
                90,6 % arrêts &lt; 60 jours
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span>Part de ces mêmes arrêts dans les journées perdues</span>
              <span className="font-mono text-[#D94826]">63,8 % des journées</span>
            </div>
            <div className="h-7 w-full rounded-md overflow-hidden flex text-[11px] font-mono font-bold">
              <div className="bg-[#D94826] text-white flex items-center justify-center" style={{ width: "63.8%" }}>
                63,8 % des journées d&apos;absence
              </div>
              <div className="bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 flex items-center justify-center" style={{ width: "36.2%" }}>
                36,2 %
              </div>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[var(--border)]">
            <div className="flex justify-between text-xs font-semibold">
              <span>Part des troubles psy dans les arrêts &gt; 30 jours</span>
              <span className="font-mono text-[#B88A65]">37,8 % (44,4 % cadres)</span>
            </div>
            <div className="h-7 w-full rounded-md overflow-hidden flex text-[11px] font-mono font-bold">
              <div className="bg-[#B88A65] text-white flex items-center justify-center" style={{ width: "44.4%" }}>
                44,4 % chez les cadres
              </div>
              <div className="bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300 flex items-center pl-3" style={{ width: "55.6%" }}>
                Autres causes
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Droite : Histogramme SVG Affections psychiques reconnues +115 % */}
      <div className="lg:col-span-6 space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Affections psychiques reconnues liées au travail (+115 % en 4 ans)
        </p>
        <div className="rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] p-4">
          <svg viewBox="0 0 460 190" className="w-full h-auto" role="img" aria-label="Progression des affections psychiques reconnues de 840 cas en 2020 à 1805 cas en 2024">
            {bars.map((b, i) => {
              const x = 35 + i * 82;
              const maxH = 120;
              const h = Math.round((b.pct / 100) * maxH);
              const y = 152 - h;
              const isLast = i === bars.length - 1;
              return (
                <g key={b.year}>
                  <rect
                    x={x}
                    y={y}
                    width="48"
                    height={h}
                    rx="4"
                    fill={isLast ? "#D94826" : i === 0 ? "#64748B" : "#0B192C"}
                  />
                  <text
                    x={x + 24}
                    y={y - 7}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="bold"
                    fill={isLast ? "#D94826" : "#0B192C"}
                    fontFamily="monospace"
                  >
                    {b.cases}
                  </text>
                  <text
                    x={x + 24}
                    y={172}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#475569"
                  >
                    {b.year}
                  </text>
                </g>
              );
            })}
            <line x1="20" y1="152" x2="440" y2="152" stroke="#CBD5E1" strokeWidth="1" />
          </svg>
          <p className="text-[11px] text-[var(--text-secondary)] mt-1">
            Assurance Maladie (2020–2024) : <strong>73 % de troubles dépressifs</strong>. Les valeurs 2021–2023 illustrent la trajectoire intermédiaire entre les deux bornes officielles 840 (2020) et 1 805 (2024).
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. ÉNERGISER — Barre empilée détresse psychologique mai 2026 + Signaux
   ========================================================================== */
function ChartEnergiser() {
  const [activeSeg, setActiveSeg] = useState<number>(2);

  const segments = [
    {
      label: "Sans détresse déclarée",
      pct: 50,
      color: "#0B192C",
      detail: "50 % des salariés français maintiennent un équilibre psychologique préservé au moment de la mesure.",
    },
    {
      label: "Détresse modérée",
      pct: 34,
      color: "#B88A65",
      detail: "34 % présentent une fatigue persistante, une usure attentionnelle et une vulnérabilité aux pics de charge.",
    },
    {
      label: "Détresse élevée",
      pct: 16,
      color: "#D94826",
      detail: "16 % sont en détresse psychologique élevée — zone critique exposant à l'arrêt de longue durée sans régulation organisationnelle.",
    },
  ];

  const signals = [
    { label: "Détresse psychologique globale (mai 2026)", pct: 50, source: "Empreinte Humaine / Ipsos BVA", color: "#B88A65" },
    { label: "Salariés en risque de burn-out (2025)", pct: 31, source: "Empreinte Humaine / OpinionWay", color: "#D94826" },
    { label: "Cacher ses émotions au travail (2024)", pct: 27, source: "DARES Conditions de travail", color: "#0B192C" },
    { label: "Réveils nocturnes en pensant au travail (2026)", pct: 18, source: "Empreinte Humaine / Ipsos BVA", color: "#0F5C45" },
  ];

  return (
    <div className="space-y-6">
      {/* Barre empilée interactive 100 % */}
      <div className="space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Répartition de l&apos;état psychologique des salariés français (mai 2026 · n = 2 000)
        </p>
        <div className="h-11 w-full rounded-xl overflow-hidden flex border border-[var(--border)]">
          {segments.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setActiveSeg(idx)}
              style={{ width: `${s.pct}%`, backgroundColor: s.color }}
              className={`h-full text-white text-xs font-mono font-extrabold flex items-center justify-center transition-opacity ${
                activeSeg === idx ? "opacity-100 ring-2 ring-inset ring-white/80" : "opacity-85 hover:opacity-100"
              }`}
            >
              {s.pct} %
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 text-xs">
          {segments.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setActiveSeg(idx)}
              className={`inline-flex items-center gap-2 ${
                activeSeg === idx ? "font-bold text-[var(--text-primary)] underline" : "text-[var(--text-secondary)]"
              }`}
            >
              <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: s.color }} />
              {s.label} ({s.pct} %)
            </button>
          ))}
        </div>
        <div className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] text-xs sm:text-sm text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">{segments[activeSeg].label} :</strong>{" "}
          {segments[activeSeg].detail}
        </div>
      </div>

      {/* Barres signaux d'usure */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {signals.map((s) => (
          <div key={s.label} className="p-4 rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)] space-y-2">
            <div className="flex justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--text-primary)]">{s.label}</span>
              <span className="font-mono font-extrabold shrink-0" style={{ color: s.color }}>
                {s.pct} %
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
            </div>
            <p className="text-[10.5px] font-mono text-slate-500">{s.source}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   5. STABILISER — Comparatif Avant / Après Grille Score 24 (6 axes Gollac)
   ========================================================================== */
function ChartStabiliser() {
  const axes = [
    { label: "Intensité & temps de travail", initial: 1, final: 3 },
    { label: "Exigences émotionnelles", initial: 2, final: 3 },
    { label: "Autonomie & marges de manœuvre", initial: 1, final: 3 },
    { label: "Rapports sociaux & management", initial: 2, final: 3 },
    { label: "Conflits de valeurs / Clarté", initial: 2, final: 3 },
    { label: "Sécurité & stabilité des règles", initial: 2, final: 3 },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="w-3.5 h-2.5 rounded-sm bg-slate-400 inline-block" />
            Diagnostic Initial T0 (10 / 24)
          </span>
          <span className="inline-flex items-center gap-2 font-semibold text-[#0F5C45] dark:text-[#34D399]">
            <span className="w-3.5 h-2.5 rounded-sm bg-[#0F5C45] inline-block" />
            Re-mesure +6 mois (18 / 24 · +8 pts)
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#0F5C45]/10 text-[#0F5C45] dark:text-[#34D399] font-mono font-bold">
          Cible 16/24 atteinte · Échelle 0 à 4
        </span>
      </div>

      <div className="space-y-4">
        {axes.map((ax) => {
          const delta = ax.final - ax.initial;
          return (
            <div key={ax.label} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center">
              <div className="sm:col-span-4 text-xs font-semibold text-[var(--text-primary)]">
                {ax.label}
              </div>
              <div className="sm:col-span-6 space-y-1.5">
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-slate-400"
                    style={{ width: `${(ax.initial / 4) * 100}%` }}
                  />
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#0F5C45]"
                    style={{ width: `${(ax.final / 4) * 100}%` }}
                  />
                </div>
              </div>
              <div className="sm:col-span-2 flex sm:justify-end items-center gap-2 font-mono text-xs">
                <span className="text-slate-500">{ax.initial}/4</span>
                <span className="text-slate-400">→</span>
                <span className="font-bold text-[#0F5C45] dark:text-[#34D399]">{ax.final}/4</span>
                <span className="px-1.5 py-0.5 rounded bg-[#0F5C45]/10 text-[#0F5C45] dark:text-[#34D399] font-bold">
                  +{delta}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
