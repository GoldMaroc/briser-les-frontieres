"use client";

import { useState } from "react";
import { FIG01_WAFFLE_DATA } from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

export default function Fig01Waffle() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = FIG01_WAFFLE_DATA[activeIdx];

  return (
    <section
      aria-labelledby="fig01-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Colonne éditoriale gauche */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
            <span className="font-bold text-[#0B192C]">FIG. 01</span>
            <span>MATRICE 10×10 · POPULATION</span>
          </div>

          <h2
            id="fig01-title"
            className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
          >
            Visualiser l&apos;ampleur réelle de l&apos;usure par population.
          </h2>

          <p className="text-sm text-[#475569] leading-relaxed">
            Chaque carré représente <strong>1 %</strong> de la population observée. Sélectionnez un indicateur pour comparer l&apos;exposition des salariés, des managers et des cadres.
          </p>

          {/* Contrôle segmenté rectangulaire (4 boutons) */}
          <div
            role="group"
            aria-label="Choisir une population"
            className="grid grid-cols-1 sm:grid-cols-2 border border-[#0B192C] divide-y sm:divide-y-0 bg-white"
          >
            {FIG01_WAFFLE_DATA.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3.5 py-2.5 text-left text-xs font-mono font-semibold transition-colors motion-reduce:transition-none cursor-pointer border-[#0B192C] ${
                    idx % 2 === 1 ? "sm:border-l" : ""
                  } ${idx >= 2 ? "sm:border-t" : ""} ${
                    isActive
                      ? "bg-[#0B192C] text-white"
                      : "bg-white text-[#0B192C] hover:bg-[#F5F4F0]"
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Note dynamique */}
          <div className="p-4 bg-white border border-[#D8D6CE] space-y-1.5">
            <div className="text-xs font-heading font-bold text-[#0B192C]">
              {current.title}
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              {current.description}
            </p>
            <p className="text-[11px] font-mono text-[#64748B] pt-1">
              Source : {current.source}
            </p>
          </div>
        </div>

        {/* Colonne graphique droite : Grille SVG 10×10 + chiffre géant */}
        <div className="lg:col-span-7 bg-white border border-[#D8D6CE] p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7">
              <svg
                viewBox="0 0 220 220"
                className="w-full max-w-[300px] mx-auto block"
                role="img"
                aria-label={`${current.percent} carrés pleins sur 100 : ${current.title}`}
              >
                {Array.from({ length: 100 }).map((_, index) => {
                  const row = Math.floor(index / 10);
                  const col = index % 10;
                  // Remplissage du bas vers le haut pour lecture naturelle de proportion
                  const orderFromBottom = (9 - row) * 10 + col;
                  const filled = orderFromBottom < current.percent;
                  return (
                    <rect
                      key={index}
                      x={col * 22 + 1}
                      y={row * 22 + 1}
                      width={18}
                      height={18}
                      rx={1.5}
                      fill={filled ? current.color : "#E8E6DF"}
                      className="transition-colors duration-300 motion-reduce:transition-none"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Chiffre géant style Folio 08A */}
            <div className="sm:col-span-5 flex flex-col justify-center sm:border-l border-[#D8D6CE] sm:pl-6 space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
                Proportion mesurée
              </span>
              <div
                className="font-heading font-black text-6xl sm:text-7xl tracking-tighter tabular-nums leading-none"
                style={{ color: current.color }}
              >
                {current.percent}
                <span className="text-3xl font-bold ml-1">%</span>
              </div>
              <div className="pt-2 space-y-1 text-xs font-mono text-[#475569]">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 inline-block shrink-0"
                    style={{ backgroundColor: current.color }}
                  />
                  <span>{current.percent} / 100 concernés</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 inline-block shrink-0 bg-[#E8E6DF]" />
                  <span>{100 - current.percent} / 100 non concernés</span>
                </div>
              </div>
            </div>
          </div>

          <DataTableToggle
            id="fig01-table"
            caption="Données FIG. 01 — Ampleur de l'usure par population"
            headers={["Indicateur", "Part concernée", "Part non concernée", "Source"]}
            rows={FIG01_WAFFLE_DATA.map((d) => [
              d.title,
              `${d.percent} %`,
              `${100 - d.percent} %`,
              d.source,
            ])}
          />
        </div>
      </div>
    </section>
  );
}
