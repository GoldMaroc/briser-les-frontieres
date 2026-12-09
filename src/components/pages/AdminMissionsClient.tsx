"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CHANTIER_STATUTS,
  CLAUSE_CONFIDENTIALITE_ATELIER,
  CLAUSE_PERIMETRE_BLF,
  RAPPORT_LIFECYCLES,
  SCORE24_AXES_META,
  VOLET_HORS_CHAMP_OPTIONS,
  buildMissionExportFilename,
  computeAssiduiteIndividuelle,
  computeBilanImpactMetrics,
  computeDiagnosticMetrics,
  computeFeuilleRouteMetrics,
  createEmptyAccompagnement,
  createEmptyAtelier,
  createEmptyDiagnostic,
  getSelectedNotePapripactActions,
  isValidSiret,
  type AtelierActionStatut,
  type BlfDiagnosticScore24,
  type BlfMissionDossier,
  type ChantierStatut,
  type RapportLifecycle,
  type TypeMesureScore24,
  type VoletHorsChampOption,
} from "@/lib/blfMissionTypes";
import type { MissionReportType } from "@/lib/blfMissionExports";
import {
  FACTEURS_GOLLAC,
  PILIERS_COMES,
  type FacteurGollac,
  type PapripactDossier,
  type PilierComes,
} from "@/lib/papripactTypes";
import BlfHelpDrawer, { BlfHelpIcon } from "./BlfHelpDrawer";

type HubTab = "m1" | "m2" | "m3" | "m4" | "m5" | "m6";

interface AdminMissionsClientProps {
  embedded?: boolean;
  onOpenPapripact?: () => void;
}

function fmtEuro(n: number): string {
  const r = Math.round((Number(n) || 0) * 100) / 100;
  return r.toFixed(r % 1 === 0 ? 0 : 2).replace(/\B(?=(\d{3})+(?!\d))/g, " ").replace(".", ",") + " €";
}

