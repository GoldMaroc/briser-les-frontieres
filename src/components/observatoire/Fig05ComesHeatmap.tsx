"use client";

import { useState, useMemo } from "react";
import {
  FIG05_COLUMNS,
  FIG05_HEATMAP_ROWS,
  type ComesColKey,
} from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

function cellColors(val: number, dimmed: boolean) {
  if (dimmed) {
    return { bg: "#F5F4F0", fg: "#94A3B8" };
  }
  if (val >= 90) return { bg: "#0B192C", fg: "#FFFFFF" };
  if (val >= 80) return { bg: "#0F5C45", fg: "#FFFFFF" };
  if (val >= 70) return { bg: "#2B7A63", fg: "#FFFFFF" };
  if (val >= 55) return { bg: "#B88A65", fg: "#FFFFFF" };
  return { bg: "#E8E6DF", fg: "#0B192C" };
}

export default function Fig05ComesHeatmap() {
  const [threshold, setThreshold] = useState(75);
  const [sortCol, setSortCol] = useState<ComesColKey | null>(null);
  const [sortAsc, setSortAsc] = useState(false);
  const [hovered, setHovered] = useState<{
    friction: string;
    pillar: string;
    score: number;
  } | null>(null);

  const globalMean = useMemo(() => {
    const all = FIG05_HEATMAP_ROWS.flatMap((r) => Object.values(r.scores));
    return all.reduce((a, b) => a + b, 0) / all.length;
  }, []);

  const highlightedCount = useMemo(() => {
    return FIG05_HEATMAP_ROWS.flatMap((r) => Object.values(r.scores)).filter(
      (v) => v >= threshold
    ).length;
  }, [threshold]);

  const sortedRows = useMemo(() => {
    if (!sortCol) return FIG05_HEATMAP_ROWS;
    const copy = [...FIG05_HEATMAP_ROWS];
    copy.sort((a, b) =>
      sortAsc
        ? a.scores[sortCol] - b.scores[sortCol]
        : b.scores[sortCol] - a.scores[sortCol]
    );
    return copy;
  }, [sortCol, sortAsc]);

  const handleSort = (col: ComesColKey) => {
    if (sortCol === col) {
      setSortAsc((v) => !v);
    } else {
      setSortCol(col);
      setSortAsc(false);
    }
  };

  return (
    <section
      aria-labelledby="fig05-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="space-y-8">
        {/* En-tête éditorial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
              <span className="font-bold text-[#0B192C]">FIG. 05</span>
              <span>MATRICE MÉTHODOLOGIQUE · GRILLE SCORE 24</span>
            </div>
            <h2
              id="fig05-title"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
            >
              Cartographie des frictions traitées par la Méthode C.O.M.E.S. (Grille Score 24).
            </h2>
          </div>
          <div className="lg:col-span-5 p-4 bg-white border-l-2 border-[#B88A65] border-y border-r border-y-[#D8D6CE] border-r-[#D8D6CE] text-xs text-[#475569] leading-relaxed">
            <strong className="text-[#0B192C] block mb-0.5">Transparence méthodologique</strong>
            Matrice méthodologique d&apos;intensité d&apos;action par pilier (indice de pondération Grille Score 24 sur 100 — outil de diagnostic terrain, non issu d&apos;un sondage).
          </div>
        </div>

        {/* Carte Heatmap interactive */}
        <div className="bg-white border border-[#D8D6CE] p-6 sm:p-8 space-y-6">
          {/* Barre de contrôle : curseur de seuil + compteur + tooltip en direct */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pb-5 border-b border-[#D8D6CE]">
            <div className="lg:col-span-6 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <label htmlFor="heatmap-threshold" className="font-bold text-[#0B192C]">
                  Mettre en évidence les indices ≥ {threshold} %
                </label>
                <span className="px-2 py-0.5 bg-[#0B192C] text-white font-bold tabular-nums">
                  {highlightedCount} sur 30 cellules
                </span>
              </div>
              <input
                id="heatmap-threshold"
                type="range"
                min={0}
                max={90}
                step={5}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-[#0B192C] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
                <span>0 %</span>
                <span>45 %</span>
                <span>90 %</span>
              </div>
            </div>

            {/* Panneau Tooltip fixe (zéro saut de mise en page, accessible clavier & tactile) */}
            <div
              aria-live="polite"
              className="lg:col-span-6 p-3.5 bg-[#F5F4F0] border border-[#D8D6CE] min-h-[72px] flex flex-col justify-center"
            >
              {hovered ? (
                <div className="space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading font-bold text-[#0B192C]">
                      {hovered.pillar} — {hovered.friction}
                    </span>
                    <span className="font-mono font-extrabold text-[#0F5C45] tabular-nums shrink-0">
                      {hovered.score} / 100
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-[#475569] tabular-nums">
                    Moyenne matrice : {globalMean.toFixed(1).replace(".", ",")} · Écart à la moyenne :{" "}
                    <strong className="text-[#0B192C]">
                      {hovered.score - globalMean >= 0 ? "+" : ""}
                      {(hovered.score - globalMean).toFixed(1).replace(".", ",")} pts
                    </strong>
                  </div>
                </div>
              ) : (
                <p className="text-xs font-mono text-[#64748B]">
                  Survolez ou sélectionnez une cellule pour afficher le pilier, la friction, l&apos;indice et l&apos;écart à la moyenne ({globalMean.toFixed(1).replace(".", ",")} / 100).
                </p>
              )}
            </div>
          </div>

          {/* Tableau Heatmap scrollable horizontalement sur mobile */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#0B192C]">
                  <th
                    scope="col"
                    className="py-3 pr-4 text-left font-mono text-[11px] uppercase tracking-wider text-[#64748B] w-[36%]"
                  >
                    Friction mesurée en PME
                  </th>
                  {FIG05_COLUMNS.map((col) => {
                    const active = sortCol === col.key;
                    return (
                      <th key={col.key} scope="col" className="py-3 px-1.5 text-center">
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className={`w-full px-2 py-1.5 font-mono text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-[#0B192C] text-white border-[#0B192C]"
                              : "bg-white text-[#0B192C] border-[#D8D6CE] hover:border-[#0B192C]"
                          }`}
                        >
                          {col.label} {active ? (sortAsc ? "↑" : "↓") : "↕"}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D8D6CE]">
                {sortedRows.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="py-3 pr-4 text-left font-heading font-semibold text-[#0B192C]"
                    >
                      {row.friction}
                    </th>
                    {FIG05_COLUMNS.map((col) => {
                      const val = row.scores[col.key];
                      const dimmed = val < threshold;
                      const colors = cellColors(val, dimmed);
                      return (
                        <td key={col.key} className="p-1.5 text-center">
                          <button
                            type="button"
                            onMouseEnter={() =>
                              setHovered({
                                friction: row.friction,
                                pillar: col.label,
                                score: val,
                              })
                            }
                            onFocus={() =>
                              setHovered({
                                friction: row.friction,
                                pillar: col.label,
                                score: val,
                              })
                            }
                            onClick={() =>
                              setHovered({
                                friction: row.friction,
                                pillar: col.label,
                                score: val,
                              })
                            }
                            style={{
                              backgroundColor: colors.bg,
                              color: colors.fg,
                            }}
                            className="w-full py-3 font-mono font-bold text-xs tabular-nums transition-all duration-200 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B192C]"
                            aria-label={`${row.friction}, ${col.label} : indice ${val} sur 100`}
                          >
                            {val}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Légende échelle */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#64748B]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#E8E6DF] inline-block" /> &lt; 55
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#B88A65] inline-block" /> 55–69
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#2B7A63] inline-block" /> 70–79
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#0F5C45] inline-block" /> 80–89
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 bg-[#0B192C] inline-block" /> 90–100
              </span>
            </div>
            <span>Source : Méthode propriétaire C.O.M.E.S. · Grille Score 24</span>
          </div>

          <DataTableToggle
            id="fig05-table"
            caption="Données FIG. 05 — Matrice méthodologique de pondération C.O.M.E.S. / Grille Score 24"
            headers={[
              "Friction mesurée",
              "C · Clarifier",
              "O · Organiser",
              "M · Maîtriser",
              "É · Énergiser",
              "S · Stabiliser",
            ]}
            rows={FIG05_HEATMAP_ROWS.map((r) => [
              r.friction,
              r.scores.C,
              r.scores.O,
              r.scores.M,
              r.scores.E,
              r.scores.S,
            ])}
          />
        </div>
      </div>
    </section>
  );
}
