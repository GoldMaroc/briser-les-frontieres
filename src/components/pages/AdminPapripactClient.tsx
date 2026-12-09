"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AVIS_CSE_LIST,
  CATEGORIES_RISQUE,
  CLAUSE_PERIMETRE_BLF,
  COTATIONS_DUERP,
  DECISIONS_INEXECUTION,
  DOSSIER_STATUTS,
  FACTEURS_GOLLAC,
  ORIGINES_DEMANDE,
  PILIERS_COMES,
  STATUTS_ACTION,
  buildExportFilename,
  cleanSiret,
  computePapripactKpis,
  createEmptyAction,
  isValidSiret,
  type CategorieRisque,
  type CotationDuerp,
  type FacteurGollac,
  type OrigineDemande,
  type PapripactAction,
  type PapripactDossier,
  type PapripactInexecution,
  type PilierComes,
  type StatutAction,
} from "@/lib/papripactTypes";
import PapripactHelpDrawer, { HelpIcon } from "./PapripactHelpDrawer";

interface AdminPapripactClientProps {
  embedded?: boolean;
  prefillCompany?: {
    raison_sociale?: string;
    siret?: string;
    etablissement_site?: string;
    effectif_moyen_annuel?: number;
  } | null;
}

type SectionTab = "blocA" | "blocB" | "blocC";

