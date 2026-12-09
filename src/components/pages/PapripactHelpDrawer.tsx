"use client";

import React, { useMemo, useState } from "react";
import {
  PAPRIPACT_GLOSSARY,
  PAPRIPACT_HELP_DICTIONARY,
  PAPRIPACT_STEP_BY_STEP_GUIDE,
  type HelpCategory,
  type PapripactHelpItem,
} from "@/lib/papripactHelpDictionary";

interface HelpIconProps {
  helpKey: string;
  helpMode: boolean;
  onOpenHelp: (helpKey: string, insertCallback?: (val: string) => void) => void;
  onInsertExample?: (val: string) => void;
  darkBg?: boolean;
}

/**
 * Icône '?' contextuelle placée sur 100 % des champs, en-têtes de colonnes et boutons.
 * - Au survol : infobulle rapide (popover) avec rôle + exemple concret.
 * - Au clic : ouvre le panneau latéral droit (Help Drawer) sur la fiche exacte.
 * - Quand Mode Aide = ON : mise en évidence visuelle immédiate.
 */
export function HelpIcon({
  helpKey,
  helpMode,
  onOpenHelp,
  onInsertExample,
  darkBg = false,
}: HelpIconProps) {
  const [hovered, setHovered] = useState(false);
  const item = PAPRIPACT_HELP_DICTIONARY[helpKey];
  if (!item) return null;

  return (
    <span
      className="relative inline-flex items-center ml-1 align-middle"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onOpenHelp(helpKey, onInsertExample);
        }}
        aria-label={`Aide : ${item.title}`}
        title={`${item.title} — Cliquer pour ouvrir la fiche d'aide`}
        className={`inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px] font-extrabold transition cursor-pointer ${
          helpMode
            ? "bg-[#A67C52] text-white ring-2 ring-[#A67C52]/40 scale-110"
            : darkBg
            ? "bg-white/20 text-white hover:bg-[#A67C52]"
            : "bg-slate-200 text-slate-700 hover:bg-[#1E293B] hover:text-white"
        }`}
      >
        ?
      </button>

      {hovered && (
        <div
          role="tooltip"
          className="fixed sm:absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-2 w-72 max-w-[85vw] p-3 rounded-lg bg-[#1E293B] text-white shadow-xl border border-[#A67C52]/60 text-left pointer-events-none"
        >
          <div className="text-[11px] font-extrabold text-[#E2BA6E] leading-snug">
            {item.title}
          </div>
          <p className="text-[11px] text-slate-200 mt-1 leading-relaxed">
            {item.purpose}
          </p>
          <div className="mt-1.5 pt-1.5 border-t border-white/15 text-[10.5px] text-emerald-300">
            <strong>Ex. :</strong> {item.example}
          </div>
          <div className="mt-1 text-[9.5px] text-slate-400">
            Cliquez sur « ? » pour la fiche complète
            {onInsertExample && item.insertValue ? " + insertion 1-clic" : ""}.
          </div>
        </div>
      )}
    </span>
  );
}

interface PapripactHelpDrawerProps {
  open: boolean;
  onClose: () => void;
  activeHelpKey: string | null;
  onSelectHelpKey: (key: string) => void;
  activeInsertCallback?: ((val: string) => void) | null;
  onLoadDemo: () => void;
}

const CATEGORY_LABELS: Record<HelpCategory, string> = {
  identification: "Bloc A · Identification & Gouvernance",
  actions: "Bloc B · Programme d'actions (19 champs)",
  cse: "Bloc C · CSE, Inexécutions & Diffusion",
  buttons: "Boutons & Exports de l'interface",
};

