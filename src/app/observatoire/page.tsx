import type { Metadata } from "next";
import Link from "next/link";
import { OBSERVATOIRE_KPIS } from "@/data/observatoireData";
import Fig01Waffle from "@/components/observatoire/Fig01Waffle";
import Fig02MentalBars from "@/components/observatoire/Fig02MentalBars";
import Fig03AttentionTimeline from "@/components/observatoire/Fig03AttentionTimeline";
import Fig04EuropeStacked from "@/components/observatoire/Fig04EuropeStacked";
import Fig05ComesHeatmap from "@/components/observatoire/Fig05ComesHeatmap";
import Fig06Dumbbell from "@/components/observatoire/Fig06Dumbbell";

export const metadata: Metadata = {
  title: "Observatoire Cognitif & Santé au Travail — Données 2024–2026",
  description:
    "Données publiques sourcées sur la surcharge mentale, l'absentéisme, l'attention et la santé psychologique en PME/ETI (Malakoff Humanis, Empreinte Humaine, DARES, Pr Gloria Mark) et diagnostic structuré (Gollac, Karasek-Johnson, UWES & méthode C.O.M.E.S.).",
};

const KPI_TONE_COLORS = {
  navy: "#0B192C",
  brick: "#D94826",
  copper: "#B88A65",
  emerald: "#0F5C45",
} as const;

export default function ObservatoirePage() {
  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#0B192C]">
      {/* EN-TÊTE ÉDITORIAL SUISSE + 4 KPIs GÉANTS */}
      <header className="border-b border-[#D8D6CE] bg-[#F5F4F0]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-14 pb-12 sm:pt-20 sm:pb-16 space-y-10">
          <div className="space-y-5 max-w-4xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0B192C] pb-3 text-[11px] font-mono uppercase tracking-[0.16em] text-[#0B192C]">
              <span className="font-bold">
                OBSERVATOIRE COGNITIF &amp; SANTÉ AU TRAVAIL · DONNÉES CONFIRMÉES 2024–2026
              </span>
              <span className="text-[#64748B]">6 FIGURES INTERACTIVES</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] tracking-tight text-[#0B192C]">
              Ce que disent les données réelles sur la surcharge mentale en entreprise.
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-[66ch]">
              Briser les Frontières s&apos;appuie exclusivement sur des données de santé publique, d&apos;absentéisme et de neurosciences cognitives vérifiées pour fonder un <strong>diagnostic structuré (référentiels Gollac, Karasek-Johnson &amp; UWES) et la méthode opérationnelle C.O.M.E.S.</strong> (complétés par notre outil interne Grille Score 24), dans une démarche 100 % organisationnelle et non clinique.
            </p>
          </div>

          {/* 4 KPIs géants séparés par des filets fins */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#D8D6CE] bg-white">
            {OBSERVATOIRE_KPIS.map((kpi) => (
              <div
                key={kpi.id}
                className="p-6 border-r border-b border-[#D8D6CE] flex flex-col justify-between space-y-3"
              >
                <div
                  className="font-heading font-black text-4xl sm:text-5xl tracking-tighter tabular-nums leading-none"
                  style={{ color: KPI_TONE_COLORS[kpi.tone] }}
                >
                  {kpi.value}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-heading font-bold text-[#0B192C] leading-snug">
                    {kpi.label}
                  </p>
                  <p className="text-[11px] text-[#475569] leading-snug">
                    {kpi.sublabel}
                  </p>
                </div>
                <p className="text-[10.5px] font-mono text-[#64748B] pt-2 border-t border-[#D8D6CE]/70">
                  {kpi.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 6 MODULES INTERACTIFS */}
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <Fig01Waffle />
        <Fig02MentalBars />
        <Fig03AttentionTimeline />
        <Fig04EuropeStacked />
        <Fig05ComesHeatmap />
        <Fig06Dumbbell />
      </div>

      {/* BLOC FINAL SOBRE — CONVERSION VERS L'INTERVENTION PILOTE */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-28">
        <div className="bg-[#0B192C] text-white p-8 sm:p-12 border border-[#0B192C] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[60ch]">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B88A65] font-bold">
              DIAGNOSTIC STRUCTURÉ · GOLLAC, KARASEK-JOHNSON &amp; UWES
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl tracking-tight leading-tight text-white">
              Mesurez objectivement la réalité de votre propre équipe sous 48 h.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Les moyennes nationales donnent le contexte ; seul un diagnostic structuré (référentiels Gollac, Karasek-Johnson &amp; UWES, méthode opérationnelle C.O.M.E.S.) révèle vos frictions exactes. Démarrez par un échange de cadrage gratuit de 15 minutes (éligibilité OETH 30 % HT au titre de l&apos;art. D5212-22).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-[#0F5C45] hover:bg-[#0B4937] text-white text-xs sm:text-sm font-heading font-bold tracking-wide transition-colors whitespace-nowrap"
            >
              Échange de cadrage gratuit (15 min)
            </Link>
            <Link
              href="/oeth#simulateur"
              className="inline-flex items-center justify-center px-6 py-3.5 border border-white/30 hover:bg-white/10 text-white text-xs sm:text-sm font-heading font-semibold tracking-wide transition-colors whitespace-nowrap"
            >
              Simuler ma déduction OETH
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
