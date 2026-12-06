"use client";

import { useState } from "react";
import { FIG03_ATTENTION_CURVE, FIG03_MILESTONES } from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

export default function Fig03AttentionTimeline() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMilestone = FIG03_MILESTONES[selectedIdx];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedIdx((idx + 1) % FIG03_MILESTONES.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedIdx((idx - 1 + FIG03_MILESTONES.length) % FIG03_MILESTONES.length);
    }
  };

  // Coordonnées SVG pour la courbe (viewBox 520x200)
  const points = [
    { x: 64, y: 36, ...FIG03_ATTENTION_CURVE[0] },
    { x: 260, y: 108, ...FIG03_ATTENTION_CURVE[1] },
    { x: 456, y: 136, ...FIG03_ATTENTION_CURVE[2] },
  ];
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints = `${points[0].x},170 ${polylinePoints} ${points[2].x},170`;

  return (
    <section
      aria-labelledby="fig03-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Colonne éditoriale gauche + carte jalon actif */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
            <span className="font-bold text-[#0B192C]">FIG. 03</span>
            <span>ATTENTION &amp; REPÈRES SCIENTIFIQUES</span>
          </div>

          <h2
            id="fig03-title"
            className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
          >
            Vingt ans d&apos;érosion attentionnelle et repères neuroscientifiques.
          </h2>

          <p className="text-sm text-[#475569] leading-relaxed">
            La durée moyenne d&apos;attention continue sur un écran a été divisée par plus de trois en vingt ans. Sélectionnez un jalon sur la frise pour afficher son impact opérationnel.
          </p>

          {/* Carte jalon sélectionné */}
          <div className="p-5 bg-white border border-[#0B192C] space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="font-bold text-[#0F5C45] uppercase tracking-wider">
                {activeMilestone.year} · {activeMilestone.author}
              </span>
              <span className="text-[#64748B]">
                {selectedIdx + 1} / {FIG03_MILESTONES.length}
              </span>
            </div>
            <h3 className="font-heading font-bold text-base text-[#0B192C]">
              {activeMilestone.title}
            </h3>
            <p className="text-xs text-[#475569] leading-relaxed">
              {activeMilestone.summary}
            </p>
            <p className="text-xs font-medium text-[#0B192C] pt-2 border-t border-[#D8D6CE]">
              {activeMilestone.implication}
            </p>
          </div>

          {/* Note de rigueur scientifique */}
          <p className="text-[11px] text-[#64748B] leading-relaxed">
            <strong className="text-[#0B192C]">Note de rigueur scientifique :</strong> si l&apos;impact négatif des notifications et interruptions actives est solidement établi, les travaux sur la seule présence d&apos;un smartphone silencieux posé sur le bureau (Ward et al., 2017) présentent des résultats plus nuancés selon les réplications récentes.
          </p>
        </div>

        {/* Colonne graphique droite : Courbe SVG + Frise interactive 6 jalons */}
        <div className="lg:col-span-7 bg-white border border-[#D8D6CE] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] block">
                Durée moyenne d&apos;attention sur un même écran (Pr Gloria Mark, UC Irvine)
              </span>
            </div>
            <div className="px-3 py-1.5 bg-[#0B192C] text-white text-xs font-mono font-bold tabular-nums">
              23 min 15 s de reconcentration
            </div>
          </div>

          {/* Courbe SVG réactive */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 520 205"
              className="w-full min-w-[360px] h-auto block"
              role="img"
              aria-label="Courbe d'évolution de la durée moyenne d'attention sur un écran : 150 secondes en 2004, 75 secondes en 2012, 47 secondes en 2023-2026"
            >
              {/* Grille horizontale */}
              {[36, 80, 125, 170].map((y, i) => (
                <g key={y}>
                  <line
                    x1="40"
                    y1={y}
                    x2="495"
                    y2={y}
                    stroke={i === 3 ? "#0B192C" : "#E2E8F0"}
                    strokeWidth={i === 3 ? "1.2" : "1"}
                    strokeDasharray={i === 3 ? undefined : "3 3"}
                  />
                  <text
                    x="32"
                    y={y + 3}
                    textAnchor="end"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fill="#64748B"
                  >
                    {[150, 100, 50, 0][i]}s
                  </text>
                </g>
              ))}

              {/* Aire douce sous la courbe */}
              <polygon points={areaPoints} fill="#D94826" fillOpacity="0.08" />

              {/* Courbe */}
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="#D94826"
                strokeWidth="2.5"
              />

              {/* Points + libellés */}
              {points.map((pt) => (
                <g key={pt.period}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="5.5"
                    fill="#FFFFFF"
                    stroke="#D94826"
                    strokeWidth="2.5"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 12}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="800"
                    fontFamily="sans-serif"
                    fill="#0B192C"
                  >
                    {pt.seconds} s
                  </text>
                  <text
                    x={pt.x}
                    y={188}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="monospace"
                    fill="#0B192C"
                  >
                    {pt.period}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Frise horizontale cliquable (6 jalons, accessible clavier) */}
          <div className="space-y-2.5 pt-2 border-t border-[#D8D6CE]">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
              <span>FRISE INTERACTIVE (CLIQUEZ OU UTILISEZ ← / →)</span>
              <span>1927 → 2026</span>
            </div>
            <div
              role="tablist"
              aria-label="Jalons neuroscientifiques et réglementaires"
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {FIG03_MILESTONES.map((m, idx) => {
                const isActive = idx === selectedIdx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedIdx(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`p-2.5 text-left border text-xs transition-colors motion-reduce:transition-none cursor-pointer ${
                      isActive
                        ? "bg-[#0B192C] text-white border-[#0B192C]"
                        : "bg-[#F5F4F0] text-[#0B192C] border-[#D8D6CE] hover:border-[#0B192C]"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-bold uppercase opacity-80">
                      {m.year}
                    </div>
                    <div className="font-heading font-semibold truncate mt-0.5">
                      {m.author}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <DataTableToggle
            id="fig03-table"
            caption="Données FIG. 03 — Évolution de la durée moyenne d'attention et jalons scientifiques"
            headers={["Période / Jalon", "Mesure / Auteur", "Enseignement clé"]}
            rows={[
              ...FIG03_ATTENTION_CURVE.map((p) => [p.period, p.label, p.note]),
              ...FIG03_MILESTONES.map((m) => [m.year, m.author, m.summary]),
            ]}
          />
        </div>
      </div>
    </section>
  );
}
