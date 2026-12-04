"use client";

import { useState } from "react";
import Link from "next/link";
import { testimonials } from "@/lib/testimonials";
import ArrowIcon from "@/components/ui/ArrowIcon";

export default function TemoignagesPage() {
  const [filter, setFilter] = useState<"tous" | "b2b" | "b2g" | "individuel">("tous");

  const filtered =
    filter === "tous" ? testimonials : testimonials.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            IMPACT MESURABLE · RETOURS TERRAIN
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Retours d&apos;Expérience &amp; Résultats Constatés
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            DRH, DAF, Managers, opérateurs publics d&apos;insertion et particuliers accompagnés en Protocole Life-Reset.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-3">
            {[
              { id: "tous", label: "Tous les retours" },
              { id: "b2b", label: "Entreprises (B2B)" },
              { id: "b2g", label: "Institutions (B2G)" },
              { id: "individuel", label: "Particuliers (Life-Reset)" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "tous" | "b2b" | "b2g" | "individuel")}
                className={`px-4 py-2 rounded-full text-xs font-heading font-bold uppercase tracking-wider border-2 transition-all cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#087B53] text-white border-[#087B53]"
                    : "bg-white dark:bg-[#0D1B2A] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:border-[#087B53]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 shadow-xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399]">
                    {item.period}
                  </span>
                  {item.score && (
                    <span className="text-[11px] font-mono font-bold text-slate-500">
                      Indice : {item.score}/100
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  « {item.text} »
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                  {item.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {item.role} {item.location ? `· ${item.location}` : ""}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md"
          >
            <span>Réserver mon audit (100 % déductible)</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