export default function AdminMissionsClient({
  embedded = false,
  onOpenPapripact,
}: AdminMissionsClientProps) {
  const [authStatus, setAuthStatus] = useState<"loading" | "ok" | "unauth">("loading");
  const [missions, setMissions] = useState<BlfMissionDossier[]>([]);
  const [papripacts, setPapripacts] = useState<PapripactDossier[]>([]);
  const [active, setActive] = useState<BlfMissionDossier | null>(null);
  const [hubTab, setHubTab] = useState<HubTab>("m1");
  const [editClientOpen, setEditClientOpen] = useState(false);

  // Sous-sélections multi-éléments
  const [activeDiagId, setActiveDiagId] = useState<string>("");
  const [activeAtelierId, setActiveAtelierId] = useState<string>("");
  const [activeIndId, setActiveIndId] = useState<string>("");

  // Modal Dossier Complet PDF compilé
  const [compileModalOpen, setCompileModalOpen] = useState(false);
  const [compiledSections, setCompiledSections] = useState<string[]>([
    "diagnostic",
    "note_papripact",
    "feuille_route",
    "atelier",
    "individuel",
    "bilan_impact",
  ]);

  // Aide interactive ON/OFF + Drawer
  const [helpMode, setHelpMode] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [activeHelpKey, setActiveHelpKey] = useState<string | null>("ent_raison_sociale");
  const [activeInsertCb, setActiveInsertCb] = useState<((v: string) => void) | null>(null);

  // États UI & autosave
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [lastAutosave, setLastAutosave] = useState("");
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "err" } | null>(null);
  const dirtyRef = useRef(false);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string, tone: "ok" | "err" = "ok") => {
    setToast({ msg, tone });
    setTimeout(() => setToast(null), 4200);
  }, []);

  const openHelp = useCallback((key: string, insertCb?: (v: string) => void) => {
    setActiveHelpKey(key);
    setActiveInsertCb(() => (insertCb ? insertCb : null));
    setHelpOpen(true);
  }, []);

  const focusHelp = useCallback(
    (key: string, insertCb?: (v: string) => void) => {
      if (helpMode) openHelp(key, insertCb);
    },
    [helpMode, openHelp]
  );

  const syncSubIds = useCallback((m: BlfMissionDossier | null) => {
    if (!m) return;
    setActiveDiagId((prev) =>
      m.diagnostics.some((d) => d.id === prev) ? prev : m.diagnostics[0]?.id || ""
    );
    setActiveAtelierId((prev) =>
      m.ateliers.some((a) => a.id === prev) ? prev : m.ateliers[0]?.id || ""
    );
    setActiveIndId((prev) =>
      m.accompagnements.some((a) => a.id === prev) ? prev : m.accompagnements[0]?.id || ""
    );
  }, []);

  const loadAll = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/missions", { cache: "no-store" });
      if (res.status === 401) {
        setAuthStatus("unauth");
        return;
      }
      const json = await res.json();
      if (json.success) {
        setMissions(json.missions || []);
        setPapripacts(json.papripactDossiers || []);
        setAuthStatus("ok");
        if (json.missions?.length > 0) {
          setActive((prev) => {
            const next =
              (prev && json.missions.find((x: BlfMissionDossier) => x.id === prev.id)) ||
              json.missions[0];
            syncSubIds(next);
            return next;
          });
        }
      } else {
        setAuthStatus("unauth");
      }
    } catch {
      setAuthStatus("unauth");
    }
  }, [syncSubIds]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const linkedPapripact = useMemo(() => {
    if (!active) return null;
    return (
      papripacts.find((p) => p.id === active.entreprise.papripact_dossier_id) ||
      papripacts.find(
        (p) =>
          p.raison_sociale.toLowerCase() === active.entreprise.raison_sociale.toLowerCase()
      ) ||
      null
    );
  }, [active, papripacts]);

  // Update local + debounced autosave + auto-sync entreprise -> PAPRIPACT
  const updateActive = useCallback(
    (updater: (prev: BlfMissionDossier) => BlfMissionDossier) => {
      setActive((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        dirtyRef.current = true;
        if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
        autosaveTimer.current = setTimeout(async () => {
          if (!dirtyRef.current) return;
          try {
            const res = await fetch(`/api/admin/missions/${encodeURIComponent(next.id)}`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ mission: next, autosave: true }),
            });
            if (res.ok) {
              const json = await res.json();
              dirtyRef.current = false;
              if (json.missions) setMissions(json.missions);
              if (json.papripactDossiers) setPapripacts(json.papripactDossiers);
              setLastAutosave(
                new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
              );
            }
          } catch {
            // silent retry on manual save
          }
        }, 1800);
        return next;
      });
    },
    []
  );

  // Actions globales
  const handleCreateMission = async () => {
    const name = prompt("Raison sociale de la nouvelle entreprise cliente :", "");
    if (name === null) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/missions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entreprise: { raison_sociale: name.trim() || "Nouvelle Entreprise" } }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setMissions(json.missions);
      setPapripacts(json.papripactDossiers);
      setActive(json.mission);
      syncSubIds(json.mission);
      setEditClientOpen(true);
      showToast(`Nouvelle mission créée pour ${json.mission.entreprise.raison_sociale}.`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur de création.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleLoadFullDemo = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/missions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "create_full_demo" }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setMissions(json.missions);
      setPapripacts(json.papripactDossiers);
      setActive(json.mission);
      syncSubIds(json.mission);
      showToast("Dossier démo complet chargé : SAS Champagne Logistique & Distribution (6 rapports + PAPRIPACT) !");
    } catch {
      showToast("Erreur lors du chargement de la démonstration.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleManualSave = async () => {
    if (!active) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/missions/${encodeURIComponent(active.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mission: active, autosave: false }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      dirtyRef.current = false;
      setMissions(json.missions);
      setPapripacts(json.papripactDossiers);
      setActive(json.mission);
      setLastAutosave(new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
      showToast(`Dossier enregistré (v${json.mission.version}) et synchronisé avec PAPRIPACT.`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur de sauvegarde.", "err");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMission = async () => {
    if (!active) return;
    if (!confirm(`Supprimer définitivement la mission « ${active.entreprise.raison_sociale} » ?`)) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/missions/${encodeURIComponent(active.id)}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setMissions(json.missions);
      const next = json.missions[0] || null;
      setActive(next);
      syncSubIds(next);
      showToast("Mission supprimée.");
    } catch {
      showToast("Erreur lors de la suppression.", "err");
    } finally {
      setSaving(false);
    }
  };

  // Passerelle 1-clic Score 24 -> C.O.M.E.S. & PAPRIPACT
  const handleTransferToComesAndPapripact = async (diagId: string) => {
    if (!active) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/missions/${encodeURIComponent(active.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "transfer_to_comes_papripact",
          mission: active,
          diagnosticId: diagId,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setMissions(json.missions);
      setPapripacts(json.papripactDossiers);
      setActive(json.mission);
      showToast(
        `Transfert réussi : +${json.createdChantiers} chantier(s) C.O.M.E.S. et +${json.createdPapripactActions} action(s) RPS PAPRIPACT créés sans ressaisie !`
      );
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur de transfert.", "err");
    } finally {
      setSaving(false);
    }
  };

  // Export unifié (PDF / XLSX / CSV / XML)
  const handleExport = async (
    report: MissionReportType,
    format: "pdf" | "xlsx" | "csv" | "xml",
    itemId?: string,
    sections?: string[]
  ) => {
    if (!active) return;
    setExporting(`${report}-${format}`);
    try {
      const res = await fetch(
        `/api/admin/missions/${encodeURIComponent(active.id)}/export?report=${report}&format=${format}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mission: active, itemId, compiledSections: sections }),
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
      const prefixMap: Record<MissionReportType, string> = {
        diagnostic: "Diagnostic_Score24",
        note_papripact: "Note_DUERP_PAPRIPACT",
        feuille_route: "Feuille_Route_COMES",
        atelier: "CR_Atelier",
        individuel_rh: "Synthese_Individuelle_RH",
        individuel_brouillon: "Brouillon_Relecture_Salarie",
        bilan_impact: "Bilan_Impact_6mois",
        dossier_complet: format === "xlsx" ? "Classeur_Mission" : "Dossier_Complet_Mission",
      };
      a.download = buildMissionExportFilename(
        prefixMap[report],
        active.entreprise.raison_sociale,
        active.entreprise.exercice_annee,
        format
      );
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(`Export téléchargé : ${a.download}`);
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Erreur d'export.", "err");
    } finally {
      setExporting(null);
    }
  };

  // Module 2 : Copier le tableau prêt pour Excel / Word
  const handleCopyNoteTableForOffice = async () => {
    if (!active) return;
    const actions = getSelectedNotePapripactActions(active, linkedPapripact);
    const headers = ["Code", "Unité de travail", "Risque DUERP", "Cotation", "Pilier C.O.M.E.S.", "Mesure de prévention", "Heures int.", "Coût estimé HT", "Indicateurs de résultat", "Pilote", "Échéance"];
    const tsv = [
      headers.join("\t"),
      ...actions.map((a) =>
        [a.code_action, a.unite_travail, a.risque_identifie, a.cotation_duerp, a.pilier_comes, a.mesure_prevention, `${a.heures_internes} h`, `${a.cout_estime_ht} €`, a.indicateurs_resultat, a.pilote_action, a.date_echeance]
          .map((v) => String(v ?? "").replace(/\t|\r?\n/g, " "))
          .join("\t")
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(tsv);
      showToast("Tableau RPS copié (format TSV prêt à coller directement dans Excel ou Word) !");
    } catch {
      showToast("Copie presse-papiers bloquée par le navigateur — utilisez l'export Excel/CSV.", "err");
    }
  };

  const activeDiag = useMemo(
    () => active?.diagnostics.find((d) => d.id === activeDiagId) || active?.diagnostics[0] || null,
    [active, activeDiagId]
  );
  const activeDiagMetrics = useMemo(
    () => (activeDiag ? computeDiagnosticMetrics(activeDiag) : null),
    [activeDiag]
  );
  const activeAtelier = useMemo(
    () => active?.ateliers.find((a) => a.id === activeAtelierId) || active?.ateliers[0] || null,
    [active, activeAtelierId]
  );
  const activeInd = useMemo(
    () => active?.accompagnements.find((a) => a.id === activeIndId) || active?.accompagnements[0] || null,
    [active, activeIndId]
  );
  const frMetrics = useMemo(
    () => (active ? computeFeuilleRouteMetrics(active.feuille_route) : null),
    [active]
  );
  const bilanMetrics = useMemo(
    () => (active ? computeBilanImpactMetrics(active, linkedPapripact) : null),
    [active, linkedPapripact]
  );
  const noteActions = useMemo(
    () => (active ? getSelectedNotePapripactActions(active, linkedPapripact) : []),
    [active, linkedPapripact]
  );

  if (authStatus === "loading") {
    return (
      <div className="p-10 bg-[#F8F7F4] rounded-xl text-center text-sm font-semibold text-[#1E293B]">
        Chargement de la Suite Missions &amp; Rapports B2B…
      </div>
    );
  }
  if (authStatus === "unauth") {
    return (
      <div className="min-h-[60vh] bg-[#1E293B] text-white flex items-center justify-center p-6 rounded-xl">
        <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-2xl p-8 text-center space-y-5">
          <div className="text-3xl">🔒</div>
          <h1 className="text-xl font-extrabold">Suite Rapports Entreprises BLF — Privée 2FA</h1>
          <Link href="/admin" className="inline-flex px-6 py-3 rounded-full bg-[#0F5C45] text-white text-sm font-bold">
            Se connecter à l&apos;espace Admin (2FA) →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={embedded ? "bg-[#F8F7F4] text-[#1E293B] rounded-lg border border-slate-300 shadow-sm relative" : "min-h-screen bg-[#F8F7F4] text-[#1E293B] relative"}>
      {/* EN-TÊTE HUB MISSIONS & RAPPORTS B2B */}
      <header className="bg-[#1E293B] text-white border-b-4 border-[#A67C52] px-5 py-4 rounded-t-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold tracking-[0.1em] uppercase text-sm sm:text-base">
                📁 MISSIONS &amp; RAPPORTS B2B — HUB DOSSIER CLIENT (6 MODULES)
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0F5C45]/50 border border-emerald-400/50 text-emerald-200">
                Score 24 · C.O.M.E.S. · ROI +6 mois
              </span>
              {lastAutosave && (
                <span className="text-[10.5px] text-slate-300 font-mono">· Sauvé à {lastAutosave}</span>
              )}
            </div>
            <p className="text-xs text-slate-300 mt-0.5">
              Fiche client unique synchronisée · Verrou déontologique RGPD Module 5 · Dossier PDF compilé &amp; Classeur Excel
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-lg px-2.5 py-1.5">
              <button
                type="button"
                role="switch"
                aria-checked={helpMode}
                onClick={() => setHelpMode((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer"
              >
                <span className={`w-8 h-4 rounded-full relative transition ${helpMode ? "bg-[#A67C52]" : "bg-slate-600"}`}>
                  <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${helpMode ? "left-4.5" : "left-0.5"}`} />
                </span>
                <span className={helpMode ? "text-[#E2BA6E]" : "text-slate-200"}>
                  Mode Aide {helpMode ? "ON" : "OFF"}
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setHelpOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-[#A67C52] hover:bg-[#8d6741] text-white text-xs font-bold cursor-pointer"
            >
              ❓ Aide &amp; Exemples
            </button>
            {!embedded && (
              <Link href="/admin" className="px-3 py-1.5 rounded-lg border border-white/25 hover:bg-white/10 text-slate-200 text-xs font-semibold">
                ← Admin
              </Link>
            )}
          </div>
        </div>

        {/* SÉLECTEUR MISSION + ACTIONS + EXPORTS CONSOLIDÉS */}
        <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Choisir un dossier mission client"
              value={active?.id || ""}
              onChange={(e) => {
                const found = missions.find((m) => m.id === e.target.value);
                if (found) {
                  setActive(found);
                  syncSubIds(found);
                }
              }}
              className="px-3 py-2 rounded-lg bg-white text-[#1E293B] text-xs font-bold min-w-[240px]"
            >
              {missions.length === 0 ? (
                <option value="">— Aucun dossier mission —</option>
              ) : (
                missions.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.entreprise.raison_sociale} ({m.entreprise.exercice_annee}) — v{m.version}
                  </option>
                ))
              )}
            </select>

            <button
              type="button"
              onClick={handleCreateMission}
              disabled={saving}
              className="px-3 py-2 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer"
            >
              + Nouvelle Mission
            </button>

            <span className="inline-flex items-center">
              <button
                type="button"
                onClick={handleLoadFullDemo}
                disabled={saving}
                className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-[#E2BA6E]/60 text-[#E2BA6E] text-xs font-bold cursor-pointer"
              >
                📂 Démo complète (6 rapports)
              </button>
              <BlfHelpIcon helpKey="btn_demo_suite" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
            </span>

            {active && (
              <>
                <button
                  type="button"
                  onClick={handleManualSave}
                  disabled={saving}
                  className="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  {saving ? "Synchro…" : `💾 Enregistrer (v${active.version})`}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteMission}
                  className="px-2.5 py-2 rounded-lg border border-red-400/50 text-red-200 hover:bg-red-700 text-xs font-bold cursor-pointer"
                  title="Supprimer cette mission"
                >
                  🗑
                </button>
              </>
            )}
          </div>

          {active && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setCompileModalOpen(true)}
                  className="px-3 py-2 rounded-lg bg-[#A67C52] hover:bg-[#8e6741] text-white text-xs font-extrabold cursor-pointer"
                >
                  📕 Dossier Complet PDF (Compilé)
                </button>
                <BlfHelpIcon helpKey="btn_compiled_pdf" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>

              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("dossier_complet", "xlsx")}
                  className="px-2.5 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 border border-emerald-400/40 text-white text-xs font-bold cursor-pointer"
                >
                  📊 Classeur (.xlsx)
                </button>
                <BlfHelpIcon helpKey="btn_consolidated_xlsx" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>

              <span className="inline-flex items-center">
                <button
                  type="button"
                  disabled={Boolean(exporting)}
                  onClick={() => handleExport("dossier_complet", "xml")}
                  className="px-2.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-semibold cursor-pointer"
                >
                  🗂️ XML 40 ans
                </button>
                <BlfHelpIcon helpKey="btn_mission_xml" helpMode={helpMode} onOpenHelp={openHelp} darkBg />
              </span>
            </div>
          )}
        </div>
      </header>

      <div className="p-4 sm:p-6 space-y-5">
        {!active ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
            <div className="text-4xl">📁</div>
            <h2 className="text-xl font-extrabold text-[#1E293B]">
              Lancez la Suite « Rapports Entreprises BLF » (6 Modules)
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl mx-auto">
              Centralisez en un seul Hub client le Diagnostic Flash Score 24, la Note DUERP/PAPRIPACT, la Feuille de Route C.O.M.E.S. 90 jours, les CR d&apos;Ateliers, les Synthèses Individuelles sous verrou RGPD et le Bilan d&apos;Impact +6 mois.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleLoadFullDemo}
                className="px-5 py-2.5 rounded-xl bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer"
              >
                📂 Charger le dossier de démonstration complet (6 rapports — Champagne Logistique)
              </button>
              <button
                type="button"
                onClick={handleCreateMission}
                className="px-5 py-2.5 rounded-xl bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
              >
                + Créer une mission vierge
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* BANDEAU FICHE CLIENT UNIQUE (PARTAGÉE ENTRE LES 6 MODULES + PAPRIPACT) */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-[#1E293B] text-[#E2BA6E] font-extrabold">
                    FICHE CLIENT UNIQUE
                  </span>
                  <strong className="text-sm text-[#1E293B]">{active.entreprise.raison_sociale}</strong>
                  <span className="text-slate-500 font-mono">SIRET {active.entreprise.siret || "—"}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-[11px]">
                    {active.entreprise.effectif_moyen_annuel} sal. ·{" "}
                    {active.entreprise.effectif_moyen_annuel >= 50 ? "PAPRIPACT L.4121-3-1" : "DUERP"}
                  </span>
                  <span className="text-slate-600">
                    DRH/Pilote : <strong>{active.entreprise.pilote_nom || "—"}</strong>
                  </span>
                  <span className="text-slate-600">
                    DUERP : <strong>{active.entreprise.duerp_version || "—"}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditClientOpen((v) => !v)}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-[#F8F7F4] hover:bg-slate-100 text-xs font-bold text-[#1E293B] cursor-pointer"
                >
                  {editClientOpen ? "Masquer fiche client ▲" : "✏️ Modifier fiche client (sync 6 modules) ▼"}
                </button>
              </div>

              {editClientOpen && (
                <div className="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Raison sociale *
                      <BlfHelpIcon helpKey="ent_raison_sociale" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, raison_sociale: v } }))} />
                    </label>
                    <input type="text" value={active.entreprise.raison_sociale} onFocus={() => focusHelp("ent_raison_sociale")} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, raison_sociale: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      SIRET (14 chiffres) {active.entreprise.siret && (isValidSiret(active.entreprise.siret) ? "✓" : "⚠️")}
                      <BlfHelpIcon helpKey="ent_siret" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, siret: v } }))} />
                    </label>
                    <input type="text" value={active.entreprise.siret} onFocus={() => focusHelp("ent_siret")} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, siret: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Site / Établissement
                      <BlfHelpIcon helpKey="ent_site" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, etablissement_site: v } }))} />
                    </label>
                    <input type="text" value={active.entreprise.etablissement_site} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, etablissement_site: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Effectif moyen
                      <BlfHelpIcon helpKey="ent_effectif" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <input type="number" value={active.entreprise.effectif_moyen_annuel} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, effectif_moyen_annuel: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Exercice</label>
                    <input type="number" value={active.entreprise.exercice_annee} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, exercice_annee: Number(e.target.value) || 2027 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Version DUERP
                      <BlfHelpIcon helpKey="ent_duerp" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <input type="text" value={active.entreprise.duerp_version} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, duerp_version: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date MAJ DUERP</label>
                    <input type="date" value={active.entreprise.duerp_date_maj} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, duerp_date_maj: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      Dirigeant / Employeur
                      <BlfHelpIcon helpKey="ent_dirigeant" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <input type="text" value={active.entreprise.employeur_nom} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, employeur_nom: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Fonction Dirigeant</label>
                    <input type="text" value={active.entreprise.employeur_fonction} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, employeur_fonction: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                      DRH / Pilote prévention
                      <BlfHelpIcon helpKey="ent_pilote" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <input type="text" value={active.entreprise.pilote_nom} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, pilote_nom: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-semibold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Fonction Pilote</label>
                    <input type="text" value={active.entreprise.pilote_fonction} onChange={(e) => updateActive((p) => ({ ...p, entreprise: { ...p.entreprise, pilote_fonction: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                  </div>
                </div>
              )}
            </div>

            {/* 6 ONGLETS DU HUB DOSSIER CLIENT */}
            <div className="flex flex-wrap gap-1.5 border-b border-slate-300 pb-2">
              {[
                { id: "m1" as HubTab, label: `1 · Diagnostic Score 24 (${active.diagnostics.length})` },
                { id: "m2" as HubTab, label: `2 · Note DUERP / PAPRIPACT (${noteActions.length})` },
                { id: "m3" as HubTab, label: `3 · Feuille de Route C.O.M.E.S. (${active.feuille_route.chantiers.length})` },
                { id: "m4" as HubTab, label: `4 · Ateliers Collectifs (${active.ateliers.length})` },
                { id: "m5" as HubTab, label: `5 · Synthèse Individuelle (${active.accompagnements.length}) 🔒` },
                { id: "m6" as HubTab, label: "6 · Bilan d'Impact (+6 mois) 📈" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHubTab(t.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-extrabold cursor-pointer transition ${
                    hubTab === t.id
                      ? "bg-[#1E293B] text-white shadow-xs"
                      : "bg-white text-[#1E293B] border border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* ============================================================
                MODULE 1 : DIAGNOSTIC FLASH RPS — GRILLE SCORE 24
                ============================================================ */}
            {hubTab === "m1" && (
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={activeDiag?.id || ""}
                      onChange={(e) => setActiveDiagId(e.target.value)}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold bg-white"
                    >
                      {active.diagnostics.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.reference} · {d.type_mesure.replace(/_/g, " ")} ({computeDiagnosticMetrics(d).scoreTotal}/24)
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const type: TypeMesureScore24 = active.diagnostics.some((d) => d.type_mesure === "Initial")
                          ? "Final_6_mois"
                          : "Initial";
                        const fresh = createEmptyDiagnostic(
                          active.entreprise.exercice_annee,
                          active.diagnostics.length + 1,
                          type
                        );
                        updateActive((p) => ({
                          ...p,
                          diagnostics: [...p.diagnostics, fresh],
                          bilan_impact:
                            type === "Final_6_mois"
                              ? { ...p.bilan_impact, diagnostic_final_id: fresh.id }
                              : p.bilan_impact,
                        }));
                        setActiveDiagId(fresh.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white text-xs font-bold cursor-pointer"
                    >
                      + Nouveau diagnostic (T0 / +6 mois)
                    </button>
                  </div>

                  {activeDiag && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center">
                        <button
                          type="button"
                          onClick={() => handleTransferToComesAndPapripact(activeDiag.id)}
                          disabled={saving}
                          className="px-3 py-1.5 rounded-lg bg-[#A67C52] hover:bg-[#8d6741] text-white text-xs font-extrabold cursor-pointer"
                        >
                          🚀 Transférer vers C.O.M.E.S. &amp; PAPRIPACT
                        </button>
                        <BlfHelpIcon helpKey="m1_btn_transfer" helpMode={helpMode} onOpenHelp={openHelp} />
                      </span>
                      <button type="button" onClick={() => handleExport("diagnostic", "pdf", activeDiag.id)} className="px-2.5 py-1.5 rounded-lg bg-[#1E293B] text-white text-xs font-bold cursor-pointer">📄 PDF</button>
                      <button type="button" onClick={() => handleExport("diagnostic", "xlsx", activeDiag.id)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer">📊 XLSX</button>
                      <button type="button" onClick={() => handleExport("diagnostic", "csv", activeDiag.id)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer">📋 CSV</button>
                      <button type="button" onClick={() => handleExport("diagnostic", "xml", activeDiag.id)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold cursor-pointer">🗂️ XML</button>
                    </div>
                  )}
                </div>

                {activeDiag && activeDiagMetrics && (
                  <>
                    {/* KPIs Score 24 en direct */}
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                      <div className="bg-white border border-slate-200 border-t-4 border-t-[#1E293B] rounded-xl p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Score 24 Global</div>
                        <div className="text-2xl font-extrabold text-[#1E293B] mt-1">{activeDiagMetrics.scoreTotal} / 24</div>
                        <div className="text-[11px] font-semibold text-slate-600">{activeDiagMetrics.pourcentageMaitrise} % de maîtrise</div>
                      </div>
                      <div className="bg-white border border-slate-200 border-t-4 border-t-[#A67C52] rounded-xl p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Zone globale auto</div>
                        <div className="mt-1.5 inline-block px-2.5 py-1 rounded text-xs font-extrabold" style={{ backgroundColor: activeDiagMetrics.zone.bg, color: activeDiagMetrics.zone.fg }}>
                          {activeDiagMetrics.zone.label}
                        </div>
                      </div>
                      <div className="bg-white border border-slate-200 border-t-4 border-t-[#0F5C45] rounded-xl p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Taux participation</div>
                        <div className="text-2xl font-extrabold text-[#0F5C45] mt-1">{activeDiagMetrics.tauxParticipation} %</div>
                        <div className="text-[11px] text-slate-500">{activeDiag.nb_repondants_questionnaire}/{activeDiag.effectif_unite} répondants</div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Arrêts courts (&lt; 15 j)</div>
                        <div className="text-2xl font-extrabold text-[#1E293B] mt-1">{activeDiag.nb_arrets_courts_ref}</div>
                        <div className="text-[11px] text-slate-500">Période réf.</div>
                      </div>
                      <div className="bg-white border border-slate-200 rounded-xl p-3.5">
                        <div className="text-[10px] font-bold uppercase text-slate-500">Arrêts longs (&gt; 30 j)</div>
                        <div className="text-2xl font-extrabold text-[#A67C52] mt-1">{activeDiag.nb_arrets_longs_ref}</div>
                        <div className="text-[11px] text-slate-500">Période réf.</div>
                      </div>
                    </div>

                    {/* Paramètres Diagnostic */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs">
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          Type de mesure
                          <BlfHelpIcon helpKey="m1_type_mesure" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <select
                          value={activeDiag.type_mesure}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              diagnostics: p.diagnostics.map((d) =>
                                d.id === activeDiag.id ? { ...d, type_mesure: e.target.value as TypeMesureScore24 } : d
                              ),
                            }))
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-bold"
                        >
                          <option value="Initial">Initial (T0)</option>
                          <option value="Intermediaire">Intermédiaire</option>
                          <option value="Final_6_mois">Final (+6 mois)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">Cycle de vie</label>
                        <select
                          value={activeDiag.statut}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              diagnostics: p.diagnostics.map((d) =>
                                d.id === activeDiag.id ? { ...d, statut: e.target.value as RapportLifecycle } : d
                              ),
                            }))
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold"
                        >
                          {RAPPORT_LIFECYCLES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className="lg:col-span-2">
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          Unité de travail auditée
                          <BlfHelpIcon helpKey="m1_unite_travail" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, unite_travail_auditee: v } : d) }))} />
                        </label>
                        <input type="text" value={activeDiag.unite_travail_auditee} onFocus={() => focusHelp("m1_unite_travail")} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, unite_travail_auditee: e.target.value } : d) }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-semibold" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">Dates intervention</label>
                        <input type="text" value={activeDiag.dates_intervention} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, dates_intervention: e.target.value } : d) }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          Effectif unité / Répondants
                          <BlfHelpIcon helpKey="m1_participation" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <input type="number" min={1} value={activeDiag.effectif_unite} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, effectif_unite: Number(e.target.value) || 0 } : d) }))} className="px-2 py-2 border border-slate-300 rounded-lg font-mono" title="Effectif unité" />
                          <input type="number" min={0} value={activeDiag.nb_repondants_questionnaire} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, nb_repondants_questionnaire: Number(e.target.value) || 0 } : d) }))} className="px-2 py-2 border border-slate-300 rounded-lg font-mono font-bold text-[#0F5C45]" title="Répondants" />
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">Entretiens réalisés</label>
                        <input type="number" min={0} value={activeDiag.nb_entretiens_realises} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, nb_entretiens_realises: Number(e.target.value) || 0 } : d) }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                          Arrêts réf. (&lt;15 j / &gt;30 j)
                          <BlfHelpIcon helpKey="m1_arrets_ref" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <input type="number" min={0} value={activeDiag.nb_arrets_courts_ref} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, nb_arrets_courts_ref: Number(e.target.value) || 0 } : d) }))} className="px-2 py-2 border border-slate-300 rounded-lg font-mono" />
                          <input type="number" min={0} value={activeDiag.nb_arrets_longs_ref} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, nb_arrets_longs_ref: Number(e.target.value) || 0 } : d) }))} className="px-2 py-2 border border-slate-300 rounded-lg font-mono" />
                        </div>
                      </div>
                    </div>

                    {/* Moteur Grille Score 24 (6 Axes Gollac 0..4) */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                          Moteur Grille Score 24 — 6 Axes Gollac (0 à 4)
                          <BlfHelpIcon helpKey="m1_score24_echelle" helpMode={helpMode} onOpenHelp={openHelp} />
                        </h3>
                        <span className="text-[11px] text-slate-500">
                          0–1 Critique · 2 Fragile · 3 Stabilisé · 4 Maîtrisé
                        </span>
                      </div>

                      <div className="space-y-3">
                        {SCORE24_AXES_META.map((meta, idx) => {
                          const ax = activeDiagMetrics.axes[idx];
                          return (
                            <div key={meta.key} className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                              <div className="lg:col-span-3">
                                <div className="font-bold text-xs text-[#1E293B]">{idx + 1}. {meta.label}</div>
                                <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10.5px] font-bold" style={{ backgroundColor: ax.level.bg, color: ax.level.fg }}>
                                  {ax.score}/4 · {ax.level.label}
                                </span>
                              </div>
                              <div className="lg:col-span-3 space-y-1.5">
                                <div className="flex gap-1">
                                  {[0, 1, 2, 3, 4].map((n) => (
                                    <button
                                      key={n}
                                      type="button"
                                      onClick={() =>
                                        updateActive((p) => ({
                                          ...p,
                                          diagnostics: p.diagnostics.map((d) =>
                                            d.id === activeDiag.id ? { ...d, [meta.key]: n } : d
                                          ),
                                        }))
                                      }
                                      className={`flex-1 py-1.5 rounded text-xs font-extrabold border cursor-pointer transition ${
                                        ax.score === n
                                          ? "bg-[#1E293B] text-white border-[#1E293B]"
                                          : "bg-white text-slate-700 border-slate-300 hover:border-[#0F5C45]"
                                      }`}
                                    >
                                      {n}
                                    </button>
                                  ))}
                                </div>
                                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div className="h-full transition-all" style={{ width: `${(ax.score / 4) * 100}%`, backgroundColor: ax.level.color }} />
                                </div>
                              </div>
                              <div className="lg:col-span-6">
                                <input
                                  type="text"
                                  value={String(activeDiag[meta.constatKey] || "")}
                                  onFocus={() => focusHelp("m1_score24_echelle")}
                                  onChange={(e) =>
                                    updateActive((p) => ({
                                      ...p,
                                      diagnostics: p.diagnostics.map((d) =>
                                        d.id === activeDiag.id ? { ...d, [meta.constatKey]: e.target.value } : d
                                      ),
                                    }))
                                  }
                                  placeholder="Constat factuel anonymisé sur cet axe..."
                                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white text-xs"
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Préconisations 90 jours + Synthèse + Notes privées */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 text-xs">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                          Préconisations prioritaires (Horizon 90 jours)
                          <BlfHelpIcon helpKey="m1_preconisations" helpMode={helpMode} onOpenHelp={openHelp} />
                        </h3>
                        <button
                          type="button"
                          onClick={() =>
                            updateActive((p) => ({
                              ...p,
                              diagnostics: p.diagnostics.map((d) =>
                                d.id === activeDiag.id
                                  ? {
                                      ...d,
                                      preconisations: [
                                        ...d.preconisations,
                                        {
                                          id: `pr-${Date.now()}`,
                                          priorite: "P1 - Immédiate",
                                          axe_gollac_cible: "Intensité et temps de travail",
                                          pilier_comes_associe: "O - Organiser",
                                          preconisation_texte: "",
                                        },
                                      ],
                                    }
                                  : d
                              ),
                            }))
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#1E293B] text-white font-bold cursor-pointer"
                        >
                          + Ajouter préconisation
                        </button>
                      </div>

                      <div className="space-y-2">
                        {activeDiag.preconisations.map((pr) => (
                          <div key={pr.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 p-2.5 rounded-lg bg-[#F8F7F4] border border-slate-200">
                            <select
                              value={pr.priorite}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  diagnostics: p.diagnostics.map((d) =>
                                    d.id === activeDiag.id
                                      ? {
                                          ...d,
                                          preconisations: d.preconisations.map((x) =>
                                            x.id === pr.id ? { ...x, priorite: e.target.value as BlfDiagnosticScore24["preconisations"][number]["priorite"] } : x
                                          ),
                                        }
                                      : d
                                  ),
                                }))
                              }
                              className="md:col-span-2 px-2 py-1.5 border border-slate-300 rounded bg-white font-bold"
                            >
                              <option>P1 - Immédiate</option>
                              <option>P2 - Court terme</option>
                              <option>P3 - Consolidation</option>
                            </select>
                            <select
                              value={pr.axe_gollac_cible}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  diagnostics: p.diagnostics.map((d) =>
                                    d.id === activeDiag.id
                                      ? { ...d, preconisations: d.preconisations.map((x) => x.id === pr.id ? { ...x, axe_gollac_cible: e.target.value as FacteurGollac } : x) }
                                      : d
                                  ),
                                }))
                              }
                              className="md:col-span-3 px-2 py-1.5 border border-slate-300 rounded bg-white"
                            >
                              {FACTEURS_GOLLAC.map((fg) => <option key={fg}>{fg}</option>)}
                            </select>
                            <select
                              value={pr.pilier_comes_associe}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  diagnostics: p.diagnostics.map((d) =>
                                    d.id === activeDiag.id
                                      ? { ...d, preconisations: d.preconisations.map((x) => x.id === pr.id ? { ...x, pilier_comes_associe: e.target.value as PilierComes } : x) }
                                      : d
                                  ),
                                }))
                              }
                              className="md:col-span-2 px-2 py-1.5 border border-slate-300 rounded bg-white font-semibold text-[#0F5C45]"
                            >
                              {PILIERS_COMES.map((pc) => <option key={pc}>{pc}</option>)}
                            </select>
                            <input
                              type="text"
                              value={pr.preconisation_texte}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  diagnostics: p.diagnostics.map((d) =>
                                    d.id === activeDiag.id
                                      ? { ...d, preconisations: d.preconisations.map((x) => x.id === pr.id ? { ...x, preconisation_texte: e.target.value } : x) }
                                      : d
                                  ),
                                }))
                              }
                              placeholder="Action opérationnelle concrète..."
                              className="md:col-span-4 px-2.5 py-1.5 border border-slate-300 rounded bg-white"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateActive((p) => ({
                                  ...p,
                                  diagnostics: p.diagnostics.map((d) =>
                                    d.id === activeDiag.id ? { ...d, preconisations: d.preconisations.filter((x) => x.id !== pr.id) } : d
                                  ),
                                }))
                              }
                              className="md:col-span-1 px-2 py-1 rounded bg-red-100 text-red-700 font-bold cursor-pointer"
                            >
                              🗑
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            Synthèse exécutive Direction (Publiée dans le PDF)
                            <BlfHelpIcon helpKey="m1_synthese" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, synthese_executive: v } : d) }))} />
                          </label>
                          <textarea rows={3} value={activeDiag.synthese_executive} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, synthese_executive: e.target.value } : d) }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                        </div>
                        <div>
                          <label className="block font-bold text-amber-900 uppercase text-[10px] mb-1">
                            🔒 Notes internes Admin (EXCLUES de tous les exports)
                          </label>
                          <textarea rows={3} value={activeDiag.notes_internes} onChange={(e) => updateActive((p) => ({ ...p, diagnostics: p.diagnostics.map((d) => d.id === activeDiag.id ? { ...d, notes_internes: e.target.value } : d) }))} className="w-full px-3 py-2 border border-amber-300 bg-amber-50/40 rounded-lg" />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* ============================================================
                MODULE 2 : NOTE D'INTÉGRATION DUERP / PAPRIPACT (VOLET RPS)
                ============================================================ */}
            {hubTab === "m2" && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                  <div>
                    <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                      Module 2 — Note d&apos;Intégration DUERP / PAPRIPACT (Connectée en direct)
                      <BlfHelpIcon helpKey="m2_selection" helpMode={helpMode} onOpenHelp={openHelp} />
                    </h2>
                    <p className="text-slate-500 mt-0.5">
                      Extraction automatique depuis le dossier PAPRIPACT relié ({linkedPapripact?.reference_dossier || "Aucun dossier relié"}). Zéro ressaisie.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center">
                      <button type="button" onClick={handleCopyNoteTableForOffice} className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white font-bold cursor-pointer">
                        📋 Copier pour Excel / Word
                      </button>
                      <BlfHelpIcon helpKey="m2_btn_copy_table" helpMode={helpMode} onOpenHelp={openHelp} />
                    </span>
                    {onOpenPapripact && (
                      <button type="button" onClick={onOpenPapripact} className="px-3 py-1.5 rounded-lg border border-slate-300 bg-[#F8F7F4] font-bold cursor-pointer">
                        🛡️ Ouvrir PAPRIPACT complet
                      </button>
                    )}
                    <button type="button" onClick={() => handleExport("note_papripact", "pdf")} className="px-2.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-bold cursor-pointer">📄 PDF (Paysage)</button>
                    <button type="button" onClick={() => handleExport("note_papripact", "csv")} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📋 CSV</button>
                  </div>
                </div>

                {/* KPIs volet RPS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200">
                    <div className="text-[10px] font-bold uppercase text-slate-500">Actions RPS retenues</div>
                    <div className="text-2xl font-extrabold text-[#1E293B] mt-1">{noteActions.length}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200">
                    <div className="text-[10px] font-bold uppercase text-slate-500">Total heures internes</div>
                    <div className="text-2xl font-extrabold text-[#0F5C45] mt-1">
                      {noteActions.reduce((s, a) => s + (Number(a.heures_internes) || 0), 0)} h
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200">
                    <div className="text-[10px] font-bold uppercase text-slate-500">Budget prévisionnel Volet BLF HT</div>
                    <div className="text-2xl font-extrabold text-[#A67C52] mt-1">
                      {fmtEuro(noteActions.reduce((s, a) => s + (Number(a.cout_estime_ht) || 0), 0))}
                    </div>
                  </div>
                </div>

                {/* Cases à cocher sélection d'actions du PAPRIPACT */}
                <div className="space-y-2">
                  <div className="font-bold text-slate-600 uppercase text-[10px]">
                    Actions disponibles dans le PAPRIPACT client (cocher celles à inclure dans la note) :
                  </div>
                  {!linkedPapripact || linkedPapripact.actions.length === 0 ? (
                    <p className="text-slate-500 italic">
                      Aucune action dans le PAPRIPACT relié. Utilisez « Transférer vers C.O.M.E.S. &amp; PAPRIPACT » depuis le Module 1.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {linkedPapripact.actions.map((a) => {
                        const checked = noteActions.some((x) => x.id === a.id);
                        return (
                          <label key={a.id} className="flex items-start gap-3 p-3 rounded-lg border border-slate-200 bg-[#F8F7F4] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                const curr = noteActions.map((x) => x.id);
                                const next = checked ? curr.filter((id) => id !== a.id) : [...curr, a.id];
                                updateActive((p) => ({
                                  ...p,
                                  note_duerp: { ...p.note_duerp, selected_action_ids: next },
                                }));
                              }}
                              className="mt-0.5 accent-[#0F5C45]"
                            />
                            <div className="flex-1">
                              <div className="font-bold text-[#1E293B]">
                                {a.code_action} · {a.mesure_prevention}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {a.categorie_risque} · {a.pilier_comes} · {a.unite_travail} · {a.heures_internes} h · {fmtEuro(a.cout_estime_ht)}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Points de vigilance CSE (Art. L. 2312-27)
                      <BlfHelpIcon helpKey="m2_vigilance_cse" helpMode={helpMode} onOpenHelp={openHelp} />
                    </label>
                    <textarea rows={3} value={active.note_duerp.points_vigilance_cse} onChange={(e) => updateActive((p) => ({ ...p, note_duerp: { ...p.note_duerp, points_vigilance_cse: e.target.value } }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                      Recommandations d&apos;intégration DUERP
                    </label>
                    <textarea rows={3} value={active.note_duerp.recommandations_integration_duerp} onChange={(e) => updateActive((p) => ({ ...p, note_duerp: { ...p.note_duerp, recommandations_integration_duerp: e.target.value } }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                MODULE 3 : FEUILLE DE ROUTE OPÉRATIONNELLE C.O.M.E.S. (90 JOURS)
                ============================================================ */}
            {hubTab === "m3" && frMetrics && (
              <div className="space-y-4 text-xs">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div>
                      <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                        Module 3 — Feuille de Route Opérationnelle C.O.M.E.S. (90 jours)
                        <BlfHelpIcon helpKey="m3_cible" helpMode={helpMode} onOpenHelp={openHelp} />
                      </h2>
                      <p className="text-slate-500">
                        Avancement global : <strong className="text-[#0F5C45]">{frMetrics.avancementPct} %</strong> ({frMetrics.valides}/{frMetrics.total} chantiers validés)
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button type="button" onClick={() => handleExport("feuille_route", "pdf")} className="px-2.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-bold cursor-pointer">📄 PDF (Paysage)</button>
                      <button type="button" onClick={() => handleExport("feuille_route", "xlsx")} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📊 XLSX</button>
                      <button type="button" onClick={() => handleExport("feuille_route", "csv")} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📋 CSV</button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date début</label>
                      <input type="date" value={active.feuille_route.date_debut} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, date_debut: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date fin (+90 j)</label>
                      <input type="date" value={active.feuille_route.date_fin} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, date_fin: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Score 24 initial</label>
                      <input type="number" min={0} max={24} value={active.feuille_route.score24_initial} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, score24_initial: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Score 24 cible</label>
                      <input type="number" min={0} max={24} value={active.feuille_route.score24_cible} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, score24_cible: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold text-[#0F5C45]" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Objectif absentéisme</label>
                      <input type="text" value={active.feuille_route.objectif_absenteisme} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, objectif_absenteisme: e.target.value } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                    </div>
                  </div>

                  {/* Frise Chronologique S1 à S12 */}
                  <div className="p-4 rounded-xl bg-[#F8F7F4] border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold uppercase text-[11px] text-[#1E293B]">
                        Frise Chronologique 90 jours (S1 → S12)
                        <BlfHelpIcon helpKey="m3_chantiers" helpMode={helpMode} onOpenHelp={openHelp} />
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateActive((p) => ({
                            ...p,
                            feuille_route: {
                              ...p.feuille_route,
                              chantiers: [
                                ...p.feuille_route.chantiers,
                                {
                                  id: `ch-${Date.now()}`,
                                  pilier_comes: "O - Organiser",
                                  intitule_chantier: "",
                                  livrable_produit: "",
                                  pilote_client: p.entreprise.pilote_nom || "Pilote Client",
                                  semaine_echeance: "S6",
                                  semaine_num: 6,
                                  critere_validation: "",
                                  statut: "À lancer",
                                  lien_action_papripact_id: "",
                                },
                              ],
                            },
                          }))
                        }
                        className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white font-bold cursor-pointer"
                      >
                        + Ajouter chantier C.O.M.E.S.
                      </button>
                    </div>

                    {active.feuille_route.chantiers.map((ch) => (
                      <div key={ch.id} className="p-3 rounded-lg bg-white border border-slate-200 space-y-2">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                          <select value={ch.pilier_comes} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.map((x) => x.id === ch.id ? { ...x, pilier_comes: e.target.value as PilierComes } : x) } }))} className="md:col-span-2 px-2 py-1.5 border border-slate-300 rounded font-bold text-[#0F5C45]">
                            {PILIERS_COMES.map((pc) => <option key={pc}>{pc}</option>)}
                          </select>
                          <input type="text" value={ch.intitule_chantier} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.map((x) => x.id === ch.id ? { ...x, intitule_chantier: e.target.value } : x) } }))} placeholder="Intitulé chantier" className="md:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded font-semibold" />
                          <input type="text" value={ch.livrable_produit} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.map((x) => x.id === ch.id ? { ...x, livrable_produit: e.target.value } : x) } }))} placeholder="Livrable produit" className="md:col-span-3 px-2.5 py-1.5 border border-slate-300 rounded" />
                          <input type="number" min={1} max={12} value={ch.semaine_num} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.map((x) => x.id === ch.id ? { ...x, semaine_num: Math.max(1, Math.min(12, Number(e.target.value) || 1)), semaine_echeance: `S${Math.max(1, Math.min(12, Number(e.target.value) || 1))}` } : x) } }))} title="Semaine S1-S12" className="md:col-span-1 px-2 py-1.5 border border-slate-300 rounded font-mono text-center" />
                          <select value={ch.statut} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.map((x) => x.id === ch.id ? { ...x, statut: e.target.value as ChantierStatut } : x) } }))} className="md:col-span-2 px-2 py-1.5 border border-slate-300 rounded font-bold">
                            {CHANTIER_STATUTS.map((s) => <option key={s}>{s}</option>)}
                          </select>
                          <button type="button" onClick={() => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, chantiers: p.feuille_route.chantiers.filter((x) => x.id !== ch.id) } }))} className="md:col-span-1 px-2 py-1.5 rounded bg-red-100 text-red-700 font-bold cursor-pointer">🗑</button>
                        </div>
                        {/* Barre visuelle S1..S12 */}
                        <div className="grid grid-cols-12 gap-0.5 text-[9px] font-mono text-center">
                          {Array.from({ length: 12 }).map((_, i) => {
                            const s = i + 1;
                            const activeCell = s <= ch.semaine_num && s >= Math.max(1, ch.semaine_num - 2);
                            return (
                              <div key={s} className={`py-0.5 rounded-xs ${activeCell ? (ch.statut === "Validé" ? "bg-emerald-600 text-white font-bold" : ch.statut === "Bloqué" ? "bg-red-600 text-white" : "bg-[#1E293B] text-white") : "bg-slate-100 text-slate-400"}`}>
                                S{s}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* COPIL J+30 / J+60 / J+90 */}
                  <div className="space-y-2">
                    <div className="font-extrabold uppercase text-[11px] text-[#1E293B]">
                      Jalons COPIL Flash 30 min (J+30 / J+60 / J+90)
                      <BlfHelpIcon helpKey="m3_copils" helpMode={helpMode} onOpenHelp={openHelp} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {active.feuille_route.copils.map((cp, idx) => (
                        <div key={cp.jalon} className="p-3 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-2">
                          <div className="font-extrabold text-[#A67C52]">{cp.jalon}</div>
                          <input type="date" value={cp.date_prevue} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, copils: p.feuille_route.copils.map((x, i) => i === idx ? { ...x, date_prevue: e.target.value } : x) } }))} className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                          <input type="text" value={cp.participants} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, copils: p.feuille_route.copils.map((x, i) => i === idx ? { ...x, participants: e.target.value } : x) } }))} placeholder="Participants" className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                          <input type="text" value={cp.objectif} onChange={(e) => updateActive((p) => ({ ...p, feuille_route: { ...p.feuille_route, copils: p.feuille_route.copils.map((x, i) => i === idx ? { ...x, objectif: e.target.value } : x) } }))} placeholder="Objectif" className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================
                MODULE 4 : COMPTE-RENDU D'ATELIER COLLECTIF
                ============================================================ */}
            {hubTab === "m4" && (
              <div className="space-y-4 text-xs">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={activeAtelier?.id || ""} onChange={(e) => setActiveAtelierId(e.target.value)} className="px-3 py-1.5 border border-slate-300 rounded-lg font-bold bg-white">
                      {active.ateliers.length === 0 ? <option value="">— Aucun atelier —</option> : active.ateliers.map((a) => <option key={a.id} value={a.id}>{a.numero_atelier} · {a.titre_atelier || a.reference}</option>)}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createEmptyAtelier(active.entreprise.exercice_annee, active.ateliers.length + 1);
                        updateActive((p) => ({ ...p, ateliers: [...p.ateliers, fresh] }));
                        setActiveAtelierId(fresh.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white font-bold cursor-pointer"
                    >
                      + Nouvel atelier
                    </button>
                  </div>
                  {activeAtelier && (
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => handleExport("atelier", "pdf", activeAtelier.id)} className="px-2.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-bold cursor-pointer">📄 PDF</button>
                      <button type="button" onClick={() => handleExport("atelier", "xlsx", activeAtelier.id)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📊 XLSX</button>
                      <button type="button" onClick={() => handleExport("atelier", "csv", activeAtelier.id)} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📋 CSV</button>
                    </div>
                  )}
                </div>

                {activeAtelier && (
                  <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
                    <div className="p-3 rounded-lg bg-[#F8F7F4] border-l-4 border-[#A67C52] text-[11.5px] text-slate-700 italic">
                      <strong>Rappel confidentialité collective :</strong> {CLAUSE_CONFIDENTIALITE_ATELIER}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">N° Atelier</label>
                        <input type="text" value={activeAtelier.numero_atelier} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, numero_atelier: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-bold" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">
                          Titre de l&apos;atelier
                          <BlfHelpIcon helpKey="m4_atelier_info" helpMode={helpMode} onOpenHelp={openHelp} />
                        </label>
                        <input type="text" value={activeAtelier.titre_atelier} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, titre_atelier: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-semibold" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Date</label>
                        <input type="date" value={activeAtelier.date_atelier} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, date_atelier: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Fonctions représentées (sans noms si souhaité)</label>
                        <input type="text" value={activeAtelier.fonctions_representees} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, fonctions_representees: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Présents / Attendus</label>
                        <div className="grid grid-cols-2 gap-1.5">
                          <input type="number" value={activeAtelier.nb_participants_presents} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, nb_participants_presents: Number(e.target.value) || 0 } : a) }))} className="px-2 py-1.5 border border-slate-300 rounded-lg font-mono" />
                          <input type="number" value={activeAtelier.nb_participants_attendus} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, nb_participants_attendus: Number(e.target.value) || 0 } : a) }))} className="px-2 py-1.5 border border-slate-300 rounded-lg font-mono" />
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Prochain atelier</label>
                        <input type="date" value={activeAtelier.date_prochain_atelier} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, date_prochain_atelier: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                      </div>
                    </div>

                    {/* Règles actées + Actions inter-ateliers */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <strong className="uppercase text-[11px]">Règles du jeu actées <BlfHelpIcon helpKey="m4_regles" helpMode={helpMode} onOpenHelp={openHelp} /></strong>
                          <button type="button" onClick={() => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, regles_actees: [...a.regles_actees, { id: `reg-${Date.now()}`, date_effet: "", regle_actee: "", perimetre_application: "" }] } : a) }))} className="px-2 py-1 rounded bg-[#0F5C45] text-white font-bold cursor-pointer">+ Règle</button>
                        </div>
                        {activeAtelier.regles_actees.map((reg) => (
                          <div key={reg.id} className="p-2.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-1.5">
                            <input type="text" value={reg.regle_actee} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, regles_actees: a.regles_actees.map((x) => x.id === reg.id ? { ...x, regle_actee: e.target.value } : x) } : a) }))} placeholder="Règle actée..." className="w-full px-2 py-1 border border-slate-300 rounded bg-white font-semibold" />
                            <div className="grid grid-cols-2 gap-1.5">
                              <input type="date" value={reg.date_effet} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, regles_actees: a.regles_actees.map((x) => x.id === reg.id ? { ...x, date_effet: e.target.value } : x) } : a) }))} className="px-2 py-1 border border-slate-300 rounded bg-white" />
                              <input type="text" value={reg.perimetre_application} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, regles_actees: a.regles_actees.map((x) => x.id === reg.id ? { ...x, perimetre_application: e.target.value } : x) } : a) }))} placeholder="Périmètre" className="px-2 py-1 border border-slate-300 rounded bg-white" />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <strong className="uppercase text-[11px]">Plan d&apos;actions inter-ateliers <BlfHelpIcon helpKey="m4_actions_inter" helpMode={helpMode} onOpenHelp={openHelp} /></strong>
                          <button type="button" onClick={() => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, actions_inter_ateliers: [...a.actions_inter_ateliers, { id: `aa-${Date.now()}`, action: "", responsable: "", echeance: "", statut: "À faire" }] } : a) }))} className="px-2 py-1 rounded bg-[#1E293B] text-white font-bold cursor-pointer">+ Action</button>
                        </div>
                        {activeAtelier.actions_inter_ateliers.map((aa) => (
                          <div key={aa.id} className="p-2.5 rounded-lg bg-[#F8F7F4] border border-slate-200 space-y-1.5">
                            <input type="text" value={aa.action} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, actions_inter_ateliers: a.actions_inter_ateliers.map((x) => x.id === aa.id ? { ...x, action: e.target.value } : x) } : a) }))} placeholder="Action inter-atelier..." className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                            <div className="grid grid-cols-3 gap-1.5">
                              <input type="text" value={aa.responsable} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, actions_inter_ateliers: a.actions_inter_ateliers.map((x) => x.id === aa.id ? { ...x, responsable: e.target.value } : x) } : a) }))} placeholder="Responsable" className="px-2 py-1 border border-slate-300 rounded bg-white" />
                              <input type="date" value={aa.echeance} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, actions_inter_ateliers: a.actions_inter_ateliers.map((x) => x.id === aa.id ? { ...x, echeance: e.target.value } : x) } : a) }))} className="px-2 py-1 border border-slate-300 rounded bg-white" />
                              <select value={aa.statut} onChange={(e) => updateActive((p) => ({ ...p, ateliers: p.ateliers.map((a) => a.id === activeAtelier.id ? { ...a, actions_inter_ateliers: a.actions_inter_ateliers.map((x) => x.id === aa.id ? { ...x, statut: e.target.value as AtelierActionStatut } : x) } : a) }))} className="px-2 py-1 border border-slate-300 rounded bg-white font-bold">
                                <option>À faire</option><option>En cours</option><option>Fait</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                MODULE 5 : SYNTHÈSE ACCOMPAGNEMENT INDIVIDUEL (VERROU RGPD STRICT)
                ============================================================ */}
            {hubTab === "m5" && (
              <div className="space-y-4 text-xs">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <select value={activeInd?.id || ""} onChange={(e) => setActiveIndId(e.target.value)} className="px-3 py-1.5 border border-slate-300 rounded-lg font-bold bg-white">
                      {active.accompagnements.length === 0 ? <option value="">— Aucun accompagnement —</option> : active.accompagnements.map((a) => <option key={a.id} value={a.id}>{a.reference} · {a.salarie_nom_prenom || "Salarié"} {a.valide_par_salarie ? "✓ Validé" : "🔒 En relecture"}</option>)}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createEmptyAccompagnement(active.entreprise.exercice_annee, active.accompagnements.length + 1);
                        updateActive((p) => ({ ...p, accompagnements: [...p.accompagnements, fresh] }));
                        setActiveIndId(fresh.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#0F5C45] text-white font-bold cursor-pointer"
                    >
                      + Nouvel accompagnement
                    </button>
                  </div>

                  {activeInd && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExport("individuel_brouillon", "pdf", activeInd.id)}
                        className="px-3 py-1.5 rounded-lg border border-amber-400 bg-amber-50 text-amber-900 font-bold cursor-pointer"
                      >
                        📝 PDF Brouillon Relecture Salarié
                      </button>
                      <button
                        type="button"
                        disabled={!activeInd.valide_par_salarie}
                        onClick={() => handleExport("individuel_rh", "pdf", activeInd.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-extrabold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        title={!activeInd.valide_par_salarie ? "Verrouillé : exige la validation datée du salarié" : "Exporter le PDF officiel Restitution RH"}
                      >
                        {activeInd.valide_par_salarie ? "📄 Exporter PDF Restitution RH" : "🔒 Export RH verrouillé"}
                      </button>
                    </div>
                  )}
                </div>

                {activeInd && (
                  <div className="space-y-4">
                    {/* Identité & Assiduité */}
                    <div className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Nom &amp; Prénom du salarié</label>
                        <input type="text" value={activeInd.salarie_nom_prenom} onChange={(e) => updateActive((p) => ({ ...p, accompagnements: p.accompagnements.map((a) => a.id === activeInd.id ? { ...a, salarie_nom_prenom: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-bold" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Poste / Fonction</label>
                        <input type="text" value={activeInd.poste_fonction} onChange={(e) => updateActive((p) => ({ ...p, accompagnements: p.accompagnements.map((a) => a.id === activeInd.id ? { ...a, poste_fonction: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Cadre intervention</label>
                        <input type="text" value={activeInd.cadre_intervention} onChange={(e) => updateActive((p) => ({ ...p, accompagnements: p.accompagnements.map((a) => a.id === activeInd.id ? { ...a, cadre_intervention: e.target.value } : a) }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#F8F7F4] border border-slate-200 flex flex-col justify-center">
                        <span className="text-[10px] font-bold uppercase text-slate-500">Assiduité calculée</span>
                        <span className="text-lg font-extrabold text-[#0F5C45]">
                          {computeAssiduiteIndividuelle(activeInd)} % ({activeInd.liste_seances.filter((s) => s.present).length}/{activeInd.liste_seances.length} séances)
                        </span>
                      </div>
                    </div>

                    {/* SÉPARATION VISUELLE STRICTE : ZONE A PRIVÉE vs ZONE B VALIDÉE */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* ZONE A — PRIVÉE CONSULTANT (JAMAIS EXPORTÉE) */}
                      <div className="lg:col-span-5 bg-red-50/70 border-2 border-red-300 rounded-xl p-5 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold uppercase text-xs text-red-900">
                            🔒 ZONE A — NOTES PRIVÉES CONSULTANT
                            <BlfHelpIcon helpKey="m5_zone_privee" helpMode={helpMode} onOpenHelp={openHelp} />
                          </span>
                          <span className="px-2 py-0.5 rounded bg-red-700 text-white text-[10px] font-bold">
                            JAMAIS EXPORTÉ
                          </span>
                        </div>
                        <p className="text-[11px] text-red-800 leading-relaxed">
                          Confidentiel consultant — Strictement exclu de <strong>tous</strong> les exports PDF / XLSX / CSV / XML destinés à l&apos;employeur.
                        </p>
                        <textarea
                          rows={8}
                          value={activeInd.notes_seances_privees}
                          onFocus={() => focusHelp("m5_zone_privee")}
                          onChange={(e) =>
                            updateActive((p) => ({
                              ...p,
                              accompagnements: p.accompagnements.map((a) =>
                                a.id === activeInd.id ? { ...a, notes_seances_privees: e.target.value } : a
                              ),
                            }))
                          }
                          placeholder="Notes personnelles de suivi séance (strictement invisibles dans les livrables RH)..."
                          className="w-full px-3 py-2 border border-red-300 rounded-lg bg-white"
                        />
                      </div>

                      {/* ZONE B — RESTITUTION VALIDÉE EXPORTABLE RH */}
                      <div className="lg:col-span-7 bg-white border-2 border-[#0F5C45] rounded-xl p-5 space-y-4">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                          <span className="font-extrabold uppercase text-xs text-[#0F5C45]">
                            ✅ ZONE B — RESTITUTION VALIDÉE EXPORTABLE RH
                            <BlfHelpIcon helpKey="m5_zone_validee" helpMode={helpMode} onOpenHelp={openHelp} />
                          </span>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            1. Leviers opérationnels mis en place par le salarié (1 par ligne)
                          </label>
                          <textarea
                            rows={3}
                            value={activeInd.leviers_mis_en_place_salarie.join("\n")}
                            onChange={(e) =>
                              updateActive((p) => ({
                                ...p,
                                accompagnements: p.accompagnements.map((a) =>
                                  a.id === activeInd.id
                                    ? { ...a, leviers_mis_en_place_salarie: e.target.value.split("\n").filter((l) => l.trim() !== "") }
                                    : a
                                ),
                              }))
                            }
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            2. Ajustements de poste recommandés à l&apos;employeur (1 par ligne)
                          </label>
                          <textarea
                            rows={3}
                            value={activeInd.ajustements_poste_recommandes_employeur.join("\n")}
                            onChange={(e) =>
                              updateActive((p) => ({
                                ...p,
                                accompagnements: p.accompagnements.map((a) =>
                                  a.id === activeInd.id
                                    ? { ...a, ajustements_poste_recommandes_employeur: e.target.value.split("\n").filter((l) => l.trim() !== "") }
                                    : a
                                ),
                              }))
                            }
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                            3. Volet hors champ organisationnel (2 choix neutres imposés — sans texte médical)
                            <BlfHelpIcon helpKey="m5_volet_hors_champ" helpMode={helpMode} onOpenHelp={openHelp} />
                          </label>
                          <select
                            value={activeInd.volet_hors_champ_organisationnel}
                            onChange={(e) =>
                              updateActive((p) => ({
                                ...p,
                                accompagnements: p.accompagnements.map((a) =>
                                  a.id === activeInd.id
                                    ? { ...a, volet_hors_champ_organisationnel: e.target.value as VoletHorsChampOption }
                                    : a
                                ),
                              }))
                            }
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                          >
                            {VOLET_HORS_CHAMP_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                        </div>

                        {/* VERROU VALIDATION SALARIÉ */}
                        <div className={`p-3.5 rounded-xl border-2 space-y-2 ${activeInd.valide_par_salarie ? "bg-emerald-50 border-emerald-400" : "bg-amber-50 border-amber-400"}`}>
                          <label className="flex items-center gap-2.5 cursor-pointer font-extrabold text-[#1E293B]">
                            <input
                              type="checkbox"
                              checked={activeInd.valide_par_salarie}
                              onChange={(e) =>
                                updateActive((p) => ({
                                  ...p,
                                  accompagnements: p.accompagnements.map((a) =>
                                    a.id === activeInd.id
                                      ? {
                                          ...a,
                                          valide_par_salarie: e.target.checked,
                                          date_validation_salarie: e.target.checked && !a.date_validation_salarie ? new Date().toISOString().split("T")[0] : a.date_validation_salarie,
                                        }
                                      : a
                                  ),
                                }))
                              }
                              className="w-4 h-4 accent-[#0F5C45]"
                            />
                            <span>
                              Validé par le salarié après relecture (débloque l&apos;export PDF Restitution RH)
                              <BlfHelpIcon helpKey="m5_verrou_validation" helpMode={helpMode} onOpenHelp={openHelp} />
                            </span>
                          </label>
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            <div>
                              <label className="block text-[10px] font-bold uppercase text-slate-500">Date validation salarié</label>
                              <input type="date" value={activeInd.date_validation_salarie} onChange={(e) => updateActive((p) => ({ ...p, accompagnements: p.accompagnements.map((a) => a.id === activeInd.id ? { ...a, date_validation_salarie: e.target.value } : a) }))} className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold uppercase text-slate-500">Date remise RH</label>
                              <input type="date" value={activeInd.date_remise_rh} onChange={(e) => updateActive((p) => ({ ...p, accompagnements: p.accompagnements.map((a) => a.id === activeInd.id ? { ...a, date_remise_rh: e.target.value } : a) }))} className="w-full px-2 py-1 border border-slate-300 rounded bg-white" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================
                MODULE 6 : BILAN DE CLÔTURE & MESURE D'IMPACT (+6 MOIS)
                ============================================================ */}
            {hubTab === "m6" && bilanMetrics && (
              <div className="space-y-4 text-xs">
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                    <div>
                      <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B]">
                        Module 6 — Bilan de Clôture &amp; Mesure d&apos;Impact (+6 mois)
                        <BlfHelpIcon helpKey="m6_delta_score24" helpMode={helpMode} onOpenHelp={openHelp} />
                      </h2>
                      <p className="text-slate-500">
                        Agrégation automatique Score 24 (T0 vs +6 mois), exécution PAPRIPACT et indicateurs RH.
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => handleExport("bilan_impact", "pdf")} className="px-2.5 py-1.5 rounded-lg bg-[#1E293B] text-white font-bold cursor-pointer">📄 PDF</button>
                      <button type="button" onClick={() => handleExport("bilan_impact", "xlsx")} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📊 XLSX</button>
                      <button type="button" onClick={() => handleExport("bilan_impact", "csv")} className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-bold cursor-pointer">📋 CSV</button>
                    </div>
                  </div>

                  {/* Sélecteurs Diagnostic Initial & Final */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Diagnostic Initial (T0)</label>
                      <select
                        value={active.bilan_impact.diagnostic_initial_id}
                        onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, diagnostic_initial_id: e.target.value } }))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold"
                      >
                        <option value="">— Auto —</option>
                        {active.diagnostics.map((d) => <option key={d.id} value={d.id}>{d.reference} · {d.type_mesure} ({computeDiagnosticMetrics(d).scoreTotal}/24)</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Diagnostic Final (+6 mois)</label>
                      <select
                        value={active.bilan_impact.diagnostic_final_id}
                        onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, diagnostic_final_id: e.target.value } }))}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-semibold"
                      >
                        <option value="">— Auto —</option>
                        {active.diagnostics.map((d) => <option key={d.id} value={d.id}>{d.reference} · {d.type_mesure} ({computeDiagnosticMetrics(d).scoreTotal}/24)</option>)}
                      </select>
                    </div>
                  </div>

                  {/* 4 Cartes ROI */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#F8F7F4] border-t-4 border-t-[#0F5C45] border border-slate-200">
                      <div className="text-[10px] font-bold uppercase text-slate-500">Delta Score 24</div>
                      <div className="text-xl font-extrabold text-[#0F5C45] mt-1">
                        {bilanMetrics.scoreInitial}/24 → {bilanMetrics.scoreFinal}/24 ({bilanMetrics.deltaTotal >= 0 ? "+" : ""}{bilanMetrics.deltaTotal} pts)
                      </div>
                      <div className="text-[11px] text-slate-600">
                        Cible : {bilanMetrics.scoreCible}/24 {bilanMetrics.cibleAtteinte ? "✓ Atteinte" : ""}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8F7F4] border-t-4 border-t-[#1E293B] border border-slate-200">
                      <div className="text-[10px] font-bold uppercase text-slate-500">PAPRIPACT RPS (Auto)</div>
                      <div className="text-xl font-extrabold text-[#1E293B] mt-1">
                        {bilanMetrics.actionsRealiseesBlf}/{bilanMetrics.actionsPrevuesBlf} ({bilanMetrics.tauxExecutionPapPct} %)
                      </div>
                      <div className="text-[11px] text-slate-600">
                        {fmtEuro(bilanMetrics.budgetRealiseHt)} / {fmtEuro(bilanMetrics.budgetPrevuHt)}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8F7F4] border-t-4 border-t-[#A67C52] border border-slate-200">
                      <div className="text-[10px] font-bold uppercase text-slate-500">Arrêts courts (&lt; 15 j)</div>
                      <div className="text-xl font-extrabold text-[#1E293B] mt-1">
                        {active.bilan_impact.arrets_courts_avant} → {active.bilan_impact.arrets_courts_apres}
                      </div>
                      <div className="text-[11px] font-bold text-[#0F5C45]">
                        {bilanMetrics.evolArretsCourtsPct !== null ? `${bilanMetrics.evolArretsCourtsPct > 0 ? "+" : ""}${bilanMetrics.evolArretsCourtsPct} %` : "—"}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8F7F4] border-t-4 border-t-emerald-600 border border-slate-200">
                      <div className="text-[10px] font-bold uppercase text-slate-500">Tenue rituels C.O.M.E.S.</div>
                      <div className="text-xl font-extrabold text-[#0F5C45] mt-1">{active.bilan_impact.taux_tenue_rituels_pct} %</div>
                      <div className="text-[11px] text-slate-600">
                        Arrêts longs : {active.bilan_impact.arrets_longs_avant} → {active.bilan_impact.arrets_longs_apres}
                      </div>
                    </div>
                  </div>

                  {/* Graphique Comparatif Avant / Après 6 Axes */}
                  <div className="p-4 rounded-xl bg-[#F8F7F4] border border-slate-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold uppercase text-[11px] text-[#1E293B]">Comparatif Score 24 Avant / Après (6 axes Gollac)</span>
                      <span className="text-[10px] text-slate-500">■ Gris : Initial (T0) · ■ Émeraude : Final (+6 mois)</span>
                    </div>
                    {bilanMetrics.axesDelta.map((ax) => (
                      <div key={ax.label} className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-4 font-semibold text-[#1E293B]">{ax.label}</div>
                        <div className="col-span-5 space-y-1">
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-500" style={{ width: `${(ax.initial / 4) * 100}%` }} />
                          </div>
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div className="h-full bg-[#0F5C45]" style={{ width: `${(ax.final / 4) * 100}%` }} />
                          </div>
                        </div>
                        <div className="col-span-3 text-right font-mono font-bold">
                          {ax.initial} → {ax.final}/4{" "}
                          <span className={ax.delta >= 0 ? "text-[#0F5C45]" : "text-red-700"}>
                            ({ax.delta >= 0 ? "+" : ""}{ax.delta})
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Saisie RH Avant/Après + Vigilance & Recommandations N+1 */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Arrêts courts Avant</label>
                      <input type="number" value={active.bilan_impact.arrets_courts_avant} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, arrets_courts_avant: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Arrêts courts Après</label>
                      <input type="number" value={active.bilan_impact.arrets_courts_apres} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, arrets_courts_apres: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold text-[#0F5C45]" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Arrêts longs Avant</label>
                      <input type="number" value={active.bilan_impact.arrets_longs_avant} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, arrets_longs_avant: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Arrêts longs Après</label>
                      <input type="number" value={active.bilan_impact.arrets_longs_apres} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, arrets_longs_apres: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold text-[#0F5C45]" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-500 uppercase text-[10px] mb-1">Tenue rituels (%)</label>
                      <input type="number" min={0} max={100} value={active.bilan_impact.taux_tenue_rituels_pct} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, taux_tenue_rituels_pct: Number(e.target.value) || 0 } }))} className="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg font-mono font-bold" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">Synthèse de clôture</label>
                      <textarea rows={3} value={active.bilan_impact.synthese_cloture} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, synthese_cloture: e.target.value } }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">Points de vigilance dérive</label>
                      <textarea rows={3} value={active.bilan_impact.points_vigilance_derive} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, points_vigilance_derive: e.target.value } }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-600 uppercase text-[10px] mb-1">
                        Recommandations N+1
                        <BlfHelpIcon helpKey="m6_recommandations_n1" helpMode={helpMode} onOpenHelp={openHelp} onInsertExample={(v) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, recommandations_n_plus_1: v } }))} />
                      </label>
                      <textarea rows={3} value={active.bilan_impact.recommandations_n_plus_1} onChange={(e) => updateActive((p) => ({ ...p, bilan_impact: { ...p.bilan_impact, recommandations_n_plus_1: e.target.value } }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CLAUSE JURIDIQUE PERMANENTE */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 border-l-4 border-l-[#A67C52] text-[11px] text-slate-600 leading-relaxed">
              <strong className="text-[#1E293B] block mb-0.5 uppercase tracking-wider text-[10px]">
                Périmètre légal Briser les Frontières (présent sur tous les PDF clients)
              </strong>
              {CLAUSE_PERIMETRE_BLF}
            </div>
          </>
        )}
      </div>

      {/* MODAL EXPORT DOSSIER COMPLET PDF (COMPILÉ) */}
      {compileModalOpen && active && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full border-2 border-[#1E293B] overflow-hidden shadow-2xl">
            <div className="bg-[#1E293B] text-white px-5 py-4 border-b-4 border-[#A67C52] flex justify-between items-center">
              <h3 className="font-extrabold text-sm">📕 Compiler le Dossier Complet PDF</h3>
              <button type="button" onClick={() => setCompileModalOpen(false)} className="text-xs font-bold cursor-pointer">✕</button>
            </div>
            <div className="p-5 space-y-3 text-xs">
              <p className="text-slate-600">
                Cochez les rapports à relier dans le PDF unique (avec page de garde, sommaire automatique et exclusion absolue des notes privées) :
              </p>
              {[
                { id: "diagnostic", label: `1 · Diagnostics Score 24 (${active.diagnostics.length})` },
                { id: "note_papripact", label: "2 · Note d'Intégration DUERP / PAPRIPACT" },
                { id: "feuille_route", label: "3 · Feuille de Route C.O.M.E.S. (90 jours)" },
                { id: "atelier", label: `4 · Comptes-Rendus d'Ateliers (${active.ateliers.length})` },
                { id: "individuel", label: `5 · Synthèses Individuelles validées (${active.accompagnements.filter((a) => a.valide_par_salarie).length})` },
                { id: "bilan_impact", label: "6 · Bilan de Clôture & Impact (+6 mois)" },
              ].map((s) => (
                <label key={s.id} className="flex items-center gap-2.5 p-2 rounded-lg bg-[#F8F7F4] border border-slate-200 cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={compiledSections.includes(s.id)}
                    onChange={() =>
                      setCompiledSections((prev) =>
                        prev.includes(s.id) ? prev.filter((x) => x !== s.id) : [...prev, s.id]
                      )
                    }
                    className="accent-[#0F5C45]"
                  />
                  <span>{s.label}</span>
                </label>
              ))}
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setCompileModalOpen(false)} className="px-3.5 py-2 rounded-lg border border-slate-300 font-bold cursor-pointer">Annuler</button>
                <button
                  type="button"
                  disabled={compiledSections.length === 0 || Boolean(exporting)}
                  onClick={async () => {
                    setCompileModalOpen(false);
                    await handleExport("dossier_complet", "pdf", undefined, compiledSections);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0F5C45] text-white font-extrabold cursor-pointer disabled:opacity-40"
                >
                  🚀 Générer le PDF Compilé
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PANNEAU LATÉRAL AIDE INTERACTIVE */}
      <BlfHelpDrawer
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        activeHelpKey={activeHelpKey}
        onSelectHelpKey={(k) => {
          setActiveHelpKey(k);
          setActiveInsertCb(null);
        }}
        activeInsertCallback={activeInsertCb}
        onLoadFullDemo={handleLoadFullDemo}
      />

      {toast && (
        <div className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl shadow-lg text-xs font-bold text-white border-l-4 ${toast.tone === "ok" ? "bg-[#1E293B] border-emerald-400" : "bg-red-900 border-red-400"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}
