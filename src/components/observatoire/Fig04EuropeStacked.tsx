"use client";

import { useState, useMemo } from "react";
import {
  FIG04_STACKED_ABSENCE,
  FIG04_EUROPE_DATA,
  FIG04_EUROPE_SOURCE,
} from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

type SortCol = "country" | "meansToWorkWell" | "disappointedByWork";

export default function Fig04EuropeStacked() {
  const [sortCol, setSortCol] = useState<SortCol>("meansToWorkWell");
  const [sortAsc, setSortAsc] = useState(false);

  const sortedCountries = useMemo(() => {
    const copy = [...FIG04_EUROPE_DATA];
    copy.sort((a, b) => {
      if (sortCol === "country") {
        return sortAsc
          ? a.country.localeCompare(b.country, "fr")
          : b.country.localeCompare(a.country, "fr");
      }
      return sortAsc ? a[sortCol] - b[sortCol] : b[sortCol] - a[sortCol];
    });
    return copy;
  }, [sortCol, sortAsc]);

  const toggleSort = (col: SortCol) => {
    if (sortCol === col) {
      setSortAsc((v) => !v);
    } else {
      setSortCol(col);
      setSortAsc(col === "country");
    }
  };

  const sortArrow = (col: SortCol) => {
    if (sortCol !== col) return "↕";
    return sortAsc ? "↑" : "↓";
  };

  const { longStaysShareCount, longStaysShareDays, psyShareOver30d, otherShareOver30d } =
    FIG04_STACKED_ABSENCE;

  return (
    <section
      aria-labelledby="fig04-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="space-y-10">
        {/* En-tête éditorial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
              <span className="font-bold text-[#0B192C]">FIG. 04</span>
              <span>CONCENTRATION DES ARRÊTS &amp; COMPARAISON EUROPÉENNE</span>
            </div>
            <h2
              id="fig04-title"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
            >
              La France face à ses voisins européens et poids des arrêts longs.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[#475569] leading-relaxed">
            Une minorité d&apos;arrêts longs concentre près des deux tiers des journées perdues, tandis que la France décroche sur le sentiment de disposer des moyens pour bien travailler.
          </p>
        </div>

        {/* Grille 2 colonnes : Partie A (Barres empilées 100 %) & Partie B (Tableau Europe triable) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* PARTIE A : Barres empilées 100 % */}
          <div className="lg:col-span-5 bg-white border border-[#D8D6CE] p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#0B192C] border-b border-[#D8D6CE] pb-2">
                Partie A · Poids des arrêts longs (France)
              </div>

              {/* Barre 1 : 9,4 % des arrêts > 60 j */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium text-[#0B192C]">
                  <span>Part des arrêts &gt; 60 jours (en nombre)</span>
                  <span className="font-mono font-bold text-[#B88A65] tabular-nums">
                    {longStaysShareCount.toFixed(1).replace(".", ",")} %
                  </span>
                </div>
                <svg viewBox="0 0 400 28" className="w-full h-7 block" role="img" aria-label="9,4 % des arrêts dépassent 60 jours contre 90,6 % d'arrêts plus courts">
                  <rect x="0" y="0" width={4 * longStaysShareCount} height="28" fill="#B88A65" />
                  <rect
                    x={4 * longStaysShareCount}
                    y="0"
                    width={4 * (100 - longStaysShareCount)}
                    height="28"
                    fill="#E2E8F0"
                  />
                  <text
                    x={4 * longStaysShareCount + 12}
                    y="18"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#475569"
                  >
                    90,6 % autres arrêts
                  </text>
                </svg>
              </div>

              {/* Barre 2 : 63,8 % des journées d'absence */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium text-[#0B192C]">
                  <span>Part des journées d&apos;absence générées (&gt; 60 j)</span>
                  <span className="font-mono font-bold text-[#0B192C] tabular-nums">
                    {longStaysShareDays.toFixed(1).replace(".", ",")} %
                  </span>
                </div>
                <svg viewBox="0 0 400 28" className="w-full h-7 block" role="img" aria-label="63,8 % des journées d'absence sont générées par les arrêts de plus de 60 jours">
                  <rect x="0" y="0" width={4 * longStaysShareDays} height="28" fill="#0B192C" />
                  <rect
                    x={4 * longStaysShareDays}
                    y="0"
                    width={4 * (100 - longStaysShareDays)}
                    height="28"
                    fill="#E2E8F0"
                  />
                  <text
                    x="12"
                    y="18"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#FFFFFF"
                  >
                    63,8 % des journées perdues
                  </text>
                </svg>
              </div>

              {/* Barre 3 : 37,8 % troubles psy dans arrêts > 30 j */}
              <div className="space-y-2 pt-2 border-t border-[#D8D6CE]">
                <div className="flex justify-between text-xs font-medium text-[#0B192C]">
                  <span>Part des troubles psy dans les arrêts &gt; 30 j</span>
                  <span className="font-mono font-bold text-[#D94826] tabular-nums">
                    {psyShareOver30d.toFixed(1).replace(".", ",")} %
                  </span>
                </div>
                <svg viewBox="0 0 400 28" className="w-full h-7 block" role="img" aria-label="37,8 % des arrêts de plus de 30 jours relèvent des troubles psychologiques contre 62,2 % autres causes">
                  <rect x="0" y="0" width={4 * psyShareOver30d} height="28" fill="#D94826" />
                  <rect
                    x={4 * psyShareOver30d}
                    y="0"
                    width={4 * otherShareOver30d}
                    height="28"
                    fill="#CBD5E1"
                  />
                  <text
                    x="10"
                    y="18"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#FFFFFF"
                  >
                    37,8 % psy
                  </text>
                  <text
                    x={4 * psyShareOver30d + 12}
                    y="18"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#0B192C"
                  >
                    62,2 % autres causes
                  </text>
                </svg>
              </div>
            </div>

            <p className="text-[11px] font-mono text-[#64748B] pt-3 border-t border-[#D8D6CE]">
              Source : {FIG04_STACKED_ABSENCE.source}.
            </p>
          </div>

          {/* PARTIE B : Tableau Europe triable avec mini-barres */}
          <div className="lg:col-span-7 bg-white border border-[#D8D6CE] p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D6CE] pb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#0B192C]">
                  Partie B · Comparaison 5 pays européens (triable)
                </span>
                <span className="text-[10.5px] font-mono text-[#64748B]">
                  Cliquez sur une colonne pour trier
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#0B192C] text-[#0B192C]">
                      <th scope="col" className="py-2.5 pr-3">
                        <button
                          type="button"
                          onClick={() => toggleSort("country")}
                          className="font-mono text-[11px] uppercase font-bold inline-flex items-center gap-1 cursor-pointer hover:text-[#0F5C45]"
                        >
                          <span>Pays</span>
                          <span>{sortArrow("country")}</span>
                        </button>
                      </th>
                      <th scope="col" className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() => toggleSort("meansToWorkWell")}
                          className="font-mono text-[11px] uppercase font-bold inline-flex items-center gap-1 cursor-pointer hover:text-[#0F5C45]"
                        >
                          <span>Moyens de bien travailler</span>
                          <span>{sortArrow("meansToWorkWell")}</span>
                        </button>
                      </th>
                      <th scope="col" className="py-2.5 pl-3">
                        <button
                          type="button"
                          onClick={() => toggleSort("disappointedByWork")}
                          className="font-mono text-[11px] uppercase font-bold inline-flex items-center gap-1 cursor-pointer hover:text-[#D94826]"
                        >
                          <span>Déçus par le travail</span>
                          <span>{sortArrow("disappointedByWork")}</span>
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D8D6CE]">
                    {sortedCountries.map((row) => (
                      <tr
                        key={row.country}
                        className={row.highlight ? "bg-[#F5F4F0]" : "bg-white"}
                      >
                        <td className="py-3.5 pr-3 font-heading font-bold text-[#0B192C] whitespace-nowrap">
                          {row.country}
                          {row.highlight && (
                            <span className="ml-2 text-[10px] font-mono uppercase px-1.5 py-0.5 bg-[#0B192C] text-white">
                              FR
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-3 bg-[#E8E6DF] overflow-hidden">
                              <div
                                className="h-full transition-all duration-300 motion-reduce:transition-none"
                                style={{
                                  width: `${row.meansToWorkWell}%`,
                                  backgroundColor: row.highlight ? "#0B192C" : "#0F5C45",
                                }}
                              />
                            </div>
                            <span className="font-mono font-bold text-[#0B192C] w-10 text-right tabular-nums">
                              {row.meansToWorkWell} %
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 pl-3">
                          <div className="flex items-center gap-2.5">
                            <div className="flex-1 h-3 bg-[#E8E6DF] overflow-hidden">
                              <div
                                className="h-full transition-all duration-300 motion-reduce:transition-none"
                                style={{
                                  width: `${row.disappointedByWork}%`,
                                  backgroundColor: row.disappointedByWork >= 40 ? "#D94826" : "#B88A65",
                                }}
                              />
                            </div>
                            <span className="font-mono font-bold text-[#0B192C] w-10 text-right tabular-nums">
                              {row.disappointedByWork} %
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-mono text-[#64748B]">
                Source : {FIG04_EUROPE_SOURCE}.
              </p>
              <DataTableToggle
                id="fig04-table"
                caption="Données FIG. 04 — Comparaison européenne et concentration des arrêts longs"
                headers={[
                  "Pays / Indicateur",
                  "Moyens de bien travailler",
                  "Déçus par le travail",
                  "Source",
                ]}
                rows={[
                  ...FIG04_EUROPE_DATA.map((r) => [
                    r.country,
                    `${r.meansToWorkWell} %`,
                    `${r.disappointedByWork} %`,
                    "Empreinte Humaine / Ipsos BVA T17 (déc. 2026)",
                  ]),
                  [
                    "Arrêts > 60 jours (France)",
                    "9,4 % des arrêts",
                    "63,8 % des journées perdues",
                    FIG04_STACKED_ABSENCE.source,
                  ],
                  [
                    "Troubles psychologiques (> 30 j)",
                    "37,8 % des arrêts > 30 j",
                    "62,2 % autres causes",
                    FIG04_STACKED_ABSENCE.source,
                  ],
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