function fmtEuro(n: number): string {
  const rounded = Math.round((Number(n) || 0) * 100) / 100;
  return (
    rounded
      .toFixed(rounded % 1 === 0 ? 0 : 2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ")
      .replace(".", ",") + " €"
  );
}

function cotationBadgeClass(c: CotationDuerp): string {
  if (c === "Critique") return "bg-red-100 text-red-800 border-red-300";
  if (c === "Élevée") return "bg-orange-100 text-orange-800 border-orange-300";
  if (c === "Modérée") return "bg-amber-100 text-amber-800 border-amber-300";
  return "bg-emerald-100 text-emerald-800 border-emerald-300";
}

function statutBadgeClass(s: StatutAction): string {
  if (s === "Fait") return "bg-emerald-100 text-emerald-800 border-emerald-300";
  if (s === "En cours") return "bg-blue-100 text-blue-800 border-blue-300";
  if (s === "Reporté") return "bg-red-100 text-red-800 border-red-300";
  return "bg-slate-100 text-slate-700 border-slate-300";
}

export default function AdminPapripactClient({
  embedded = false,
  prefillCompany = null,
}: AdminPapripactClientProps) {
  const [authStatus, setAuthStatus] = useState<"loading" | "ok" | "unauth">("loading");
  const [dossiers, setDossiers] = useState<PapripactDossier[]>([]);
  const [active, setActive] = useState<PapripactDossier | null>(null);
  const [sectionTab, setSectionTab] = useState<SectionTab>("blocA");
  const [editingActionId, setEditingActionId] = useState<string | null>(null);

  // Filtres Bloc B
  const [actSearch, setActSearch] = useState("");
  const [fCat, setFCat] = useState("");
  const [fCot, setFCot] = useState("");
  const [fStatut, setFStatut] = useState("");
  const [fPilier, setFPilier] = useState("");
  const [fPenibOnly, setFPenibOnly] = useState(false);

  // Drag & Drop actions
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  // Système d'Aide Contextuelle ON/OFF + Drawer
  const [helpMode, setHelpMode] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [activeHelpKey, setActiveHelpKey] = useState<string | null>("raison_sociale");
  const [activeInsertCb, setActiveInsertCb] = useState<((val: string) => void) | null>(null);

  // États UI & autosave
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [lastAutosave, setLastAutosave] = useState<string>("");
  const [showMissingChecks, setShowMissingChecks] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "err" } | null>(null);
  const dirtyRef = useRef(false);
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefillHandledRef = useRef<string>("");

  const showToast = useCallback((msg: string, tone: "ok" | "err" = "ok") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 4200);
  }, []);

  const openHelp = useCallback(
    (key: string, insertCb?: (val: string) => void) => {
      setActiveHelpKey(key);
      setActiveInsertCb(() => (insertCb ? insertCb : null));
      setHelpOpen(true);
    },
    []
  );

  const focusFieldHelp = useCallback(
    (key: string, insertCb?: (val: string) => void) => {
      if (helpMode) {
        openHelp(key, insertCb);
      }
    },
    [helpMode, openHelp]
  );

  // Chargement initial sécurisé 2FA
  const loadDossiers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/papripact", { cache: "no-store" });
      if (res.status === 401) {
        setAuthStatus("unauth");
        return;
      }
      const json = await res.json();
      if (json.success && Array.isArray(json.dossiers)) {
        setDossiers(json.dossiers);
        setAuthStatus("ok");
        if (json.dossiers.length > 0) {
          setActive((prev) => {
            if (!prev) return json.dossiers[0];
            return json.dossiers.find((d: PapripactDossier) => d.id === prev.id) || json.dossiers[0];
          });
        }
      } else {
        setAuthStatus("unauth");
      }
    } catch {
      setAuthStatus("unauth");
    }
  }, []);

  useEffect(() => {
    loadDossiers();
  }, [loadDossiers]);

  // Pré-remplissage 1-clic depuis une fiche CRM si fourni
  useEffect(() => {
    if (authStatus !== "ok" || !prefillCompany?.raison_sociale) return;
    const key = `${prefillCompany.raison_sociale}|${prefillCompany.siret || ""}`;
    if (prefillHandledRef.current === key) return;
    prefillHandledRef.current = key;

    const existing = dossiers.find(
      (d) =>
        d.raison_sociale.toLowerCase() === prefillCompany.raison_sociale!.toLowerCase()
    );
    if (existing) {
      setActive(existing);
      showToast(`Dossier PAPRIPACT ouvert pour ${existing.raison_sociale}.`);
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/admin/papripact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dossier: prefillCompany }),
        });
        const json = await res.json();
        if (res.ok && json.dossier) {
          setDossiers(json.dossiers);
          setActive(json.dossier);
          showToast(`Nouveau dossier PAPRIPACT créé depuis le CRM : ${json.dossier.raison_sociale}`);
        }
      } catch {
        // ignore
      }
    })();
  }, [authStatus, prefillCompany, dossiers, showToast]);

  // Modification d'état local + déclenchement autosave brouillon (1,8 s)
  const updateActive = useCallback(
    (updater: (prev: PapripactDossier) => PapripactDossier) => {
      setActive((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        dirtyRef.current = true;
        if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
        autosaveTimerRef.current = setTimeout(async () => {
          if (!dirtyRef.current) return;
          try {
            const res = await fetch(`/api/admin/papripact/${encodeURIComponent(next.id)}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ dossier: next, autosave: true }),
            });
            if (res.ok) {
              const json = await res.json();
              dirtyRef.current = false;
              if (json.dossiers) setDossiers(json.dossiers);
              setLastAutosave(
                new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
              );
            }
          } catch {
            // silent autosave retry on manual save
          }
        }, 1800);
        return next;
      });
    },
    []
  );

  // Actions CRUD Dossier
  const handleCreateNewDossier = async () => {
    const company = prompt("Raison sociale de l'entreprise cliente :", "");
    if (company === null) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/papripact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dossier: { raison_sociale: company.trim() || "Nouvelle Entreprise" } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setDossiers(json.dossiers);
      setActive(json.dossier);
      setSectionTab("blocA");
      setEditingActionId(null);
      showToast(`Nouveau dossier ${json.dossier.reference_dossier} créé.`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur de création.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleLoadDemo = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/papripact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create_demo" }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setDossiers(json.dossiers);
      setActive(json.dossier);
      setSectionTab("blocA");
      setEditingActionId(null);
      showToast("Dossier de démonstration complet chargé (3 actions + CSE + 1 report).");
    } catch {
      showToast("Impossible de charger le dossier de démonstration.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicateNextYear = async () => {
    if (!active) return;
    if (
      !confirm(
        `Dupliquer « ${active.raison_sociale} (${active.exercice_annee}) » vers ${
          Number(active.exercice_annee) + 1
        } ?\nLes actions non terminées seront automatiquement reportées dans le nouveau dossier et son annexe CSE.`
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      // Sauvegarder d'abord l'état courant
      await fetch(`/api/admin/papripact/${encodeURIComponent(active.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dossier: active, autosave: true }),
      });
      const res = await fetch("/api/admin/papripact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "duplicate_next_year", sourceId: active.id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setDossiers(json.dossiers);
      setActive(json.dossier);
      setEditingActionId(null);
      showToast(
        `Dossier ${json.dossier.reference_dossier} (${json.dossier.exercice_annee}) créé avec report automatique des actions non terminées !`
      );
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur de duplication N → N+1.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleManualSave = async () => {
    if (!active) return;
    if (!active.raison_sociale.trim()) {
      showToast("La raison sociale est obligatoire.", "err");
      setSectionTab("blocA");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/papripact/${encodeURIComponent(active.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dossier: active, autosave: false }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      dirtyRef.current = false;
      setDossiers(json.dossiers);
      setActive(json.dossier);
      setLastAutosave(
        new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      );
      showToast(`Dossier enregistré (version v${json.dossier.version}).`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur lors de la sauvegarde.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDossier = async () => {
    if (!active) return;
    if (
      !confirm(
        `Supprimer définitivement le dossier « ${active.reference_dossier} — ${active.raison_sociale} » ?\n(Rappel : pour un dossier déjà présenté au CSE, préférez le statut « Archivé » afin de respecter l'archivage légal 40 ans.)`
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/papripact/${encodeURIComponent(active.id)}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setDossiers(json.dossiers);
      setActive(json.dossiers[0] || null);
      setEditingActionId(null);
      showToast("Dossier supprimé.");
    } catch {
      showToast("Erreur lors de la suppression.", "err");
    } finally {
      setSaving(false);
    }
  };

  // Téléchargement des 4 EXPORTS (PDF / XLSX / CSV / XML)
  const handleExport = async (format: "pdf" | "xlsx" | "csv" | "xml") => {
    if (!active) return;
    setExporting(format);
    try {
      const res = await fetch(
        `/api/admin/papripact/${encodeURIComponent(active.id)}/export?format=${format}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dossier: active }),
        }
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Échec export ${format.toUpperCase()}`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = buildExportFilename(active, format);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Export ${format.toUpperCase()} téléchargé : ${a.download}`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur d'export.", "err");
    } finally {
      setExporting(null);
    }
  };

  // Actions CRUD Bloc B
  const handleAddAction = () => {
    if (!active) return;
    const newAct = createEmptyAction(active.actions.length);
    updateActive((prev) => ({ ...prev, actions: [...prev.actions, newAct] }));
    setSectionTab("blocB");
    setEditingActionId(newAct.id);
  };

  const handleDuplicateAction = (act: PapripactAction) => {
    if (!active) return;
    const num = String(active.actions.length + 1).padStart(2, "0");
    const copy: PapripactAction = {
      ...act,
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ordre: active.actions.length + 1,
      code_action: `ACT-${num}`,
      statut_action: "À faire",
      cout_realise_ht: 0,
    };
    updateActive((prev) => ({ ...prev, actions: [...prev.actions, copy] }));
    setEditingActionId(copy.id);
    showToast(`Action dupliquée sous le code ${copy.code_action}.`);
  };

  const handleDeleteAction = (act: PapripactAction) => {
    if (!confirm(`Supprimer l'action « ${act.code_action} » ?`)) return;
    updateActive((prev) => ({
      ...prev,
      actions: prev.actions
        .filter((a) => a.id !== act.id)
        .map((a, idx) => ({ ...a, ordre: idx + 1 })),
    }));
    if (editingActionId === act.id) setEditingActionId(null);
  };

  const handleReorderActions = (fromIdx: number, toIdx: number) => {
    if (fromIdx === toIdx || !active) return;
    updateActive((prev) => {
      const arr = [...prev.actions];
      const [moved] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, moved);
      return {
        ...prev,
        actions: arr.map((a, idx) => ({
          ...a,
          ordre: idx + 1,
          code_action: `ACT-${String(idx + 1).padStart(2, "0")}`,
        })),
      };
    });
  };

  const updateActionField = <K extends keyof PapripactAction>(
    actId: string,
    field: K,
    value: PapripactAction[K]
  ) => {
    updateActive((prev) => ({
      ...prev,
      actions: prev.actions.map((a) => (a.id === actId ? { ...a, [field]: value } : a)),
    }));
  };

  // Règle intelligente Bloc C : créer en 1 clic l'entrée d'inexécution pour une action « Reporté »
  const createInexecutionFromAction = (act: PapripactAction) => {
    if (!active) return;
    const already = active.inexecutions.some((i) => i.ref_action === act.code_action);
    if (already) {
      setSectionTab("blocC");
      showToast(`L'action ${act.code_action} figure déjà dans l'annexe des inexécutions.`);
      return;
    }
    const mappedOrigine: PapripactInexecution["origine"] =
      act.origine_demande === "CSE"
        ? "CSE"
        : act.origine_demande === "Inspection du travail"
        ? "Inspection du travail"
        : act.origine_demande === "SPSTI / Médecin du travail"
        ? "SPSTI"
        : "Employeur";
    const entry: PapripactInexecution = {
      id: `inex-${Date.now()}`,
      ref_action: act.code_action,
      origine: mappedOrigine,
      intitule_mesure: act.mesure_prevention || act.risque_identifie || `Action ${act.code_action}`,
      motif_non_execution: "",
      decision: "Reportée en N+1",
      nouvelle_echeance: `T1 ${Number(active.exercice_annee) + 1}`,
    };
    updateActive((prev) => ({ ...prev, inexecutions: [...prev.inexecutions, entry] }));
    setSectionTab("blocC");
    showToast(`Entrée ajoutée dans l'annexe CSE pour ${act.code_action} — renseignez le motif obligatoire.`);
  };

  // KPIs & filtres
  const kpis = useMemo(() => (active ? computePapripactKpis(active) : null), [active]);

  const filteredActions = useMemo(() => {
    if (!active) return [];
    const q = actSearch.trim().toLowerCase();
    return active.actions.filter((a) => {
      if (fCat && a.categorie_risque !== fCat) return false;
      if (fCot && a.cotation_duerp !== fCot) return false;
      if (fStatut && a.statut_action !== fStatut) return false;
      if (fPilier && a.pilier_comes !== fPilier) return false;
      if (fPenibOnly && !a.facteur_penibilite_l4161) return false;
      if (q) {
        const hay = [
          a.code_action, a.categorie_risque, a.unite_travail, a.risque_identifie,
          a.mesure_prevention, a.conditions_execution, a.pilote_action,
          a.indicateurs_resultat, ...(a.facteur_gollac || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [active, actSearch, fCat, fCot, fStatut, fPilier, fPenibOnly]);

  // Actions « Reporté » non encore justifiées dans l'annexe inexécutions
  const unlinkedPostponed = useMemo(() => {
    if (!active) return [];
    return active.actions.filter(
      (a) =>
        a.statut_action === "Reporté" &&
        !active.inexecutions.some((i) => i.ref_action === a.code_action)
    );
  }, [active]);

  const editingAction = useMemo(
    () => active?.actions.find((a) => a.id === editingActionId) || null,
    [active, editingActionId]
  );

  // Écrans auth
  if (authStatus === "loading") {
    return (
      <div className="p-10 bg-[#F8F7F4] rounded-xl text-center text-sm font-semibold text-[#1E293B]">
        Chargement du module PAPRIPACT sécurisé…
      </div>
    );
  }

  if (authStatus === "unauth") {
    return (
      <div className="min-h-[60vh] bg-[#1E293B] text-white flex items-center justify-center p-6 rounded-xl">
        <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-2xl p-8 text-center space-y-5">
          <div className="text-3xl">🔒</div>
          <h1 className="text-xl font-extrabold">Module PAPRIPACT strictement privé</h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Connectez-vous à votre espace Direction 2FA pour gérer et exporter vos dossiers PAPRIPACT.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0F5C45] hover:bg-[#0a4533] text-white text-sm font-bold"
          >
            Se connecter à l&apos;espace Admin (2FA) →
          </Link>
        </div>
      </div>
    );
  }

  const maxCategoryBudget = kpis
    ? Math.max(1, ...kpis.byCategory.map((b) => Math.max(b.estime, b.realise)))
    : 1;

  return (
    <div
      className={
        embedded
          ? "bg-[#F8F7F4] text-[#1E293B] rounded-lg border border-slate-300 shadow-sm relative"
          : "min-h-screen bg-[#F8F7F4] text-[#1E293B] relative"
      }
    >
      {/* EN-TÊTE DU MODULE PAPRIPACT */}
      <header className="bg-[#1E293B] text-white border-b-4 border-[#A67C52] px-5 py-4 rounded-t-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold tracking-[0.1em] uppercase text-sm sm:text-base">
                🛡️ MODULE PAPRIPACT — PILOTAGE &amp; CONFORMITÉ CSE
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0F5C45]/50 border border-emerald-400/50 text-emerald-200">
                Art. L. 4121-3-1 &amp; L. 2312-27
              </span>
              {lastAutosave && (
                <span className="text-[10.5px] text-slate-300 font-mono">
                  · Brouillon sauvé à {lastAutosave}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Multi-entreprises &amp; multi-exercices · Méthode C.O.M.E.S. &amp; Gollac · Exports PDF / XLSX / CSV / XML
            </p>
          </div>

          {/* Contrôles Mode Aide ON/OFF + Guide */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-lg px-2.5 py-1.5">
              <button
                type="button"
                role="switch"
                aria-checked={helpMode}
                onClick={() => setHelpMode((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer"
              >
                <span
                  className={`w-8 h-4 rounded-full relative transition ${
                    helpMode ? "bg-[#A67C52]" : "bg-slate-600"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${
                      helpMode ? "left-4.5" : "left-0.5"
                    }`}
                  />
                </span>
                <span className={helpMode ? "text-[#E2BA6E]" : "text-slate-200"}>
                  Mode Aide {helpMode ? "ON" : "OFF"}
                </span>
              </button>
              <HelpIcon helpKey="btn_help_mode" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
            </div>

            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#A67C52] hover:bg-[#8d6741] text-white text-xs font-bold cursor-pointer"
            >
              ❓ Aide &amp; Exemples
            </button>

            {!embedded && (
              <Link
                href="/admin"
                className="px-3 py-1.5 rounded-lg border border-white/25 hover:bg-white/10 text-slate-200 text-xs font-semibold"
              >
                ← Admin
              </Link>
            )}
          </div>
        </div>

        {/* BARRE SÉLECTEUR DOSSIER + ACTIONS GLOBALES + 4 EXPORTS */}
        <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Choisir un dossier PAPRIPACT"
              value={active?.id || ""}
              onChange={(e) => {
                const found = dossiers.find((d) => d.id === e.target.value);
                if (found) {
                  setActive(found);
                  setEditingActionId(null);
                }
              }}
              className="px-3 py-2 rounded-lg bg-white text-[#1E293B] text-xs font-bold min-w-[240px] max-w-[340px]"
            >
              {dossiers.length === 0 ? (
                <option value="">— Aucun dossier enregistré —</option>
              ) : (
                dossiers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.reference_dossier} · {d.raison_sociale || "Sans nom"} ({d.exercice_annee}) — {d.statut_dossier}
                  </option>
                ))
              )}
            </select>

            <span className="inline-flex items-center">
              <button
                type="button"
                onClick={handleCreateNewDossier}
                disabled={saving}
                className="px-3 py-2 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                + Nouveau PAPRIPACT
              </button>
              <HelpIcon helpKey="btn_new_dossier" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
            </span>

            <span className="inline-flex items-center">
              <button
                type="button"
                onClick={handleLoadDemo}
                disabled={saving}
                className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                📂 Charger exemple
              </button>
              <HelpIcon helpKey="btn_load_demo" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
            </span>

            {active && (
              <>
                <span className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={handleDuplicateNextYear}
                    disabled={saving}
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#E2BA6E]/50 text-[#E2BA6E] text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    ⏭️ Dupliquer vers {Number(active.exercice_annee) + 1}
                  </button>
                  <HelpIcon helpKey="btn_duplicate_next_year" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                </span>

                <span className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={handleManualSave}
                    disabled={saving}
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    {saving ? "Enregistrement…" : `💾 Enregistrer (v${active.version})`}
                  </button>
                  <HelpIcon helpKey="btn_save_dossier" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                </span>

                <span className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={handleDeleteDossier}
                    disabled={saving}
                    className="px-2.5 py-2 rounded-lg border border-red-400/50 text-red-200 hover:bg-red-700 hover:text-white text-xs font-bold cursor-pointer"
                    title="Supprimer ce dossier"
                  >
                    🗑
                  </button>
                  <HelpIcon helpKey="btn_delete_dossier" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                </span>
              </>
            )}
          </div>

          {/* 4 EXPORTS OFFICIELS */}
          {active && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("pdf")}
                  className="px-3 py-2 rounded-lg bg-[#A67C52] hover:bg-[#8e6741] text-white text-xs font-extrabold cursor-pointer disabled:opacity-50"
                >
                  {exporting === "pdf" ? "Génération PDF…" : "📄 Exporter PDF (Client)"}
                </button>
                <HelpIcon helpKey="btn_export_pdf" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>

              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("xlsx")}
                  className="px-2.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 border border-emerald-400/40 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  {exporting === "xlsx" ? "XLSX…" : "📊 Excel (.xlsx)"}
                </button>
                <HelpIcon helpKey="btn_export_xlsx" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>

              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("csv")}
                  className="px-2.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {exporting === "csv" ? "CSV…" : "📋 CSV"}
                </button>
                <HelpIcon helpKey="btn_export_csv" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>

              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("xml")}
                  className="px-2.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                >
                  {exporting === "xml" ? "XML…" : "🗂️ XML"}
                </button>
                <HelpIcon helpKey="btn_export_xml" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>
            </div>
          )}
        </div>
      </header>

      {/* CORPS PRINCIPAL */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Bandeau Mode Aide actif */}
        {helpMode && (
          <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-[#A67C52] flex flex-wrap items-center justify-between gap-2 text-xs text-[#1E293B]">
            <div>
              <strong>💡 Mode Aide interactif ACTIVÉ :</strong> cliquez sur n&apos;importe quel champ ou icône <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#A67C52] text-white text-[10px] font-bold">?</span> pour afficher sa fiche légale, son impact et insérer un exemple concret en 1 clic dans le panneau latéral.
            </div>
            <button
              type="button"
              onClick={() => setHelpMode(false)}
              className="px-2.5 py-1 rounded bg-[#1E293B] text-white text-[11px] font-bold cursor-pointer"
            >
              Désactiver Mode Aide
            </button>
          </div>
        )}

        {/* ÉTAT VIDE : AUCUN DOSSIER */}
        {!active ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
            <div className="text-4xl">🛡️</div>
            <h2 className="text-xl font-extrabold text-[#1E293B]">
              Créez votre premier dossier PAPRIPACT
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Pilotez le Programme Annuel de Prévention des Risques Professionnels (art. L. 4121-3-1 &amp; L. 2312-27) de vos clients PME/ETI, suivez le budget, préparez le PV CSE et exportez un livrable PDF exécutif + Excel dynamique + CSV + XML 40 ans.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleLoadDemo}
                className="px-5 py-2.5 rounded-xl bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer"
              >
                📂 Charger un dossier de démonstration complet (3 actions)
              </button>
              <button
                type="button"
                onClick={handleCreateNewDossier}
                className="px-5 py-2.5 rounded-xl bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
              >
                + Créer un dossier vierge
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* ============================================================
                SECTION 3 : TABLEAU DE BORD TEMPS RÉEL (6 KPIs + 2 GRAPHIQUES + COMPLÉTUDE)
                ============================================================ */}
            {kpis && (
              <div className="space-y-4">
                {/* 6 CARTES KPI */}
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
                  <div className="bg-white border border-slate-200 border-t-4 border-t-[#1E293B] rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Actions planifiées
                    </div>
                    <div className="text-2xl font-extrabold text-[#1E293B] mt-1">
                      {kpis.totalActions}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {kpis.doneCount} faites · {kpis.inProgressCount} en cours
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 border-t-4 border-t-[#0F5C45] rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Taux d&apos;exécution
                    </div>
                    <div className="text-2xl font-extrabold text-[#0F5C45] mt-1">
                      {kpis.completionRate} %
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                      <div
                        className="h-full bg-[#0F5C45] transition-all"
                        style={{ width: `${kpis.completionRate}%` }}
                      />
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 border-t-4 border-t-[#1E293B] rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Budget prévisionnel HT
                    </div>
                    <div className="text-xl font-extrabold text-[#1E293B] mt-1">
                      {fmtEuro(kpis.budgetEstimeTotal)}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Estimation L. 4121-3-1
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 border-t-4 border-t-[#A67C52] rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Budget réalisé HT
                    </div>
                    <div className="text-xl font-extrabold text-[#A67C52] mt-1">
                      {fmtEuro(kpis.budgetRealiseTotal)}
                    </div>
                    <div
                      className={`text-[11px] font-semibold mt-0.5 ${
                        kpis.ecartBudgetaire < 0 ? "text-red-700" : "text-emerald-700"
                      }`}
                    >
                      Écart : {kpis.ecartBudgetaire >= 0 ? "+" : ""}
                      {fmtEuro(kpis.ecartBudgetaire)}
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 border-t-4 border-t-emerald-600 rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Reste à charge net
                    </div>
                    <div className="text-xl font-extrabold text-[#1E293B] mt-1">
                      {fmtEuro(kpis.resteAChargeNet)}
                    </div>
                    <div className="text-[11px] text-emerald-700 mt-0.5">
                      Subv. CARSAT : {fmtEuro(kpis.subventions)}
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 border-t-4 border-t-slate-500 rounded-xl p-3.5">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Heures internes
                    </div>
                    <div className="text-2xl font-extrabold text-[#1E293B] mt-1">
                      {String(kpis.totalHeuresInternes).replace(".", ",")} h
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Temps équipes mobilisé
                    </div>
                  </div>
                </div>

                {/* 2 GRAPHIQUES INTERACTIFS + JAUGE COMPLÉTUDE LÉGALE */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  {/* Graphique 1 : Répartition par statut */}
                  <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E293B]">
                        Actions par statut (cliquer pour filtrer)
                      </h3>
                      {fStatut && (
                        <button
                          type="button"
                          onClick={() => setFStatut("")}
                          className="text-[10px] font-bold text-[#0F5C45] hover:underline cursor-pointer"
                        >
                          Réinitialiser
                        </button>
                      )}
                    </div>
                    <div className="space-y-2.5">
                      {[
                        { st: "Fait" as StatutAction, val: kpis.doneCount, col: "bg-emerald-600" },
                        { st: "En cours" as StatutAction, val: kpis.inProgressCount, col: "bg-blue-600" },
                        { st: "À faire" as StatutAction, val: kpis.todoCount, col: "bg-slate-500" },
                        { st: "Reporté" as StatutAction, val: kpis.postponedCount, col: "bg-red-600" },
                      ].map((row) => {
                        const pct =
                          kpis.totalActions > 0
                            ? Math.round((row.val / kpis.totalActions) * 100)
                            : 0;
                        return (
                          <button
                            key={row.st}
                            type="button"
                            onClick={() => {
                              setFStatut(fStatut === row.st ? "" : row.st);
                              setSectionTab("blocB");
                            }}
                            className="w-full text-left group cursor-pointer"
                          >
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-semibold text-[#1E293B] group-hover:text-[#0F5C45]">
                                {row.st}
                              </span>
                              <span className="font-mono font-bold text-slate-600">
                                {row.val} ({pct} %)
                              </span>
                            </div>
                            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${row.col} transition-all`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Graphique 2 : Budget Prévu vs Réalisé par catégorie */}
                  <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E293B]">
                        Budget Prévu vs Réalisé par catégorie (€ HT)
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 bg-[#1E293B] inline-block rounded-xs" /> Prévu
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="w-2.5 h-2.5 bg-[#A67C52] inline-block rounded-xs" /> Réalisé
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {kpis.byCategory.map((b) => {
                        const wEst = Math.round((b.estime / maxCategoryBudget) * 100);
                        const wReal = Math.round((b.realise / maxCategoryBudget) * 100);
                        return (
                          <div key={b.category} className="space-y-1">
                            <div className="flex justify-between text-[11px]">
                              <span className="font-semibold text-[#1E293B] truncate pr-2">
                                {b.category} ({b.count})
                              </span>
                              <span className="font-mono text-slate-600 shrink-0">
                                {fmtEuro(b.estime)} /{" "}
                                <strong className="text-[#A67C52]">{fmtEuro(b.realise)}</strong>
                              </span>
                            </div>
                            <div className="space-y-0.5">
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#1E293B]" style={{ width: `${wEst}%` }} />
                              </div>
                              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#A67C52]" style={{ width: `${wReal}%` }} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Indicateur de complétude légale (%) */}
                  <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1E293B]">
                          Complétude légale
                        </span>
                        <span
                          className={`text-sm font-extrabold font-mono ${
                            kpis.legalCompletenessPct === 100
                              ? "text-emerald-700"
                              : kpis.legalCompletenessPct >= 75
                              ? "text-amber-700"
                              : "text-red-700"
                          }`}
                        >
                          {kpis.legalCompletenessPct} %
                        </span>
                      </div>
                      <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            kpis.legalCompletenessPct === 100
                              ? "bg-emerald-600"
                              : kpis.legalCompletenessPct >= 75
                              ? "bg-amber-500"
                              : "bg-red-600"
                          }`}
                          style={{ width: `${kpis.legalCompletenessPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Contrôle des mentions obligatoires <strong>L. 4121-3-1</strong> et{" "}
                        <strong>L. 2312-27</strong> avant export PDF CSE.
                      </p>
                    </div>

                    {kpis.missingLegalChecks.length === 0 ? (
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
                        ✓ Dossier 100 % complet pour présentation CSE &amp; export PDF.
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <button
                          type="button"
                          onClick={() => setShowMissingChecks((v) => !v)}
                          className="w-full text-left px-2.5 py-2 rounded-lg bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-900 cursor-pointer flex items-center justify-between"
                        >
                          <span>⚠️ {kpis.missingLegalChecks.length} point(s) à compléter</span>
                          <span>{showMissingChecks ? "▲" : "▼"}</span>
                        </button>
                        {showMissingChecks && (
                          <ul className="text-[10.5px] text-red-800 bg-red-50 border border-red-200 rounded-lg p-2.5 space-y-1 max-h-36 overflow-y-auto list-disc pl-5">
                            {kpis.missingLegalChecks.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ALERTE INTELLIGENTE : ACTIONS REPORTÉES NON JUSTIFIÉES EN ANNEXE CSE */}
            {unlinkedPostponed.length > 0 && (
              <div className="p-3.5 rounded-xl bg-red-50 border-2 border-red-300 flex flex-wrap items-center justify-between gap-3 text-xs text-red-900">
                <div>
                  <strong>⚠️ Obligation CSE (Art. L. 2312-27) :</strong>{" "}
                  {unlinkedPostponed.length} action(s) au statut <strong>« Reporté »</strong> n&apos;ont pas encore de motif justifié dans l&apos;annexe des inexécutions ({unlinkedPostponed.map((a) => a.code_action).join(", ")}).
                </div>
                <div className="flex flex-wrap gap-2">
                  {unlinkedPostponed.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => createInexecutionFromAction(a)}
                      className="px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white text-[11px] font-bold cursor-pointer"
                    >
                      ➕ Créer l&apos;annexe pour {a.code_action}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* NAVIGATION DES 3 BLOCS (A / B / C) */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 pb-2">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "blocA" as SectionTab, label: "A · Identification & Gouvernance" },
                  {
                    id: "blocB" as SectionTab,
                    label: `B · Programme d'actions (${active.actions.length})`,
                  },
                  {
                    id: "blocC" as SectionTab,
                    label: `C · CSE, Inexécutions (${active.inexecutions.length}) & Diffusion`,
                  },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSectionTab(t.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                      sectionTab === t.id
                        ? "bg-[#1E293B] text-white shadow-xs"
                        : "bg-white text-[#1E293B] border border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="text-[11px] font-mono text-slate-500">
                Réf. <strong>{active.reference_dossier}</strong> · Version{" "}
                <strong>v{active.version}</strong> · MAJ{" "}
                {new Date(active.updated_at).toLocaleDateString("fr-FR")}
              </div>
            </div>

            {/* ============================================================
                BLOC A — IDENTIFICATION & GOUVERNANCE
                ============================================================ */}
            {sectionTab === "blocA" && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                      Bloc A — Identification &amp; Gouvernance de l&apos;établissement
                    </h2>
                    {helpMode && (
                      <p className="text-xs text-[#A67C52] mt-1">
                        Un PAPRIPACT s&apos;établit par établissement (SIRET 14 chiffres) et s&apos;appuie sur la dernière version du DUERP.
                      </p>
                    )}
                  </div>
                  {/* Badge automatique seuil légal 50 salariés */}
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                      Number(active.effectif_moyen_annuel) >= 50
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : "bg-amber-50 text-amber-800 border-amber-300"
                    }`}
                  >
                    {Number(active.effectif_moyen_annuel) >= 50
                      ? "✓ PAPRIPACT obligatoire (art. L. 4121-3-1 · ≥ 50 sal.)"
                      : "ℹ️ Liste d'actions DUERP obligatoire (< 50 sal.)"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                  {/* Référence */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Référence dossier
                      <HelpIcon
                        helpKey="reference_dossier"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, reference_dossier: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.reference_dossier}
                      onFocus={() =>
                        focusFieldHelp("reference_dossier", (v) =>
                          updateActive((p) => ({ ...p, reference_dossier: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, reference_dossier: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                    />
                  </div>

                  {/* Statut dossier */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Statut du dossier
                      <HelpIcon helpKey="statut_dossier" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <select
                      value={active.statut_dossier}
                      onFocus={() => focusFieldHelp("statut_dossier")}
                      onChange={(e) =>
                        updateActive((p) => ({
                          ...p,
                          statut_dossier: e.target.value as PapripactDossier["statut_dossier"],
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold"
                    >
                      {DOSSIER_STATUTS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Exercice */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Exercice (Année)
                      <HelpIcon
                        helpKey="exercice_annee"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, exercice_annee: Number(v) || 2027 }))
                        }
                      />
                    </label>
                    <input
                      type="number"
                      min={2020}
                      max={2050}
                      value={active.exercice_annee}
                      onFocus={() => focusFieldHelp("exercice_annee")}
                      onChange={(e) =>
                        updateActive((p) => ({
                          ...p,
                          exercice_annee: Number(e.target.value) || 2027,
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                    />
                  </div>

                  {/* Raison sociale */}
                  <div className="lg:col-span-2">
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Raison sociale *
                      <HelpIcon
                        helpKey="raison_sociale"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, raison_sociale: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      required
                      value={active.raison_sociale}
                      onFocus={() =>
                        focusFieldHelp("raison_sociale", (v) =>
                          updateActive((p) => ({ ...p, raison_sociale: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, raison_sociale: e.target.value }))
                      }
                      placeholder="Ex. SAS Atelier Champagne Logistique"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-bold text-sm"
                    />
                  </div>

                  {/* SIRET 14 chiffres */}
                  <div>
                    <label className="flex items-center justify-between font-bold text-slate-600 uppercase text-[10px] mb-1">
                      <span>
                        SIRET (14 chiffres)
                        <HelpIcon
                          helpKey="siret"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) => updateActive((p) => ({ ...p, siret: v }))}
                        />
                      </span>
                      {active.siret && (
                        <span
                          className={
                            isValidSiret(active.siret) ? "text-emerald-700" : "text-red-600"
                          }
                        >
                          {isValidSiret(active.siret)
                            ? "✓ 14 chiffres"
                            : `${cleanSiret(active.siret).length}/14 chiffres`}
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      value={active.siret}
                      onFocus={() =>
                        focusFieldHelp("siret", (v) => updateActive((p) => ({ ...p, siret: v })))
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, siret: e.target.value }))
                      }
                      placeholder="812 345 678 00024"
                      className={`w-full px-3 py-2 border rounded-lg font-mono ${
                        active.siret && !isValidSiret(active.siret)
                          ? "border-red-400 bg-red-50/40"
                          : "border-slate-300"
                      }`}
                    />
                  </div>

                  {/* Site / Établissement */}
                  <div className="lg:col-span-2">
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Établissement / Adresse du site
                      <HelpIcon
                        helpKey="etablissement_site"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, etablissement_site: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.etablissement_site}
                      onFocus={() =>
                        focusFieldHelp("etablissement_site", (v) =>
                          updateActive((p) => ({ ...p, etablissement_site: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, etablissement_site: e.target.value }))
                      }
                      placeholder="Adresse complète du site couvert"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Effectif moyen annuel */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Effectif moyen annuel
                      <HelpIcon
                        helpKey="effectif_moyen_annuel"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({
                            ...p,
                            effectif_moyen_annuel: Number(v) || 65,
                          }))
                        }
                      />
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={active.effectif_moyen_annuel}
                      onFocus={() =>
                        focusFieldHelp("effectif_moyen_annuel", (v) =>
                          updateActive((p) => ({
                            ...p,
                            effectif_moyen_annuel: Number(v) || 65,
                          }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({
                          ...p,
                          effectif_moyen_annuel: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                    />
                  </div>

                  {/* DUERP version & date */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Version DUERP source
                      <HelpIcon
                        helpKey="duerp_version"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, duerp_version: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.duerp_version}
                      onFocus={() =>
                        focusFieldHelp("duerp_version", (v) =>
                          updateActive((p) => ({ ...p, duerp_version: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, duerp_version: e.target.value }))
                      }
                      placeholder="Ex. Version 4.2"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Date MAJ DUERP source
                      <HelpIcon
                        helpKey="duerp_date_maj"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, duerp_date_maj: v }))
                        }
                      />
                    </label>
                    <input
                      type="date"
                      value={active.duerp_date_maj}
                      onFocus={() => focusFieldHelp("duerp_date_maj")}
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, duerp_date_maj: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Subventions CARSAT / FIPU */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Subventions CARSAT / FIPU (€ HT)
                      <HelpIcon
                        helpKey="subventions_carsat_fipu"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({
                            ...p,
                            subventions_carsat_fipu: Number(v) || 2500,
                          }))
                        }
                      />
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={50}
                      value={active.subventions_carsat_fipu}
                      onFocus={() =>
                        focusFieldHelp("subventions_carsat_fipu", (v) =>
                          updateActive((p) => ({
                            ...p,
                            subventions_carsat_fipu: Number(v) || 2500,
                          }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({
                          ...p,
                          subventions_carsat_fipu: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold text-emerald-800"
                    />
                  </div>

                  {/* Employeur */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Employeur (Responsable légal)
                      <HelpIcon
                        helpKey="employeur_nom"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, employeur_nom: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.employeur_nom}
                      onFocus={() =>
                        focusFieldHelp("employeur_nom", (v) =>
                          updateActive((p) => ({ ...p, employeur_nom: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, employeur_nom: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Fonction employeur
                      <HelpIcon
                        helpKey="employeur_fonction"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, employeur_fonction: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.employeur_fonction}
                      onFocus={() =>
                        focusFieldHelp("employeur_fonction", (v) =>
                          updateActive((p) => ({ ...p, employeur_fonction: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, employeur_fonction: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Pilote prévention */}
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Pilote / Référent prévention
                      <HelpIcon
                        helpKey="pilote_nom"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, pilote_nom: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.pilote_nom}
                      onFocus={() =>
                        focusFieldHelp("pilote_nom", (v) =>
                          updateActive((p) => ({ ...p, pilote_nom: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, pilote_nom: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Fonction du pilote
                      <HelpIcon
                        helpKey="pilote_fonction"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, pilote_fonction: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.pilote_fonction}
                      onFocus={() =>
                        focusFieldHelp("pilote_fonction", (v) =>
                          updateActive((p) => ({ ...p, pilote_fonction: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, pilote_fonction: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Intervenants associés (SPSTI, Médecin du travail, CARSAT, BLF, IPRP...)
                      <HelpIcon
                        helpKey="intervenants_associes"
                        helpMode={helpMode}
                        onOpenHelp={openHelp}
                        onInsertExample={(v) =>
                          updateActive((p) => ({ ...p, intervenants_associes: v }))
                        }
                      />
                    </label>
                    <input
                      type="text"
                      value={active.intervenants_associes}
                      onFocus={() =>
                        focusFieldHelp("intervenants_associes", (v) =>
                          updateActive((p) => ({ ...p, intervenants_associes: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, intervenants_associes: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Switch est_extrait_blf */}
                  <div className="md:col-span-2 lg:col-span-3 p-4 rounded-xl bg-[#F8F7F4] border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={active.est_extrait_blf}
                        onChange={(e) =>
                          updateActive((p) => ({ ...p, est_extrait_blf: e.target.checked }))
                        }
                        className="w-4 h-4 accent-[#0F5C45]"
                      />
                      <span>
                        <strong className="text-[#1E293B]">
                          Afficher l&apos;en-tête PDF « Extrait — Volet Organisationnel &amp; RPS à intégrer au PAPRIPACT global par l&apos;employeur »
                        </strong>
                        <HelpIcon helpKey="est_extrait_blf" helpMode={helpMode} onOpenHelp={openHelp} />
                        <span className="block text-[11px] text-slate-500 mt-0.5">
                          Activé par défaut pour sécuriser le périmètre de conseil BLF (désactiver si l&apos;entreprise consolide son programme global complet).
                        </span>
                      </span>
                    </label>
                  </div>

                  {/* Notes internes privées (EXCLUES DU PDF) */}
                  <div className="md:col-span-2 lg:col-span-3">
                    <label className="flex items-center justify-between font-bold text-amber-900 uppercase text-[10px] mb-1">
                      <span>
                        🔒 Notes internes Admin BLF (PRIVÉES — STRICTEMENT EXCLUES DU PDF CLIENT)
                        <HelpIcon
                          helpKey="notes_internes"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({ ...p, notes_internes: v }))
                          }
                        />
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                        Confidentiel Interne
                      </span>
                    </label>
                    <textarea
                      rows={3}
                      value={active.notes_internes}
                      onFocus={() =>
                        focusFieldHelp("notes_internes", (v) =>
                          updateActive((p) => ({ ...p, notes_internes: v }))
                        )
                      }
                      onChange={(e) =>
                        updateActive((p) => ({ ...p, notes_internes: e.target.value }))
                      }
                      placeholder="Mémo privé direction BLF (pistes C.O.M.E.S., contexte commercial, OETH −30 % HT) — ne sera jamais imprimé dans le PDF client."
                      className="w-full px-3 py-2 border border-amber-300 bg-amber-50/40 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                BLOC B — PROGRAMME ANNUEL DES MESURES (19 CHAMPS + DRAG & DROP)
                ============================================================ */}
            {sectionTab === "blocB" && (
              <div className="space-y-4">
                {/* Barre outils & filtres multi-critères */}
                <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                        Bloc B — Programme annuel des mesures de prévention ({filteredActions.length} / {active.actions.length})
                      </h2>
                      <p className="text-[11px] text-slate-500">
                        Glissez-déposez les lignes pour réorganiser l&apos;ordre de priorité · Cliquez sur une ligne pour éditer les 19 champs.
                      </p>
                    </div>
                    <span className="inline-flex items-center">
                      <button
                        type="button"
                        onClick={handleAddAction}
                        className="px-4 py-2 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer"
                      >
                        + Ajouter une action
                      </button>
                      <HelpIcon helpKey="btn_add_action" helpMode={helpMode} onOpenHelp={openHelp} />
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <input
                      type="text"
                      value={actSearch}
                      onChange={(e) => setActSearch(e.target.value)}
                      placeholder="Rechercher code, unité, risque, mesure, pilote, Gollac..."
                      className="flex-1 min-w-[200px] px-3 py-1.5 border border-slate-300 rounded-lg"
                    />
                    <select value={fCat} onChange={(e) => setFCat(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
                      <option value="">Toutes catégories</option>
                      {CATEGORIES_RISQUE.map((c) => <option key={c}>{c}</option>)}
                    </select>
                    <select value={fCot} onChange={(e) => setFCot(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
                      <option value="">Toutes cotations</option>
                      {COTATIONS_DUERP.map((c) => <option key={c}>{c}</option>)}
                    </select>
                    <select value={fStatut} onChange={(e) => setFStatut(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
                      <option value="">Tous statuts</option>
                      {STATUTS_ACTION.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    <select value={fPilier} onChange={(e) => setFPilier(e.target.value)} className="px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white">
                      <option value="">Tous piliers C.O.M.E.S.</option>
                      {PILIERS_COMES.map((p) => <option key={p}>{p}</option>)}
                    </select>
                    <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                      <input type="checkbox" checked={fPenibOnly} onChange={(e) => setFPenibOnly(e.target.checked)} />
                      Pénibilité L.4161-1
                    </label>
                  </div>
                </div>

                {/* ÉDITEUR COMPLET 19 CHAMPS DE L'ACTION SÉLECTIONNÉE */}
                {editingAction && (
                  <div className="bg-white border-2 border-[#1E293B] rounded-xl p-5 space-y-4 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded bg-[#1E293B] text-[#E2BA6E] font-mono text-xs font-extrabold">
                          {editingAction.code_action}
                        </span>
                        <h3 className="text-sm font-extrabold text-[#1E293B]">
                          Édition complète de la mesure (19 champs réglementaires)
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingActionId(null)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#1E293B] cursor-pointer"
                      >
                        Fermer l&apos;éditeur ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                      {/* 1. Code action */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          1. Code action
                          <HelpIcon helpKey="code_action" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <input
                          type="text"
                          value={editingAction.code_action}
                          onFocus={() => focusFieldHelp("code_action")}
                          onChange={(e) => updateActionField(editingAction.id, "code_action", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                        />
                      </div>

                      {/* 2. Catégorie */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          2. Catégorie risque
                          <HelpIcon helpKey="categorie_risque" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.categorie_risque}
                          onFocus={() => focusFieldHelp("categorie_risque")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "categorie_risque", e.target.value as CategorieRisque)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        >
                          {CATEGORIES_RISQUE.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </div>

                      {/* 4. Pilier C.O.M.E.S. */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          4. Pilier C.O.M.E.S.
                          <HelpIcon helpKey="pilier_comes" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.pilier_comes}
                          onFocus={() => focusFieldHelp("pilier_comes")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "pilier_comes", e.target.value as PilierComes)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        >
                          {PILIERS_COMES.map((p) => <option key={p}>{p}</option>)}
                        </select>
                      </div>

                      {/* 19. Origine */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          19. Origine de la demande
                          <HelpIcon helpKey="origine_demande" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.origine_demande}
                          onFocus={() => focusFieldHelp("origine_demande")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "origine_demande", e.target.value as OrigineDemande)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                        >
                          {ORIGINES_DEMANDE.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </div>

                      {/* 3. Facteurs Gollac (multi-choix) */}
                      <div className="md:col-span-2 lg:col-span-4 p-3 rounded-lg bg-[#F8F7F4] border border-slate-200">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-2">
                          3. Facteur(s) Gollac (RPS — multi-choix)
                          <HelpIcon helpKey="facteur_gollac" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {FACTEURS_GOLLAC.map((fg) => {
                            const checked = (editingAction.facteur_gollac || []).includes(fg);
                            return (
                              <button
                                key={fg}
                                type="button"
                                onClick={() => {
                                  const curr = editingAction.facteur_gollac || [];
                                  const next: FacteurGollac[] = checked
                                    ? curr.filter((x) => x !== fg)
                                    : fg === "Non applicable"
                                    ? ["Non applicable"]
                                    : [...curr.filter((x) => x !== "Non applicable"), fg];
                                  updateActionField(editingAction.id, "facteur_gollac", next);
                                }}
                                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition ${
                                  checked
                                    ? "bg-[#1E293B] text-white border-[#1E293B]"
                                    : "bg-white text-slate-700 border-slate-300 hover:border-[#0F5C45]"
                                }`}
                              >
                                {checked ? "✓ " : ""}{fg}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 5. Unité de travail */}
                      <div className="lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          5. Unité de travail (DUERP)
                          <HelpIcon
                            helpKey="unite_travail"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) => updateActionField(editingAction.id, "unite_travail", v)}
                          />
                        </label>
                        <input
                          type="text"
                          value={editingAction.unite_travail}
                          onFocus={() =>
                            focusFieldHelp("unite_travail", (v) =>
                              updateActionField(editingAction.id, "unite_travail", v)
                            )
                          }
                          onChange={(e) => updateActionField(editingAction.id, "unite_travail", e.target.value)}
                          placeholder="Ex. Encadrement & Administratif"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 7. Cotation DUERP */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          7. Cotation DUERP
                          <HelpIcon helpKey="cotation_duerp" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.cotation_duerp}
                          onFocus={() => focusFieldHelp("cotation_duerp")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "cotation_duerp", e.target.value as CotationDuerp)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-bold"
                        >
                          {COTATIONS_DUERP.map((c) => <option key={c}>{c}</option>)}
                        </select>
                      </div>

                      {/* 8. Pénibilité L.4161-1 */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          8. Pénibilité (Art. L. 4161-1)
                          <HelpIcon helpKey="facteur_penibilite_l4161" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.facteur_penibilite_l4161 ? "Oui" : "Non"}
                          onFocus={() => focusFieldHelp("facteur_penibilite_l4161")}
                          onChange={(e) =>
                            updateActionField(
                              editingAction.id,
                              "facteur_penibilite_l4161",
                              e.target.value === "Oui"
                            )
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold"
                        >
                          <option value="Non">Non (hors pénibilité L.4161-1)</option>
                          <option value="Oui">Oui — Facteur pénibilité L.4161-1</option>
                        </select>
                      </div>

                      {/* 6. Risque identifié */}
                      <div className="md:col-span-2 lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          6. Risque identifié dans le DUERP
                          <HelpIcon
                            helpKey="risque_identifie"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) => updateActionField(editingAction.id, "risque_identifie", v)}
                          />
                        </label>
                        <textarea
                          rows={2}
                          value={editingAction.risque_identifie}
                          onFocus={() =>
                            focusFieldHelp("risque_identifie", (v) =>
                              updateActionField(editingAction.id, "risque_identifie", v)
                            )
                          }
                          onChange={(e) => updateActionField(editingAction.id, "risque_identifie", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 9. Mesure de prévention */}
                      <div className="md:col-span-2 lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          9. Mesure de prévention détaillée *
                          <HelpIcon
                            helpKey="mesure_prevention"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) => updateActionField(editingAction.id, "mesure_prevention", v)}
                          />
                        </label>
                        <textarea
                          rows={2}
                          value={editingAction.mesure_prevention}
                          onFocus={() =>
                            focusFieldHelp("mesure_prevention", (v) =>
                              updateActionField(editingAction.id, "mesure_prevention", v)
                            )
                          }
                          onChange={(e) => updateActionField(editingAction.id, "mesure_prevention", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 10. Conditions d'exécution */}
                      <div className="md:col-span-2 lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          10. Conditions d&apos;exécution (obligatoire L. 4121-3-1)
                          <HelpIcon
                            helpKey="conditions_execution"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "conditions_execution", v)
                            }
                          />
                        </label>
                        <textarea
                          rows={2}
                          value={editingAction.conditions_execution}
                          onFocus={() =>
                            focusFieldHelp("conditions_execution", (v) =>
                              updateActionField(editingAction.id, "conditions_execution", v)
                            )
                          }
                          onChange={(e) =>
                            updateActionField(editingAction.id, "conditions_execution", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 11. Ressources mobilisées */}
                      <div className="md:col-span-2 lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          11. Ressources mobilisées (obligatoire L. 4121-3-1)
                          <HelpIcon
                            helpKey="ressources_mobilisees"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "ressources_mobilisees", v)
                            }
                          />
                        </label>
                        <textarea
                          rows={2}
                          value={editingAction.ressources_mobilisees}
                          onFocus={() =>
                            focusFieldHelp("ressources_mobilisees", (v) =>
                              updateActionField(editingAction.id, "ressources_mobilisees", v)
                            )
                          }
                          onChange={(e) =>
                            updateActionField(editingAction.id, "ressources_mobilisees", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 12, 13, 14 : Heures & Budgets */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          12. Heures internes (h)
                          <HelpIcon
                            helpKey="heures_internes"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "heures_internes", Number(v) || 0)
                            }
                          />
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={0.5}
                          value={editingAction.heures_internes}
                          onFocus={() => focusFieldHelp("heures_internes")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "heures_internes", Number(e.target.value) || 0)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          13. Coût estimé (€ HT)
                          <HelpIcon
                            helpKey="cout_estime_ht"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "cout_estime_ht", Number(v) || 0)
                            }
                          />
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={editingAction.cout_estime_ht}
                          onFocus={() => focusFieldHelp("cout_estime_ht")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "cout_estime_ht", Number(e.target.value) || 0)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          14. Coût réalisé (€ HT)
                          <HelpIcon
                            helpKey="cout_realise_ht"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "cout_realise_ht", Number(v) || 0)
                            }
                          />
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={editingAction.cout_realise_ht}
                          onFocus={() => focusFieldHelp("cout_realise_ht")}
                          onChange={(e) =>
                            updateActionField(editingAction.id, "cout_realise_ht", Number(e.target.value) || 0)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono font-bold text-[#A67C52]"
                        />
                      </div>

                      {/* 18. Statut */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          18. Statut d&apos;avancement
                          <HelpIcon helpKey="statut_action" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={editingAction.statut_action}
                          onFocus={() => focusFieldHelp("statut_action")}
                          onChange={(e) =>
                            updateActionField(
                              editingAction.id,
                              "statut_action",
                              e.target.value as StatutAction
                            )
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-bold"
                        >
                          {STATUTS_ACTION.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>

                      {/* 15. Indicateurs de résultat */}
                      <div className="md:col-span-2 lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          15. Indicateurs de résultat chiffrés (obligatoire L. 4121-3-1)
                          <HelpIcon
                            helpKey="indicateurs_resultat"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) =>
                              updateActionField(editingAction.id, "indicateurs_resultat", v)
                            }
                          />
                        </label>
                        <input
                          type="text"
                          value={editingAction.indicateurs_resultat}
                          onFocus={() =>
                            focusFieldHelp("indicateurs_resultat", (v) =>
                              updateActionField(editingAction.id, "indicateurs_resultat", v)
                            )
                          }
                          onChange={(e) =>
                            updateActionField(editingAction.id, "indicateurs_resultat", e.target.value)
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 16. Pilote action */}
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          16. Pilote de l&apos;action
                          <HelpIcon
                            helpKey="pilote_action"
                            helpMode={helpMode}
                            onOpenHelp={openHelp}
                            onInsertExample={(v) => updateActionField(editingAction.id, "pilote_action", v)}
                          />
                        </label>
                        <input
                          type="text"
                          value={editingAction.pilote_action}
                          onFocus={() =>
                            focusFieldHelp("pilote_action", (v) =>
                              updateActionField(editingAction.id, "pilote_action", v)
                            )
                          }
                          onChange={(e) => updateActionField(editingAction.id, "pilote_action", e.target.value)}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                      </div>

                      {/* 17. Dates début / échéance */}
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            17a. Début
                            <HelpIcon
                              helpKey="date_debut"
                              helpMode={helpMode}
                              onOpenHelp={openHelp}
                              onInsertExample={(v) => updateActionField(editingAction.id, "date_debut", v)}
                            />
                          </label>
                          <input
                            type="text"
                            value={editingAction.date_debut}
                            onFocus={() =>
                              focusFieldHelp("date_debut", (v) =>
                                updateActionField(editingAction.id, "date_debut", v)
                              )
                            }
                            onChange={(e) => updateActionField(editingAction.id, "date_debut", e.target.value)}
                            placeholder="T1 2027"
                            className="w-full px-2.5 py-2 border border-slate-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            17b. Échéance
                            <HelpIcon
                              helpKey="date_echeance"
                              helpMode={helpMode}
                              onOpenHelp={openHelp}
                              onInsertExample={(v) =>
                                updateActionField(editingAction.id, "date_echeance", v)
                              }
                            />
                          </label>
                          <input
                            type="text"
                            value={editingAction.date_echeance}
                            onFocus={() =>
                              focusFieldHelp("date_echeance", (v) =>
                                updateActionField(editingAction.id, "date_echeance", v)
                              )
                            }
                            onChange={(e) => updateActionField(editingAction.id, "date_echeance", e.target.value)}
                            placeholder="T2 2027"
                            className="w-full px-2.5 py-2 border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>

                    {editingAction.statut_action === "Reporté" && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200 flex flex-wrap items-center justify-between gap-2 text-xs text-red-900">
                        <span>
                          Cette action est au statut <strong>Reporté</strong> : pensez à documenter son motif dans l&apos;annexe CSE (art. L. 2312-27).
                        </span>
                        <button
                          type="button"
                          onClick={() => createInexecutionFromAction(editingAction)}
                          className="px-3 py-1.5 rounded-lg bg-red-700 hover:bg-red-800 text-white font-bold cursor-pointer"
                        >
                          ➕ Ajouter à l&apos;annexe des inexécutions
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* TABLEAU DES ACTIONS (DRAG & DROP + HELP SUR CHAQUE EN-TÊTE) */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[1040px] text-xs">
                    <thead>
                      <tr className="bg-[#1E293B] text-white text-[10.5px] uppercase tracking-wider">
                        <th className="px-2.5 py-3 w-12">Ordre</th>
                        <th className="px-3 py-3">
                          Code &amp; Cat.
                          <HelpIcon helpKey="categorie_risque" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3">
                          Unité &amp; Risque DUERP
                          <HelpIcon helpKey="unite_travail" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3">
                          Cotation
                          <HelpIcon helpKey="cotation_duerp" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3">
                          Mesure &amp; C.O.M.E.S.
                          <HelpIcon helpKey="mesure_prevention" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3">
                          Pilote &amp; Échéance
                          <HelpIcon helpKey="date_echeance" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3 text-right">
                          Heures &amp; Budget HT
                          <HelpIcon helpKey="cout_estime_ht" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3 text-center">
                          Statut
                          <HelpIcon helpKey="statut_action" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
                        </th>
                        <th className="px-3 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredActions.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="text-center py-10 text-slate-500">
                            Aucune action ne correspond aux filtres. Cliquez sur « + Ajouter une action ».
                          </td>
                        </tr>
                      ) : (
                        filteredActions.map((act) => {
                          const realIdx = active.actions.findIndex((x) => x.id === act.id);
                          return (
                            <tr
                              key={act.id}
                              draggable
                              onDragStart={() => setDragIdx(realIdx)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => {
                                if (dragIdx !== null) {
                                  handleReorderActions(dragIdx, realIdx);
                                  setDragIdx(null);
                                }
                              }}
                              onClick={() => setEditingActionId(act.id)}
                              className={`cursor-pointer transition ${
                                editingActionId === act.id
                                  ? "bg-[#F8F7F4]"
                                  : "hover:bg-slate-50"
                              }`}
                            >
                              <td
                                className="px-2.5 py-3 align-top text-slate-400 select-none"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div className="flex flex-col items-center gap-0.5">
                                  <span title="Glisser-déposer pour réordonner" className="cursor-grab text-sm">
                                    ⋮⋮
                                  </span>
                                  <div className="flex gap-0.5">
                                    <button
                                      type="button"
                                      disabled={realIdx <= 0}
                                      onClick={() => handleReorderActions(realIdx, realIdx - 1)}
                                      className="text-[10px] px-1 hover:text-[#1E293B] disabled:opacity-25 cursor-pointer"
                                      title="Monter"
                                    >
                                      ↑
                                    </button>
                                    <button
                                      type="button"
                                      disabled={realIdx >= active.actions.length - 1}
                                      onClick={() => handleReorderActions(realIdx, realIdx + 1)}
                                      className="text-[10px] px-1 hover:text-[#1E293B] disabled:opacity-25 cursor-pointer"
                                      title="Descendre"
                                    >
                                      ↓
                                    </button>
                                  </div>
                                </div>
                              </td>
                              <td className="px-3 py-3 align-top">
                                <div className="font-mono font-extrabold text-[#1E293B]">
                                  {act.code_action}
                                </div>
                                <div className="text-[11px] text-slate-500">{act.categorie_risque}</div>
                                <div className="text-[10px] text-[#A67C52] font-semibold">
                                  {act.origine_demande}
                                </div>
                              </td>
                              <td className="px-3 py-3 align-top max-w-[220px]">
                                <div className="font-bold text-[#1E293B]">
                                  {act.unite_travail || <span className="italic text-slate-400">Unité à saisir</span>}
                                </div>
                                <div className="text-[11px] text-slate-600 line-clamp-2 mt-0.5">
                                  {act.risque_identifie || "—"}
                                </div>
                              </td>
                              <td className="px-3 py-3 align-top whitespace-nowrap">
                                <span
                                  className={`inline-block px-2 py-0.5 rounded border text-[10.5px] font-bold ${cotationBadgeClass(
                                    act.cotation_duerp
                                  )}`}
                                >
                                  {act.cotation_duerp}
                                </span>
                                {act.facteur_penibilite_l4161 && (
                                  <div className="text-[10px] font-bold text-orange-800 mt-1">
                                    ⚠️ Pénib. L.4161
                                  </div>
                                )}
                              </td>
                              <td className="px-3 py-3 align-top max-w-[270px]">
                                <div className="font-semibold text-[#1E293B] line-clamp-2">
                                  {act.mesure_prevention || (
                                    <span className="italic text-slate-400">Cliquer pour renseigner…</span>
                                  )}
                                </div>
                                <div className="text-[10.5px] text-[#0F5C45] font-semibold mt-0.5">
                                  {act.pilier_comes}
                                  {act.facteur_gollac?.length > 0 &&
                                  act.facteur_gollac[0] !== "Non applicable"
                                    ? ` · ${act.facteur_gollac[0]}`
                                    : ""}
                                </div>
                              </td>
                              <td className="px-3 py-3 align-top whitespace-nowrap">
                                <div className="font-semibold text-[#1E293B]">
                                  {act.pilote_action || "—"}
                                </div>
                                <div className="text-[11px] text-slate-500">
                                  {act.date_debut || "—"} → {act.date_echeance || "—"}
                                </div>
                              </td>
                              <td className="px-3 py-3 align-top text-right whitespace-nowrap font-mono">
                                <div className="text-[11px] text-slate-500">
                                  {String(act.heures_internes || 0).replace(".", ",")} h
                                </div>
                                <div className="font-bold text-[#1E293B]">
                                  {fmtEuro(act.cout_estime_ht)}
                                </div>
                                <div className="text-[11px] text-[#A67C52]">
                                  Réal. {fmtEuro(act.cout_realise_ht)}
                                </div>
                              </td>
                              <td
                                className="px-3 py-3 align-top text-center"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <select
                                  value={act.statut_action}
                                  onChange={(e) =>
                                    updateActionField(
                                      act.id,
                                      "statut_action",
                                      e.target.value as StatutAction
                                    )
                                  }
                                  className={`px-2 py-1 rounded border text-[11px] font-bold cursor-pointer ${statutBadgeClass(
                                    act.statut_action
                                  )}`}
                                >
                                  {STATUTS_ACTION.map((s) => <option key={s}>{s}</option>)}
                                </select>
                              </td>
                              <td
                                className="px-3 py-3 align-top text-right whitespace-nowrap"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div className="inline-flex gap-1">
                                  <button
                                    type="button"
                                    onClick={() => setEditingActionId(act.id)}
                                    className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 font-bold text-[#1E293B] cursor-pointer"
                                    title="Éditer tous les champs"
                                  >
                                    ✏️
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDuplicateAction(act)}
                                    className="px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 font-bold text-[#1E293B] cursor-pointer"
                                    title="Dupliquer cette action"
                                  >
                                    📋
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteAction(act)}
                                    className="px-2 py-1 rounded border border-red-200 bg-red-50 hover:bg-red-100 font-bold text-red-700 cursor-pointer"
                                    title="Supprimer cette action"
                                  >
                                    🗑
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ============================================================
                BLOC C — CONSULTATION CSE, INEXÉCUTIONS & DIFFUSION LÉGALE
                ============================================================ */}
            {sectionTab === "blocC" && (
              <div className="space-y-5">
                {/* 1. Consultation CSE / CSSCT */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] border-b border-slate-200 pb-2">
                    1. Consultation annuelle du CSE / CSSCT (Art. L. 2312-27)
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Date transmission CSE
                        <HelpIcon
                          helpKey="date_transmission_cse"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, date_transmission_cse: v },
                            }))
                          }
                        />
                      </label>
                      <input
                        type="date"
                        value={active.cse.date_transmission_cse}
                        onFocus={() => focusFieldHelp("date_transmission_cse")}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, date_transmission_cse: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Date réunion CSE
                        <HelpIcon
                          helpKey="date_reunion_cse"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, date_reunion_cse: v },
                            }))
                          }
                        />
                      </label>
                      <input
                        type="date"
                        value={active.cse.date_reunion_cse}
                        onFocus={() => focusFieldHelp("date_reunion_cse")}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, date_reunion_cse: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Référence PV CSE (Marchés publics)
                        <HelpIcon
                          helpKey="reference_pv_cse"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, reference_pv_cse: v },
                            }))
                          }
                        />
                      </label>
                      <input
                        type="text"
                        value={active.cse.reference_pv_cse}
                        onFocus={() =>
                          focusFieldHelp("reference_pv_cse", (v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, reference_pv_cse: v },
                            }))
                          )
                        }
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, reference_pv_cse: e.target.value },
                          }))
                        }
                        placeholder="PV-CSE-2027-02 du 18/02/2027"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Avis du CSE
                        <HelpIcon helpKey="avis_cse" helpMode={helpMode} onOpenHelp={openHelp} />
                      </label>
                      <select
                        value={active.cse.avis_cse}
                        onFocus={() => focusFieldHelp("avis_cse")}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: {
                              ...p.cse,
                              avis_cse: e.target.value as PapripactDossier["cse"]["avis_cse"],
                            },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-bold"
                      >
                        {AVIS_CSE_LIST.map((a) => <option key={a}>{a}</option>)}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Ordre de priorité demandé par les élus
                        <HelpIcon
                          helpKey="ordre_priorite_cse"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, ordre_priorite_cse: v },
                            }))
                          }
                        />
                      </label>
                      <textarea
                        rows={2}
                        value={active.cse.ordre_priorite_cse}
                        onFocus={() =>
                          focusFieldHelp("ordre_priorite_cse", (v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, ordre_priorite_cse: v },
                            }))
                          )
                        }
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, ordre_priorite_cse: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Mesures supplémentaires demandées par le CSE
                        <HelpIcon
                          helpKey="mesures_supplementaires_cse"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, mesures_supplementaires_cse: v },
                            }))
                          }
                        />
                      </label>
                      <textarea
                        rows={2}
                        value={active.cse.mesures_supplementaires_cse}
                        onFocus={() =>
                          focusFieldHelp("mesures_supplementaires_cse", (v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, mesures_supplementaires_cse: v },
                            }))
                          )
                        }
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, mesures_supplementaires_cse: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Annexe obligatoire des mesures non réalisées */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                      2. Annexe obligatoire des mesures non réalisées (Art. L. 2312-27 al. 3)
                      <HelpIcon helpKey="motif_non_execution" helpMode={helpMode} onOpenHelp={openHelp} />
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        const entry: PapripactInexecution = {
                          id: `inex-${Date.now()}`,
                          ref_action: "",
                          origine: "Employeur",
                          intitule_mesure: "",
                          motif_non_execution: "",
                          decision: "Reportée en N+1",
                          nouvelle_echeance: `T1 ${Number(active.exercice_annee) + 1}`,
                        };
                        updateActive((p) => ({
                          ...p,
                          inexecutions: [...p.inexecutions, entry],
                        }));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1E293B] text-white text-xs font-bold cursor-pointer"
                    >
                      + Ajouter une mesure inexécutée
                    </button>
                  </div>

                  {active.inexecutions.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">
                      Aucune mesure inexécutée consignée à date (le PDF affichera la mention réglementaire « Aucune mesure inexécutée à justifier à date »).
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {active.inexecutions.map((inex) => (
                        <div
                          key={inex.id}
                          className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs items-start"
                        >
                          <div className="md:col-span-2 space-y-2">
                            <input
                              type="text"
                              value={inex.ref_action}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id ? { ...x, ref_action: e.target.value } : x
                                  ),
                                }))
                              }
                              placeholder="ACT-03"
                              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white font-mono font-bold"
                            />
                            <select
                              value={inex.origine}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id
                                      ? {
                                          ...x,
                                          origine: e.target.value as PapripactInexecution["origine"],
                                        }
                                      : x
                                  ),
                                }))
                              }
                              className="w-full px-2 py-1.5 border border-slate-300 rounded bg-white"
                            >
                              <option>Employeur</option>
                              <option>CSE</option>
                              <option>SPSTI</option>
                              <option>Inspection du travail</option>
                            </select>
                          </div>

                          <div className="md:col-span-3">
                            <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                              Intitulé mesure
                            </label>
                            <textarea
                              rows={2}
                              value={inex.intitule_mesure}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id ? { ...x, intitule_mesure: e.target.value } : x
                                  ),
                                }))
                              }
                              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white"
                            />
                          </div>

                          <div className="md:col-span-4">
                            <label className="block text-[10px] font-bold uppercase text-red-700 mb-1">
                              Motif de non-exécution (Obligatoire) *
                            </label>
                            <textarea
                              rows={2}
                              value={inex.motif_non_execution}
                              onFocus={() =>
                                focusFieldHelp("motif_non_execution", (v) =>
                                  updateActive((p) => ({
                                    ...p,
                                    inexecutions: p.inexecutions.map((x) =>
                                      x.id === inex.id ? { ...x, motif_non_execution: v } : x
                                    ),
                                  }))
                                )
                              }
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id
                                      ? { ...x, motif_non_execution: e.target.value }
                                      : x
                                  ),
                                }))
                              }
                              placeholder="Ex. Retard fournisseur, arbitrage budgétaire validé en CSE..."
                              className="w-full px-2.5 py-1.5 border border-red-300 rounded bg-white"
                            />
                          </div>

                          <div className="md:col-span-2 space-y-2">
                            <select
                              value={inex.decision}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id
                                      ? {
                                          ...x,
                                          decision: e.target.value as PapripactInexecution["decision"],
                                        }
                                      : x
                                  ),
                                }))
                              }
                              className="w-full px-2 py-1.5 border border-slate-300 rounded bg-white font-semibold"
                            >
                              {DECISIONS_INEXECUTION.map((d) => <option key={d}>{d}</option>)}
                            </select>
                            <input
                              type="text"
                              value={inex.nouvelle_echeance}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.map((x) =>
                                    x.id === inex.id
                                      ? { ...x, nouvelle_echeance: e.target.value }
                                      : x
                                  ),
                                }))
                              }
                              placeholder="Nouv. échéance"
                              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white"
                            />
                          </div>

                          <div className="md:col-span-1 flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                updateActive((p) => ({
                                  ...p,
                                  inexecutions: p.inexecutions.filter((x) => x.id !== inex.id),
                                }))
                              }
                              className="px-2.5 py-1.5 rounded bg-red-100 text-red-700 font-bold cursor-pointer"
                              title="Retirer cette ligne"
                            >
                              🗑
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* 3. Checklist Diffusion légale, Archivage 40 ans & Signature */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] border-b border-slate-200 pb-2">
                    3. Checklist de diffusion légale, archivage 40 ans &amp; signature employeur
                    <HelpIcon helpKey="diffusion_archivage" helpMode={helpMode} onOpenHelp={openHelp} />
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* CSE */}
                    <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#1E293B]">Mise à disposition du CSE / CSSCT</strong>
                        <select
                          value={active.cse.diff_cse_statut}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              cse: {
                                ...p.cse,
                                diff_cse_statut: e.target.value as "À faire" | "Fait",
                              },
                            }))
                          }
                          className="px-2 py-1 rounded border border-slate-300 bg-white font-bold"
                        >
                          <option>À faire</option>
                          <option>Fait</option>
                        </select>
                      </div>
                      <input
                        type="date"
                        value={active.cse.diff_cse_date}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, diff_cse_date: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white"
                      />
                    </div>

                    {/* SPSTI */}
                    <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#1E293B]">Transmission au SPSTI / Médecin du travail</strong>
                        <select
                          value={active.cse.diff_spsti_statut}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              cse: {
                                ...p.cse,
                                diff_spsti_statut: e.target.value as "À faire" | "Fait",
                              },
                            }))
                          }
                          className="px-2 py-1 rounded border border-slate-300 bg-white font-bold"
                        >
                          <option>À faire</option>
                          <option>Fait</option>
                        </select>
                      </div>
                      <input
                        type="date"
                        value={active.cse.diff_spsti_date}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, diff_spsti_date: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white"
                      />
                    </div>

                    {/* Inspection / CARSAT */}
                    <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#1E293B]">Tenue à disposition Inspection du travail &amp; CARSAT</strong>
                        <select
                          value={active.cse.diff_inspection_statut}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              cse: {
                                ...p.cse,
                                diff_inspection_statut: e.target.value as "À faire" | "Fait",
                              },
                            }))
                          }
                          className="px-2 py-1 rounded border border-slate-300 bg-white font-bold"
                        >
                          <option>À faire</option>
                          <option>Fait</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={active.cse.diff_inspection_emplacement}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, diff_inspection_emplacement: e.target.value },
                          }))
                        }
                        placeholder="Emplacement physique / Intranet RH"
                        className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white"
                      />
                    </div>

                    {/* Archivage 40 ans */}
                    <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <strong className="text-[#1E293B]">Archivage annexé au DUERP (40 ans)</strong>
                        <select
                          value={active.cse.archivage_40ans_statut}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              cse: {
                                ...p.cse,
                                archivage_40ans_statut: e.target.value as "À faire" | "Fait",
                              },
                            }))
                          }
                          className="px-2 py-1 rounded border border-slate-300 bg-white font-bold"
                        >
                          <option>À faire</option>
                          <option>Fait</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={active.cse.archivage_40ans_ref}
                        onFocus={() =>
                          focusFieldHelp("diffusion_archivage", (v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, archivage_40ans_ref: v },
                            }))
                          )
                        }
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, archivage_40ans_ref: e.target.value },
                          }))
                        }
                        placeholder="Réf. coffre-fort numérique / archive DUERP"
                        className="w-full px-3 py-1.5 border border-slate-300 rounded bg-white"
                      />
                    </div>

                    {/* Signature officielle */}
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Lieu de signature officielle
                        <HelpIcon
                          helpKey="signature_officielle"
                          helpMode={helpMode}
                          onOpenHelp={openHelp}
                          onInsertExample={(v) =>
                            updateActive((p) => ({
                              ...p,
                              cse: { ...p.cse, signature_lieu: v },
                            }))
                          }
                        />
                      </label>
                      <input
                        type="text"
                        value={active.cse.signature_lieu}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, signature_lieu: e.target.value },
                          }))
                        }
                        placeholder="Reims"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Date de signature employeur
                      </label>
                      <input
                        type="date"
                        value={active.cse.signature_date}
                        onChange={(e) =>
                          updateActive((p) => ({
                            ...p,
                            cse: { ...p.cse, signature_date: e.target.value },
                          }))
                        }
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CLAUSE DE DÉLIMITATION JURIDIQUE OBLIGATOIRE (VISIBLE DANS L'INTERFACE & LE PDF) */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#A67C52] text-[11.5px] text-slate-600 leading-relaxed">
              <strong className="text-[#1E293B] block mb-0.5 uppercase tracking-wider text-[10.5px]">
                Délimitation juridique obligatoire (incluse automatiquement dans le PDF &amp; XML)
              </strong>
              {CLAUSE_PERIMETRE_BLF}
            </div>
          </>
        )}
      </div>

      {/* PANNEAU LATÉRAL DROIT D'AIDE CONTEXTUELLE & GLOSSAIRE */}
      <PapripactHelpDrawer
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        activeHelpKey={activeHelpKey}
        onSelectHelpKey={(k) => {
          setActiveHelpKey(k);
          setActiveInsertCb(null);
        }}
        activeInsertCallback={activeInsertCb}
        onLoadDemo={handleLoadDemo}
      />

      {/* TOAST */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white border-l-4 ${
            toast.tone === "ok"
              ? "bg-[#1E293B] border-emerald-400"
              : "bg-red-900 border-red-400"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
