"use client";

import { useState, useMemo } from "react";
import {
  FIG06_PUBLIC_TRENDS,
  FIG06_COMES_TARGETS,
} from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

type TabMode = "public" | "comes";
type SortMode = "end" | "delta" | "start";

export default function Fig06Dumbbell() {
  const [tab, setTab] = useState<TabMode>("public");
  const [sortBy, setSortBy] = useState<SortMode>("end");

  const dataset = tab === "public" ? FIG06_PUBLIC_TRENDS : FIG06_COMES_TARGETS;

  const sortedItems = useMemo(() => {
    const copy = [...dataset];
    copy.sort((a, b) => {
      if (sortBy === "end") return b.end - a.end;
      if (sortBy === "start") return b.start - a.start;
      return Math.abs(b.end - b.start) - Math.abs(a.end - a.start);
    });
    return copy;
  }, [dataset, sortBy]);

  const maxScale = tab === "public" ? 60 : 100;
  const ticks = tab === "public" ? [0, 15, 30, 45, 60] : [0, 25, 50, 75, 100];

  const getColor = (direction: "worse" | "better" | "target") => {
    if (direction === "worse") return "#D94826";
    return "#0F5C45";
  };

  return (
    <section
      aria-labelledby="fig06-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="space-y-8">
        {/* En-tête + contrôles segmentés */}
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
            <span className="font-bold text-[#0B192C]">FIG. 06</span>
            <span>DUMBBELL AVANT / APRÈS · ÉVOLUTIONS &amp; OBJECTIFS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2
                id="fig06-title"
                className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
              >
                Comparer les évolutions réelles et les objectifs de pilotage C.O.M.E.S.
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                Point creux = repère de départ · Point plein = mesure finale ou cible. Basculez entre les données publiques françaises et le modèle de pilotage Grille Score 24.
              </p>
            </div>

            {/* Contrôle segmenté principal à 2 onglets */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <div
                role="tablist"
                aria-label="Jeu de données Dumbbell"
                className="inline-grid grid-cols-1 sm:grid-cols-2 border border-[#0B192C] bg-white w-full sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "public"}
                  onClick={() => setTab("public")}
                  className={`px-4 py-2.5 text-xs font-mono font-bold transition-colors cursor-pointer ${
                    tab === "public"
                      ? "bg-[#0B192C] text-white"
                      : "bg-white text-[#0B192C] hover:bg-[#F5F4F0]"
                  }`}
                >
                  Évolutions réelles (Sources publiques)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "comes"}
                  onClick={() => setTab("comes")}
                  className={`px-4 py-2.5 text-xs font-mono font-bold border-t sm:border-t-0 sm:border-l border-[#0B192C] transition-colors cursor-pointer ${
                    tab === "comes"
                      ? "bg-[#0B192C] text-white"
                      : "bg-white text-[#0B192C] hover:bg-[#F5F4F0]"
                  }`}
                >
                  Objectifs cibles C.O.M.E.S. (Grille Score 24)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Conteneur graphique */}
        <div className="bg-white border border-[#D8D6CE] p-6 sm:p-8 space-y-6">
          {/* Bandeau de transparence OBLIGATOIRE sur l'onglet 2 */}
          {tab === "comes" && (
            <div className="p-4 bg-[#F5F4F0] border-l-4 border-[#B88A65] border-y border-r border-y-[#D8D6CE] border-r-[#D8D6CE] space-y-1">
              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B88A65]">
                SIMULATION DE PILOTAGE · EXEMPLE D&apos;OBJECTIFS CIBLES J0 → J+90 (HORS STATISTIQUES CLIENTS)
              </div>
              <p className="text-xs text-[#0B192C] leading-relaxed">
                <strong>Modèle de pilotage &amp; objectifs cibles</strong> — Exemple de restitution remise lors d&apos;une Intervention Pilote (hors statistiques clients). Ces cibles servent de cadre de suivi avant/après et ne constituent pas un résultat garanti ni une statistique client déjà constatée.
              </p>
            </div>
          )}

          {/* Contrôles de tri + légende */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D8D6CE]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="text-[#64748B] mr-1">Trier :</span>
              {(
                [
                  { id: "end", label: "Par valeur finale" },
                  { id: "delta", label: "Par écart" },
                  { id: "start", label: "Par point de départ" },
                ] as { id: SortMode; label: string }[]
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={sortBy === s.id}
                  onClick={() => setSortBy(s.id)}
                  className={`px-3 py-1.5 border text-[11px] font-bold transition-colors cursor-pointer ${
                    sortBy === s.id
                      ? "bg-[#0B192C] text-white border-[#0B192C]"
                      : "bg-white text-[#0B192C] border-[#D8D6CE] hover:border-[#0B192C]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full border-2 border-[#0B192C] bg-white inline-block" />
                {tab === "public" ? "Période initiale" : "Repère J0 (/100)"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#0F5C45] inline-block" />
                {tab === "public" ? "Amélioration" : "Cible J+90 (/100)"}
              </span>
              {tab === "public" && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#D94826] inline-block" />
                  Dégradation
                </span>
              )}
            </div>
          </div>

          {/* Graphique Dumbbell SVG par ligne */}
          <div className="space-y-4">
            {/* Repères axe X desktop */}
            <div className="hidden md:grid md:grid-cols-12 gap-4 items-center text-[10px] font-mono text-[#64748B]">
              <div className="md:col-span-5" />
              <div className="md:col-span-5 flex justify-between px-1">
                {ticks.map((t) => (
                  <span key={t} className="tabular-nums">
                    {t}
                    {tab === "public" ? " %" : ""}
                  </span>
                ))}
              </div>
              <div className="md:col-span-2 text-right">Écart</div>
            </div>

            <div className="divide-y divide-[#D8D6CE]">
              {sortedItems.map((item) => {
                const color = getColor(item.direction);
                const x1 = (item.start / maxScale) * 100;
                const x2 = (item.end / maxScale) * 100;
                const minX = Math.min(x1, x2);
                const widthX = Math.abs(x2 - x1);

                return (
                  <div
                    key={item.id}
                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center"
                  >
                    <div className="md:col-span-5 space-y-0.5">
                      <div className="font-heading font-bold text-sm text-[#0B192C]">
                        {item.label}
                      </div>
                      <div className="text-[11px] font-mono text-[#64748B]">
                        {item.source} · {String(item.start).replace(".", ",")} →{" "}
                        {String(item.end).replace(".", ",")} {item.unit}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <svg
                        viewBox="0 0 300 32"
                        className="w-full h-8 block"
                        role="img"
                        aria-label={`${item.label} : de ${item.start} à ${item.end} ${item.unit} (${item.deltaLabel})`}
                      >
                        {/* Ligne de fond */}
                        <line x1="8" y1="16" x2="292" y2="16" stroke="#E2E8F0" strokeWidth="2" />
                        {/* Segment entre départ et arrivée */}
                        <line
                          x1={8 + (minX / 100) * 284}
                          y1="16"
                          x2={8 + ((minX + widthX) / 100) * 284}
                          y2="16"
                          stroke={color}
                          strokeWidth="4"
                          className="transition-all duration-500 motion-reduce:transition-none"
                        />
                        {/* Point creux (départ) */}
                        <circle
                          cx={8 + (x1 / 100) * 284}
                          cy="16"
                          r="6"
                          fill="#FFFFFF"
                          stroke={color}
                          strokeWidth="2.5"
                          className="transition-all duration-500 motion-reduce:transition-none"
                        />
                        {/* Point plein (arrivée) */}
                        <circle
                          cx={8 + (x2 / 100) * 284}
                          cy="16"
                          r="6.5"
                          fill={color}
                          className="transition-all duration-500 motion-reduce:transition-none"
                        />
                      </svg>
                    </div>

                    <div className="md:col-span-2 flex md:justify-end">
                      <span
                        className="px-2.5 py-1 text-xs font-mono font-bold tabular-nums text-white"
                        style={{ backgroundColor: color }}
                      >
                        {item.deltaLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Note d'impact économique macro sur onglet 1 */}
          {tab === "public" && (
            <div className="p-4 bg-[#F5F4F0] border border-[#D8D6CE] text-xs text-[#0B192C] leading-relaxed">
              <strong>Repères macro-économiques :</strong> −73 jours de durée moyenne d&apos;absence grâce à un accompagnement structuré du retour (<em>Malakoff Humanis 2026</em>) · 4 $ de retour pour 1 $ investi en santé mentale (<em>OMS</em>) · Coût social du stress au travail en France estimé a minima à 2–3 Mds €/an (<em>INRS</em>).
            </div>
          )}

          <DataTableToggle
            id="fig06-table"
            caption={`Données FIG. 06 — ${
              tab === "public"
                ? "Évolutions réelles (sources publiques)"
                : "Modèle de pilotage & objectifs cibles C.O.M.E.S. (hors statistiques clients)"
            }`}
            headers={[
              "Indicateur",
              tab === "public" ? "Valeur initiale" : "Repère J0 (/100)",
              tab === "public" ? "Valeur récente" : "Cible J+90 (/100)",
              "Écart",
              "Source / Cadre",
            ]}
            rows={sortedItems.map((i) => [
              i.label,
              `${String(i.start).replace(".", ",")} ${i.unit}`,
              `${String(i.end).replace(".", ",")} ${i.unit}`,
              i.deltaLabel,
              i.source,
            ])}
          />
        </div>
      </div>
    </section>
  );
}