export default function PapripactHelpDrawer({
  open,
  onClose,
  activeHelpKey,
  onSelectHelpKey,
  activeInsertCallback,
  onLoadDemo,
}: PapripactHelpDrawerProps) {
  const [tab, setTab] = useState<"fields" | "guide" | "glossary">("fields");
  const [query, setQuery] = useState("");

  const allItems = useMemo(() => Object.values(PAPRIPACT_HELP_DICTIONARY), []);
  const focusedItem: PapripactHelpItem | null = activeHelpKey
    ? PAPRIPACT_HELP_DICTIONARY[activeHelpKey] || null
    : null;

  const q = query.trim().toLowerCase();

  const filteredFields = useMemo(() => {
    if (!q) return allItems;
    return allItems.filter((it) =>
      [it.title, it.purpose, it.impact, it.example, it.legalRef || "", it.key]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [allItems, q]);

  const filteredGlossary = useMemo(() => {
    if (!q) return PAPRIPACT_GLOSSARY;
    return PAPRIPACT_GLOSSARY.filter((g) =>
      `${g.term} ${g.definition}`.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredGuide = useMemo(() => {
    if (!q) return PAPRIPACT_STEP_BY_STEP_GUIDE;
    return PAPRIPACT_STEP_BY_STEP_GUIDE.filter((s) =>
      `${s.title} ${s.detail}`.toLowerCase().includes(q)
    );
  }, [q]);

  if (!open) return null;

  return (
    <aside
      aria-label="Guide et Glossaire PAPRIPACT"
      className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white border-l-2 border-[#1E293B] shadow-2xl flex flex-col text-[#1E293B]"
    >
      {/* Header Drawer */}
      <div className="bg-[#1E293B] text-white px-5 py-4 border-b-4 border-[#A67C52] flex items-center justify-between gap-3 shrink-0">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E2BA6E]">
            Assistance Contextuelle · Code du travail &amp; BLF
          </div>
          <h2 className="text-base font-extrabold mt-0.5">
            Guide &amp; Glossaire PAPRIPACT
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
        >
          Fermer ✕
        </button>
      </div>

      {/* Barre de recherche instantanée + Bouton Dossier démo */}
      <div className="p-4 bg-[#F8F7F4] border-b border-slate-200 space-y-2.5 shrink-0">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher : SIRET, PV, XML, Gollac, Pénibilité, C.O.M.E.S...."
          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#0F5C45]/30"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 text-[11px] font-bold">
            {[
              { id: "fields", label: "Champs & Boutons" },
              { id: "guide", label: "Guide 5 étapes" },
              { id: "glossary", label: "Glossaire" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as "fields" | "guide" | "glossary")}
                className={`px-2.5 py-1 rounded-md cursor-pointer transition ${
                  tab === t.id
                    ? "bg-[#1E293B] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onLoadDemo}
            className="px-2.5 py-1.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-[10.5px] font-bold cursor-pointer shrink-0"
            title="Créer un dossier exemple complet avec 3 actions pré-remplies"
          >
            📂 Dossier démo
          </button>
        </div>
      </div>

      {/* Corps scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Fiche active sélectionnée */}
        {focusedItem && (
          <div className="p-4 rounded-xl bg-[#F8F7F4] border-2 border-[#A67C52] space-y-2.5 shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A67C52]">
                  Fiche active · {CATEGORY_LABELS[focusedItem.category]}
                </span>
                <h3 className="text-sm font-extrabold text-[#1E293B] mt-0.5">
                  {focusedItem.title}
                </h3>
              </div>
              {focusedItem.legalRef && (
                <span className="px-2 py-0.5 rounded bg-[#1E293B] text-[#E2BA6E] text-[10px] font-mono font-bold shrink-0">
                  {focusedItem.legalRef}
                </span>
              )}
            </div>

            <div className="text-xs text-slate-700 leading-relaxed space-y-2">
              <p>
                <strong className="text-[#1E293B]">À quoi ça sert :</strong>{" "}
                {focusedItem.purpose}
              </p>
              <p>
                <strong className="text-[#1E293B]">Impact :</strong>{" "}
                {focusedItem.impact}
              </p>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs">
                <strong className="text-[#0F5C45]">Exemple concret :</strong>{" "}
                <span className="text-slate-800">{focusedItem.example}</span>
              </div>
            </div>

            {activeInsertCallback && focusedItem.insertValue && (
              <button
                type="button"
                onClick={() => activeInsertCallback(focusedItem.insertValue!)}
                className="w-full py-2 px-3 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer transition"
              >
                ✨ Insérer cet exemple dans le champ actif
              </button>
            )}
          </div>
        )}

        {/* ONGLET 1 : EXPLICATION DES CHAMPS & BOUTONS */}
        {tab === "fields" && (
          <div className="space-y-4">
            {(["identification", "actions", "cse", "buttons"] as HelpCategory[]).map(
              (cat) => {
                const items = filteredFields.filter((it) => it.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat} className="space-y-2">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-1">
                      {CATEGORY_LABELS[cat]} ({items.length})
                    </h4>
                    <div className="space-y-2">
                      {items.map((it) => {
                        const isSelected = it.key === activeHelpKey;
                        return (
                          <button
                            key={it.key}
                            type="button"
                            onClick={() => onSelectHelpKey(it.key)}
                            className={`w-full text-left p-3 rounded-lg border transition cursor-pointer ${
                              isSelected
                                ? "bg-[#F8F7F4] border-[#A67C52]"
                                : "bg-white border-slate-200 hover:border-[#1E293B]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#1E293B]">
                                {it.title}
                              </span>
                              {it.legalRef && (
                                <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                                  {it.legalRef}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">
                              {it.purpose}
                            </p>
                            <div className="text-[10.5px] text-[#0F5C45] font-medium mt-1">
                              Ex. : {it.example}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              }
            )}
            {filteredFields.length === 0 && (
              <p className="text-xs text-slate-500 italic text-center py-6">
                Aucune fiche ne correspond à « {query} ».
              </p>
            )}
          </div>
        )}

        {/* ONGLET 2 : GUIDE PAS-À-PAS */}
        {tab === "guide" && (
          <div className="space-y-3">
            {filteredGuide.map((s) => (
              <div
                key={s.step}
                className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1E293B] text-[#E2BA6E] text-xs font-extrabold flex items-center justify-center shrink-0">
                    {s.step}
                  </span>
                  <h4 className="text-xs font-extrabold text-[#1E293B]">
                    {s.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-8">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* ONGLET 3 : GLOSSAIRE LÉGAL & MÉTHODE BLF */}
        {tab === "glossary" && (
          <div className="space-y-3">
            {filteredGlossary.map((g) => (
              <div
                key={g.term}
                className="p-3.5 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#0F5C45] space-y-1"
              >
                <h4 className="text-xs font-extrabold text-[#1E293B]">
                  {g.term}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {g.definition}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
