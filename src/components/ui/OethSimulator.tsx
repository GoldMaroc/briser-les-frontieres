"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

const SMIC_HORAIRE = 12.51; // SMIC horaire brut officiel en vigueur au 1er décembre 2026 (URSSAF / BOSS)

function formatEuros(val: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(val);
}

const PRESETS = [
  { label: "Niveau 1 — Audit (2 500 €)", amount: 2500 },
  { label: "Niveau 2 — Exosquelette (7 000 €)", amount: 7000 },
  { label: "Mission Équipe (15 000 €)", amount: 15000 },
  { label: "Niveau 3 — Premium 9M (28 000 €)", amount: 28000 },
];

export default function OethSimulator({ compact = false }: { compact?: boolean }) {
  const [etp, setEtp] = useState<number>(250);
  const [thDeclares, setThDeclares] = useState<number>(6);
  const [montantHT, setMontantHT] = useState<number>(15000);

  const result = useMemo(() => {
    const safeEtp = Math.max(0, Number.isFinite(etp) ? etp : 0);
    const safeTh = Math.max(0, Number.isFinite(thDeclares) ? thDeclares : 0);
    const safeMontant = Math.max(0, Number.isFinite(montantHT) ? montantHT : 0);

    const assujetti = safeEtp >= 20;
    const obligation = assujetti ? Math.floor(safeEtp * 0.06) : 0;
    const tauxDirect = safeEtp > 0 ? (safeTh / safeEtp) * 100 : 0;
    const manquants = Math.max(0, obligation - safeTh);

    // Barème légal (Art. D5212-20) : 20-249 = 400x, 250-749 = 500x, 750+ = 600x SMIC horaire brut
    let coeff = 400;
    if (safeEtp >= 750) coeff = 600;
    else if (safeEtp >= 250) coeff = 500;

    const coutUnitaireManquant = coeff * SMIC_HORAIRE;
    const contributionBrute = manquants * coutUnitaireManquant;

    // Art. D5212-22 : plafond 50% si taux direct < 3%, 75% si taux direct >= 3%
    const plafondTaux = tauxDirect >= 3 ? 0.75 : 0.5;
    const plafondDeduction = contributionBrute * plafondTaux;

    // Déduction = 30% du coût de main-d'œuvre HT éligible (sous-traitance inclusive / dispositifs OETH)
    const deductionTheorique = safeMontant * 0.3;
    const deductionEffective = assujetti ? Math.min(deductionTheorique, plafondDeduction) : 0;

    const coutNetMission = Math.max(0, safeMontant - deductionEffective);
    const contributionApres = Math.max(0, contributionBrute - deductionEffective);

    return {
      assujetti,
      obligation,
      tauxDirect,
      manquants,
      coeff,
      coutUnitaireManquant,
      contributionBrute,
      plafondTaux,
      plafondDeduction,
      deductionTheorique,
      deductionEffective,
      coutNetMission,
      contributionApres,
    };
  }, [etp, thDeclares, montantHT]);

  return (
    <div className="bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 rounded-2xl sm:rounded-3xl shadow-lg overflow-hidden">
      <div className={`grid grid-cols-1 ${compact ? "lg:grid-cols-12" : "lg:grid-cols-12"} divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10`}>
        
        {/* COLONNE SAISIE */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#087B53] dark:text-[#34D399] font-bold">
              SIMULATEUR OFFICIEL · ART. D5212-22
            </span>
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mt-1">
              Calculez votre déduction OETH
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-sans">
              Estimez jusqu&apos;à <strong>30 % de déduction HT</strong> mobilisable pour les entreprises éligibles sur leur contribution URSSAF / AGEFIPH.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="oeth-etp" className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                Effectif total (ETP)
              </label>
              <input
                id="oeth-etp"
                type="number"
                min={1}
                max={100000}
                value={etp}
                onChange={(e) => setEtp(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                Obligation dès 20 salariés (6 %)
              </span>
            </div>

            <div>
              <label htmlFor="oeth-th" className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                TH déjà employés (BOETH)
              </label>
              <input
                id="oeth-th"
                type="number"
                min={0}
                max={10000}
                value={thDeclares}
                onChange={(e) => setThDeclares(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
              />
              <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
                Taux d&apos;emploi direct : <strong>{result.tauxDirect.toFixed(1)} %</strong>
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="oeth-montant" className="block text-xs font-heading font-bold text-slate-900 dark:text-slate-100 mb-1.5">
              Budget estimé de la mission C.O.M.E.S. (€ HT)
            </label>
            <div className="relative">
              <input
                id="oeth-montant"
                type="number"
                min={0}
                step={500}
                value={montantHT}
                onChange={(e) => setMontantHT(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-[#0A1128] text-sm font-mono font-bold text-slate-900 dark:text-white focus:outline-none focus:border-[#087B53]"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500">
                € HT
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-3">
              {PRESETS.map((preset) => (
                <button
                  key={preset.amount}
                  type="button"
                  onClick={() => setMontantHT(preset.amount)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border transition-colors cursor-pointer ${
                    montantHT === preset.amount
                      ? "bg-[#087B53] text-white border-[#087B53]"
                      : "bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-white/15 hover:border-[#087B53]"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* COLONNE RÉSULTATS EN TEMPS RÉEL */}
        <div className="lg:col-span-6 p-6 sm:p-8 bg-slate-50/80 dark:bg-[#142238]/60 flex flex-col justify-between space-y-6">
          {!result.assujetti ? (
            <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border-2 border-amber-300 dark:border-amber-500/30 text-xs text-amber-900 dark:text-amber-200 space-y-2">
              <strong className="block font-heading text-sm">Effectif inférieur à 20 salariés</strong>
              <p>
                L&apos;obligation de contribution OETH s&apos;applique aux entreprises d&apos;au moins 20 ETP. Vous pouvez néanmoins déployer la méthode C.O.M.E.S. via vos budgets QVCT, prévention RPS ou OPCO.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Carte Economie Principale */}
              <div className="p-5 rounded-2xl bg-[#087B53] text-white shadow-md">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-emerald-100">
                  <span>Déduction OETH estimée (30 % HT)</span>
                  <span>Plafond {Math.round(result.plafondTaux * 100)} %</span>
                </div>
                <div className="text-3xl sm:text-4xl font-heading font-extrabold mt-1">
                  − {formatEuros(result.deductionEffective)}
                </div>
                <p className="text-xs text-emerald-100 mt-1">
                  Coût net réel de la mission après déduction fiscale :{" "}
                  <strong className="text-white underline">{formatEuros(result.coutNetMission)} HT</strong>
                </p>
              </div>

              {/* Détails du calcul légal */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                  <span className="text-[10.5px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Obligation 6 % / Manquants
                  </span>
                  <strong className="text-base font-heading font-extrabold text-slate-900 dark:text-white mt-0.5 block">
                    {result.obligation} BOETH ({result.manquants} manq.)
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                  <span className="text-[10.5px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Barème applicable
                  </span>
                  <strong className="text-base font-heading font-extrabold text-slate-900 dark:text-white mt-0.5 block">
                    × {result.coeff} SMIC ({formatEuros(result.coutUnitaireManquant)}/u)
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                  <span className="text-[10.5px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Contribution brute annuelle
                  </span>
                  <strong className="text-base font-heading font-extrabold text-[#C2410C] dark:text-[#FB923C] mt-0.5 block">
                    {formatEuros(result.contributionBrute)}
                  </strong>
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-[#0D1B2A] border border-slate-200 dark:border-white/10">
                  <span className="text-[10.5px] font-mono uppercase text-slate-500 dark:text-slate-400 block">
                    Plafond déductible OETH
                  </span>
                  <strong className="text-base font-heading font-extrabold text-[#087B53] dark:text-[#34D399] mt-0.5 block">
                    {formatEuros(result.plafondDeduction)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              href="/rendez-vous"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-[#087B53] dark:bg-[#E2BA6E] dark:hover:bg-[#F3D28A] text-white dark:text-[#0A1128] text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              <span>Obtenir un chiffrage officiel</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-800 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-colors"
            >
              Attestation DSN
            </Link>
          </div>
        </div>
      </div>

      <div className="px-6 py-3 bg-slate-100/80 dark:bg-white/[0.03] border-t border-slate-200 dark:border-white/10 text-[11px] font-mono text-slate-600 dark:text-slate-400">
        Simulation indicative basée sur les règles OETH en vigueur (SMIC horaire {SMIC_HORAIRE.toFixed(2).replace(".", ",")} € · fin de l&apos;écrêtement OETH au 1er janvier 2025, calcul sans amortisseur depuis la DOETH 2025 / DSN d&apos;avril, échéances des 5 ou 15 mai). Briser les Frontières intègre ces leviers OETH dans le cadrage des entreprises éligibles.
      </div>
    </div>
  );
}
