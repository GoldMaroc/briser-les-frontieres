"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  RPS_DEMO_ROWS,
  RPS_SCHEMA,
  type RpsQuestion,
  type RpsRespondentRow,
} from "@/lib/rpsReportData";
import {
  build14PagesStandaloneHtml,
  type RpsReportState,
} from "@/lib/rpsReportEngine";

const STORE_KEY = "blf_admin_rps_studio_v1";

interface AdminRpsReportClientProps {
  initialClientName?: string;
  onBackToCrm?: () => void;
}

function buildDefaultFormValues(): Record<string, string | number> {
  const vals: Record<string, string | number> = {};
  [...RPS_SCHEMA.gollac, ...RPS_SCHEMA.uwes, ...RPS_SCHEMA.app].forEach((q) => {
    vals[q.code] = 3;
  });
  [...RPS_SCHEMA.kEx, ...RPS_SCHEMA.kLat, ...RPS_SCHEMA.kComp, ...RPS_SCHEMA.kSou].forEach(
    (q) => {
      vals[q.code] = 2;
    }
  );
  RPS_SCHEMA.signals.forEach((q) => {
    vals[q.code] = "Non";
  });
  return vals;
}

export default function AdminRpsReportClient({
  initialClientName,
  onBackToCrm,
}: AdminRpsReportClientProps) {
  const [subTab, setSubTab] = useState<"entry" | "preview">("entry");
  const [state, setState] = useState<RpsReportState>(() => ({
    client: initialClientName || "PME Industrielle & Services (Spécimen)",
    period: "Janvier 2027",
    invites: 45,
    isDemo: !initialClientName,
    rows: JSON.parse(JSON.stringify(RPS_DEMO_ROWS)) as RpsRespondentRow[],
  }));
  const [hydrated, setHydrated] = useState(false);

  // Formulaire de saisie d'un répondant
  const [service, setService] = useState("Production / Opérations");
  const [statut, setStatut] = useState("Collaborateur");
  const [anciennete, setAnciennete] = useState("2 à 5 ans");
  const [enps, setEnps] = useState<number>(7);
  const [formVals, setFormVals] = useState<Record<string, string | number>>(
    buildDefaultFormValues
  );
  const [checkedIrritants, setCheckedIrritants] = useState<string[]>([]);
  const [checkedOvertime, setCheckedOvertime] = useState<string[]>([]);
  const [comPos, setComPos] = useState("");
  const [comNeg, setComNeg] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // Charger depuis localStorage au montage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RpsReportState;
        if (parsed && Array.isArray(parsed.rows)) {
          setState(
            initialClientName
              ? { ...parsed, client: initialClientName, isDemo: false }
              : parsed
          );
          setHydrated(true);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, [initialClientName]);

  // Mettre à jour le client si envoyé depuis un contact CRM
  useEffect(() => {
    if (initialClientName && hydrated) {
      setState((prev) => ({
        ...prev,
        client: initialClientName,
        isDemo: false,
      }));
    }
  }, [initialClientName, hydrated]);

  // Persistance automatique dans localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota error
    }
  }, [state, hydrated]);

  const originUrl =
    typeof window !== "undefined" ? window.location.origin : "";

  const reportDocHtml = useMemo(
    () => build14PagesStandaloneHtml(state, originUrl),
    [state, originUrl]
  );

  // Actions
  const handleAddRespondent = () => {
    const rec: RpsRespondentRow = {
      ID_Anonyme: `R${String(state.rows.length + 1).padStart(3, "0")}`,
      Service: service.trim() || "Équipe globale",
      Statut: statut,
      Anciennete: anciennete,
      eNPS: Math.max(0, Math.min(10, Number(enps) || 0)),
      Irritants_QCM: checkedIrritants.join("; "),
      Debordements_Horaires_QCM: checkedOvertime.join("; "),
      Commentaire_Points_Forts: comPos.trim(),
      Commentaire_Ameliorations: comNeg.trim(),
      ...formVals,
    };
    setState((prev) => {
      const nextRows = [...prev.rows, rec];
      return {
        ...prev,
        rows: nextRows,
        invites: Math.max(prev.invites, nextRows.length),
      };
    });
    setFormVals(buildDefaultFormValues());
    setCheckedIrritants([]);
    setCheckedOvertime([]);
    setComPos("");
    setComNeg("");
    setEnps(7);
    showToast(`Répondant ${rec.ID_Anonyme} enregistré !`);
  };

  const handleRemoveRespondent = (idx: number) => {
    setState((prev) => ({
      ...prev,
      rows: prev.rows.filter((_, i) => i !== idx),
    }));
    showToast("Répondant supprimé.");
  };

  const handleLoadDemo = () => {
    setState((prev) => ({
      ...prev,
      invites: 45,
      isDemo: true,
      rows: JSON.parse(JSON.stringify(RPS_DEMO_ROWS)) as RpsRespondentRow[],
    }));
    showToast("38 répondants de démonstration chargés !");
  };

  const handleClear = () => {
    if (
      !confirm(
        "Vider tous les répondants pour démarrer une nouvelle enquête client vierge ?"
      )
    )
      return;
    setState((prev) => ({ ...prev, rows: [], isDemo: false }));
    showToast("Dossier vidé : prêt pour vos saisies client.");
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Dossier-Diagnostic-RPS-${state.client.replace(/[^a-z0-9]/gi, "_")}.json`;
    a.click();
    showToast("Dossier JSON sauvegardé !");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || "");
        if (f.name.endsWith(".json")) {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            setState((prev) => ({ ...prev, rows: parsed, isDemo: false }));
          } else if (parsed && Array.isArray(parsed.rows)) {
            setState(parsed as RpsReportState);
          }
        } else {
          const lines = text
            .replace(/^\uFEFF/, "")
            .split(/\r?\n/)
            .filter((l) => l.trim());
          const sep = lines[0].includes(";") ? ";" : ",";
          const parseLine = (l: string) => {
            const out: string[] = [];
            let cur = "";
            let inQ = false;
            for (let i = 0; i < l.length; i++) {
              const ch = l[i];
              if (ch === '"') {
                if (inQ && l[i + 1] === '"') {
                  cur += '"';
                  i++;
                } else inQ = !inQ;
              } else if (ch === sep && !inQ) {
                out.push(cur.trim());
                cur = "";
              } else cur += ch;
            }
            out.push(cur.trim());
            return out;
          };
          const hdrs = parseLine(lines[0]);
          const forbidden = new Set([
            "nom",
            "prenom",
            "prénom",
            "email",
            "mail",
            "telephone",
            "téléphone",
            "matricule",
          ]);
          const rows: RpsRespondentRow[] = [];
          for (let i = 1; i < lines.length; i++) {
            const vals = parseLine(lines[i]);
            const obj: RpsRespondentRow = {};
            hdrs.forEach((h, idx) => {
              if (!forbidden.has(h.toLowerCase())) obj[h] = vals[idx] ?? "";
            });
            rows.push(obj);
          }
          setState((prev) => ({
            ...prev,
            rows,
            invites: Math.max(prev.invites, rows.length),
            isDemo: false,
          }));
        }
        showToast("Fichier importé avec succès (colonnes nominatives exclues RGPD) !");
      } catch (err) {
        showToast(
          "Impossible de lire ce fichier : " +
            (err instanceof Error ? err.message : "format invalide")
        );
      }
      e.target.value = "";
    };
    reader.readAsText(f, "utf-8");
  };

  // Export PDF 14 pages PROPRE (fenêtre dédiée 100% isolée de la sidebar /admin)
  const handleExportPdf = () => {
    if (state.rows.length === 0) {
      showToast("Ajoutez au moins 1 répondant ou chargez la démo avant d'exporter.");
      return;
    }
    const w = window.open("", "_blank");
    if (w) {
      w.document.open();
      w.document.write(reportDocHtml);
      w.document.close();
      w.focus();
      setTimeout(() => {
        w.print();
      }, 450);
    } else if (iframeRef.current?.contentWindow) {
      setSubTab("preview");
      setTimeout(() => {
        iframeRef.current?.contentWindow?.focus();
        iframeRef.current?.contentWindow?.print();
      }, 300);
    } else {
      showToast("Autorisez l'ouverture de fenêtre pour lancer l'export PDF.");
    }
  };

  const renderQuestionGroup = (title: string, qs: RpsQuestion[], accentBg: string) => (
    <div key={title} className="mb-4">
      <div
        className="px-3.5 py-2 rounded-t-lg text-white text-xs font-extrabold uppercase tracking-wider"
        style={{ backgroundColor: accentBg }}
      >
        {title}
      </div>
      <div className="border border-t-0 border-slate-200 rounded-b-lg divide-y divide-slate-100 bg-white">
        {qs.map((q) => {
          const val = formVals[q.code];
          return (
            <div
              key={q.code}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3.5 py-2 text-xs text-[#0B192C] hover:bg-slate-50"
            >
              <div>
                <strong className="text-[#0B192C]">{q.code}</strong> — {q.label}
                {q.reversed && q.scale_max > 1 && (
                  <span className="ml-1.5 text-[10px] text-slate-500">
                    (inversée auto)
                  </span>
                )}
              </div>
              <div className="inline-flex gap-1 shrink-0">
                {q.scale_max === 1
                  ? ["Non", "Oui"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setFormVals((prev) => ({ ...prev, [q.code]: opt }))
                        }
                        className={`px-2.5 py-1 rounded text-xs font-bold border cursor-pointer transition ${
                          val === opt
                            ? opt === "Oui"
                              ? "bg-[#D94826] text-white border-[#D94826]"
                              : "bg-[#0F5C45] text-white border-[#0F5C45]"
                            : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {opt}
                      </button>
                    ))
                  : Array.from({ length: q.scale_max }, (_, i) => i + 1).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() =>
                          setFormVals((prev) => ({ ...prev, [q.code]: k }))
                        }
                        className={`w-7 h-7 rounded text-xs font-bold border cursor-pointer transition ${
                          Number(val) === k
                            ? "bg-[#0F5C45] text-white border-[#0F5C45]"
                            : "bg-white text-slate-700 border-slate-300 hover:border-slate-500"
                        }`}
                      >
                        {k}
                      </button>
                    ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-[#F5F4F0] text-[#0B192C] rounded-lg overflow-hidden border border-slate-300 shadow-sm">
      {/* EN-TÊTE STUDIO RAPPORT RPS */}
      <div className="bg-[#0B192C] text-white border-b-4 border-[#B88A65] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold tracking-[0.08em] uppercase text-sm sm:text-base">
              📊 STUDIO RAPPORT DIAGNOSTIC RPS (14 PAGES PDF)
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0F5C45]/50 border border-emerald-400/60 text-emerald-200">
              BLF-REPORT INTÉGRÉ
            </span>
          </div>
          <p className="text-xs text-slate-300 mt-0.5">
            Sans PowerShell · Sans Excel · Calcul Gollac, Karasek-Johnson, UWES, eNPS, anonymat RGPD (n ≥ 5) &amp; Plan C.O.M.E.S.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onBackToCrm && (
            <button
              type="button"
              onClick={onBackToCrm}
              className="px-3 py-1.5 rounded-lg border border-white/30 text-white hover:bg-white/10 text-xs font-bold cursor-pointer"
            >
              ← Retour CRM Contacts
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubTab("entry")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition ${
              subTab === "entry"
                ? "bg-white text-[#0B192C] border-white"
                : "bg-transparent text-white border-white/30 hover:bg-white/10"
            }`}
          >
            1. Saisie &amp; Données ({state.rows.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab("preview")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer border transition ${
              subTab === "preview"
                ? "bg-white text-[#0B192C] border-white"
                : "bg-transparent text-white border-white/30 hover:bg-white/10"
            }`}
          >
            2. Aperçu Rapport (14 pages)
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            className="px-4 py-1.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer shadow"
          >
            🖨 Exporter en PDF (14 pages)
          </button>
        </div>
      </div>

      {/* ONGLET 1 : PARAMÈTRES & SAISIE DIRECTE */}
      {subTab === "entry" && (
        <div className="p-5 space-y-5">
          {/* Paramètres du dossier client */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-sm text-[#0B192C]">
                  Paramètres du Diagnostic Client
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Renseignez l&apos;entreprise analysée, saisissez vos réponses (ou chargez la démo) puis cliquez sur <strong>« Exporter en PDF (14 pages) »</strong>.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleLoadDemo}
                  className="px-3 py-1.5 rounded-lg bg-[#B88A65] hover:bg-[#9b704c] text-white text-xs font-bold cursor-pointer"
                >
                  ⚡ Charger démo (38 répondants)
                </button>
                <label className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-[#0B192C] text-xs font-bold cursor-pointer">
                  📥 Importer (.json / .csv)
                  <input
                    type="file"
                    accept=".json,.csv"
                    className="hidden"
                    onChange={handleImportFile}
                  />
                </label>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-[#0B192C] text-xs font-bold cursor-pointer"
                >
                  💾 Sauvegarder (.json)
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 text-xs font-bold cursor-pointer"
                >
                  🗑 Vider
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Entreprise / Organisation cliente *
                </label>
                <input
                  type="text"
                  value={state.client}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, client: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-[#0B192C]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Période d&apos;enquête
                </label>
                <input
                  type="text"
                  value={state.period}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, period: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-[#0B192C]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Collaborateurs invités
                </label>
                <input
                  type="number"
                  min={1}
                  value={state.invites}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      invites: Math.max(1, parseInt(e.target.value, 10) || 1),
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs text-[#0B192C]"
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 w-full px-3 py-2 rounded-lg bg-amber-50 border border-amber-300 text-xs font-semibold text-amber-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={state.isDemo}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, isDemo: e.target.checked }))
                    }
                  />
                  Bandeau « Spécimen / Simulé »
                </label>
              </div>
            </div>
          </div>

          {/* Répondants enregistrés */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-extrabold text-sm text-[#0B192C]">
                  Répondants anonymisés dans ce dossier ({state.rows.length})
                </h3>
                <p className="text-xs text-slate-500">
                  Anonymat RGPD automatique : aucun nom/email stocké, tout service &lt; 5 répondants est fusionné.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubTab("preview")}
                className="px-3.5 py-1.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-bold cursor-pointer"
              >
                👁 Ouvrir l&apos;aperçu 14 pages →
              </button>
            </div>
            <div className="max-h-56 overflow-auto border border-slate-200 rounded-lg">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-[#0B192C] text-white sticky top-0">
                  <tr>
                    <th className="px-3 py-2">ID</th>
                    <th className="px-3 py-2">Service</th>
                    <th className="px-3 py-2">Statut</th>
                    <th className="px-3 py-2">Ancienneté</th>
                    <th className="px-3 py-2">eNPS</th>
                    <th className="px-3 py-2">Signaux</th>
                    <th className="px-3 py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.rows.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-6 text-center text-slate-500">
                        Aucun répondant saisi. Ajoutez des réponses ci-dessous ou cliquez sur « Charger démo ».
                      </td>
                    </tr>
                  ) : (
                    state.rows.map((r, i) => {
                      const hasSig =
                        String(r.SIG_AGRESS || "").toLowerCase() === "oui" ||
                        String(r.SIG_HARC_M || "").toLowerCase() === "oui" ||
                        String(r.SIG_HARC_S || "").toLowerCase() === "oui";
                      return (
                        <tr key={i} className="hover:bg-slate-50">
                          <td className="px-3 py-1.5 font-bold">
                            {String(r.ID_Anonyme || `R${i + 1}`)}
                          </td>
                          <td className="px-3 py-1.5">{String(r.Service || "Équipe globale")}</td>
                          <td className="px-3 py-1.5">{String(r.Statut || "Collaborateur")}</td>
                          <td className="px-3 py-1.5">{String(r.Anciennete || "—")}</td>
                          <td className="px-3 py-1.5 font-bold">{String(r.eNPS ?? "—")}/10</td>
                          <td
                            className={`px-3 py-1.5 font-bold ${
                              hasSig ? "text-red-700" : "text-emerald-700"
                            }`}
                          >
                            {hasSig ? "⚠ Signal" : "RAS"}
                          </td>
                          <td className="px-3 py-1.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleRemoveRespondent(i)}
                              className="px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 text-[11px] font-bold cursor-pointer"
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Saisie directe d'un répondant */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-extrabold text-sm text-[#0B192C]">
                  + Saisir un nouveau répondant directement ici (sans Excel)
                </h3>
                <p className="text-xs text-slate-600">
                  Gollac / UWES : 1 = Pas du tout d&apos;accord → 5 = Tout à fait d&apos;accord · Karasek : 1 → 4.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormVals(buildDefaultFormValues())}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                ↺ Réinitialiser à Neutre
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Service / Équipe
                </label>
                <input
                  type="text"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Statut
                </label>
                <select
                  value={statut}
                  onChange={(e) => setStatut(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Collaborateur">Collaborateur</option>
                  <option value="Manager">Manager</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Ancienneté
                </label>
                <select
                  value={anciennete}
                  onChange={(e) => setAnciennete(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option>Moins de 2 ans</option>
                  <option>2 à 5 ans</option>
                  <option>5 à 10 ans</option>
                  <option>Plus de 10 ans</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  eNPS (0 à 10)
                </label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={enps}
                  onChange={(e) => setEnps(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            </div>

            {Object.entries(RPS_SCHEMA.gollacAxes).map(([ax, lbl]) =>
              renderQuestionGroup(
                `Gollac ${ax} — ${lbl} (1 à 5)`,
                RPS_SCHEMA.gollac.filter((q) => q.axis === ax),
                RPS_SCHEMA.gollacColors[ax]
              )
            )}
            {renderQuestionGroup(
              "Karasek-Johnson — Exigence (1 à 4)",
              RPS_SCHEMA.kEx,
              "#0B192C"
            )}
            {renderQuestionGroup(
              "Karasek-Johnson — Latitude & Compétences (1 à 4)",
              [...RPS_SCHEMA.kLat, ...RPS_SCHEMA.kComp],
              "#1E3A5F"
            )}
            {renderQuestionGroup(
              "Karasek-Johnson — Soutien Manager & Collègues (1 à 4)",
              RPS_SCHEMA.kSou,
              "#0F5C45"
            )}
            {renderQuestionGroup(
              "Engagement UWES & Appartenance (1 à 5)",
              [...RPS_SCHEMA.uwes, ...RPS_SCHEMA.app],
              "#B88A65"
            )}
            {renderQuestionGroup(
              "Veille Signaux Critiques — Agressions & Harcèlement (Oui / Non)",
              RPS_SCHEMA.signals,
              "#D94826"
            )}

            {/* Irritants & débordements */}
            <div className="mt-5 space-y-3">
              <div className="px-3.5 py-2 rounded-lg bg-[#B88A65] text-white text-xs font-extrabold uppercase tracking-wider">
                Irritants terrain (QCM) &amp; Débordements horaires
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {RPS_SCHEMA.irritants.map((it) => (
                  <label
                    key={it}
                    className="flex items-start gap-2 p-2 rounded bg-slate-50 border border-slate-200 text-xs cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checkedIrritants.includes(it)}
                      onChange={(e) =>
                        setCheckedIrritants((prev) =>
                          e.target.checked
                            ? [...prev, it]
                            : prev.filter((x) => x !== it)
                        )
                      }
                    />
                    <span>{it}</span>
                  </label>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
                {RPS_SCHEMA.overtime.map((it) => (
                  <label
                    key={it}
                    className="flex items-start gap-2 p-2 rounded bg-amber-50/60 border border-amber-200 text-xs cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checkedOvertime.includes(it)}
                      onChange={(e) =>
                        setCheckedOvertime((prev) =>
                          e.target.checked
                            ? [...prev, it]
                            : prev.filter((x) => x !== it)
                        )
                      }
                    />
                    <span>{it}</span>
                  </label>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Verbatim libre — Points forts (anonymisé auto)
                  </label>
                  <textarea
                    rows={2}
                    value={comPos}
                    onChange={(e) => setComPos(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Verbatim libre — Pistes d&apos;amélioration (anonymisé auto)
                  </label>
                  <textarea
                    rows={2}
                    value={comNeg}
                    onChange={(e) => setComNeg(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleAddRespondent}
                className="px-5 py-2.5 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer shadow"
              >
                ✓ Enregistrer ce répondant &amp; passer au suivant
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ONGLET 2 : APERÇU 14 PAGES A4 ISOLÉ DANS IFRAME */}
      {subTab === "preview" && (
        <div className="p-4 space-y-3">
          <div className="bg-amber-50 border border-amber-300 border-l-4 border-l-amber-600 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-950">
            <div>
              <strong>💡 Export PDF 14 pages en 1 clic :</strong> cliquez sur <em>« Exporter en PDF »</em>, choisissez <strong>« Enregistrer au format PDF »</strong>, <strong>Marges = Aucune</strong> et <strong>Graphiques d&apos;arrière-plan = Activé</strong>. Seules les 14 pages A4 sont imprimées (sans l&apos;interface admin).
            </div>
            <button
              type="button"
              onClick={handleExportPdf}
              className="px-4 py-2 rounded-lg bg-[#0F5C45] hover:bg-[#0a4533] text-white text-xs font-extrabold cursor-pointer shrink-0"
            >
              🖨 Exporter le PDF (14 pages)
            </button>
          </div>

          <iframe
            ref={iframeRef}
            title="Aperçu Rapport Diagnostic RPS 14 pages"
            srcDoc={reportDocHtml}
            className="w-full h-[78vh] min-h-[680px] rounded-lg border border-slate-300 bg-[#E9E7E0]"
          />
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0B192C] text-white text-xs font-bold px-4 py-3 rounded-lg border-l-4 border-emerald-400 shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
