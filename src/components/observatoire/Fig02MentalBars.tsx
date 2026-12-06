"use client";

import { FIG02_MENTAL_BARS, FIG02_META } from "@/data/observatoireData";
import DataTableToggle from "./DataTableToggle";

export default function Fig02MentalBars() {
  return (
    <section
      aria-labelledby="fig02-title"
      className="border-t border-[#D8D6CE] py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Colonne graphique gauche (alternance grille suisse) */}
        <div className="lg:col-span-7 order-2 lg:order-1 bg-white border border-[#D8D6CE] p-6 sm:p-8 space-y-6">
          <div className="flex items-end gap-2 sm:gap-3 h-[300px] sm:h-[340px] pt-4 border-b border-[#0B192C]">
            {FIG02_MENTAL_BARS.map((bar) => {
              // Hauteur proportionnelle sur base 50 % = 100 % du conteneur pour impact visuel Folio 10A
              const heightPct = Math.round((bar.percent / 50) * 100);
              return (
                <div
                  key={bar.id}
                  className="flex-1 h-full flex flex-col justify-end"
                >
                  <div
                    className="w-full relative flex flex-col justify-between p-3 sm:p-5 transition-all duration-500 motion-reduce:transition-none"
                    style={{
                      height: `${heightPct}%`,
                      backgroundColor: bar.color,
                      color: bar.textColor,
                    }}
                    role="img"
                    aria-label={`${bar.label} : ${bar.percent} %`}
                  >
                    <div className="font-heading font-black text-4xl sm:text-6xl tracking-tighter tabular-nums leading-none">
                      {bar.percent}
                      <span className="text-xl sm:text-2xl font-bold ml-0.5">%</span>
                    </div>
                    <div className="text-[11px] sm:text-xs font-medium leading-snug opacity-95">
                      {bar.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#475569]">
            {FIG02_MENTAL_BARS.map((bar) => (
              <div key={bar.id} className="space-y-1">
                <div className="flex items-center gap-2 font-mono font-bold text-[#0B192C]">
                  <span
                    className="w-2.5 h-2.5 inline-block shrink-0"
                    style={{ backgroundColor: bar.color }}
                  />
                  <span>{bar.percent} %</span>
                </div>
                <p className="leading-snug">{bar.detail}</p>
              </div>
            ))}
          </div>

          <DataTableToggle
            id="fig02-table"
            caption="Données FIG. 02 — Répartition de l'état psychologique des salariés en France (mai 2026)"
            headers={["Catégorie", "Part des salariés", "Interprétation", "Source"]}
            rows={FIG02_MENTAL_BARS.map((b) => [
              b.label,
              `${b.percent} %`,
              b.detail,
              FIG02_META.source,
            ])}
          />
        </div>

        {/* Colonne éditoriale droite */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
          <div className="flex items-center justify-between border-b border-[#D8D6CE] pb-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#64748B]">
            <span className="font-bold text-[#0B192C]">FIG. 02</span>
            <span>ÉTAT PSYCHOLOGIQUE · FRANCE</span>
          </div>

          <h2
            id="fig02-title"
            className="font-heading font-extrabold text-2xl sm:text-3xl text-[#0B192C] tracking-tight leading-tight"
          >
            Répartition de l&apos;état psychologique des salariés en France (mai 2026).
          </h2>

          <p className="text-sm text-[#475569] leading-relaxed">
            La moitié des salariés français déclare une détresse psychologique (<strong>34 %</strong> modérée et <strong>16 %</strong> élevée), soit un salarié sur deux exposé à une usure mentale mesurable dans l&apos;exercice de son travail.
          </p>

          <div className="p-4 bg-white border-l-2 border-[#D94826] border-y border-r border-y-[#D8D6CE] border-r-[#D8D6CE] space-y-1.5">
            <span className="text-[10.5px] font-mono uppercase tracking-wider font-bold text-[#D94826]">
              Repère complémentaire · Risque burn-out
            </span>
            <p className="text-xs text-[#0B192C] leading-relaxed">
              {FIG02_META.complement}
            </p>
          </div>

          <p className="text-[11px] font-mono text-[#64748B]">
            Source : {FIG02_META.source}. Total = 100 %.
          </p>
        </div>
      </div>
    </section>
  );
}
