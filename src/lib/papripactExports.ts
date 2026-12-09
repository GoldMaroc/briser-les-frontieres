import ExcelJS from "exceljs";
import type { Content, TDocumentDefinitions, TableCell } from "pdfmake/interfaces";
import {
  CATEGORIES_RISQUE,
  CLAUSE_PERIMETRE_BLF,
  COTATIONS_DUERP,
  ORIGINES_DEMANDE,
  PILIERS_COMES,
  STATUTS_ACTION,
  computePapripactKpis,
  type PapripactDossier,
} from "./papripactTypes";

function fmtEuro(n: number): string {
  const rounded = Math.round((Number(n) || 0) * 100) / 100;
  return (
    rounded
      .toFixed(rounded % 1 === 0 ? 0 : 2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ")
      .replace(".", ",") + " €"
  );
}

function fmtHours(n: number): string {
  const val = Math.round((Number(n) || 0) * 10) / 10;
  return `${String(val).replace(".", ",")} h`;
}

function fmtSiretDisplay(siret: string): string {
  const digits = (siret || "").replace(/\D/g, "");
  if (digits.length === 14) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  }
  return siret || "Non renseigné";
}

function fmtDateFr(iso: string): string {
  if (!iso) return "—";
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }
  return iso;
}

// ==============================================================================
// 1. EXPORT CSV (UTF-8 avec BOM, séparateur ';', RFC 4180)
// ==============================================================================
export function generatePapripactCsv(dossier: PapripactDossier): string {
  const headers = [
    "Reference_Dossier",
    "Raison_Sociale",
    "SIRET",
    "Exercice_Annee",
    "Statut_Dossier",
    "Code_Action",
    "Categorie_Risque",
    "Facteurs_Gollac",
    "Pilier_COMES",
    "Unite_Travail",
    "Risque_Identifie",
    "Cotation_DUERP",
    "Penibilite_L4161",
    "Mesure_Prevention",
    "Conditions_Execution",
    "Ressources_Mobilisees",
    "Heures_Internes",
    "Cout_Estime_HT",
    "Cout_Realise_HT",
    "Indicateurs_Resultat",
    "Pilote_Action",
    "Date_Debut",
    "Date_Echeance",
    "Statut_Action",
    "Origine_Demande",
  ];

  const esc = (val: unknown): string => {
    const s = String(val ?? "").replace(/\r\n/g, "\n");
    if (s.includes(";") || s.includes('"') || s.includes("\n")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = (dossier.actions || []).map((a) =>
    [
      dossier.reference_dossier,
      dossier.raison_sociale,
      dossier.siret,
      dossier.exercice_annee,
      dossier.statut_dossier,
      a.code_action,
      a.categorie_risque,
      (a.facteur_gollac || []).join(" | "),
      a.pilier_comes,
      a.unite_travail,
      a.risque_identifie,
      a.cotation_duerp,
      a.facteur_penibilite_l4161 ? "Oui" : "Non",
      a.mesure_prevention,
      a.conditions_execution,
      a.ressources_mobilisees,
      a.heures_internes,
      a.cout_estime_ht,
      a.cout_realise_ht,
      a.indicateurs_resultat,
      a.pilote_action,
      a.date_debut,
      a.date_echeance,
      a.statut_action,
      a.origine_demande,
    ]
      .map(esc)
      .join(";")
  );

  return "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
}

// ==============================================================================
// 2. EXPORT XML (UTF-8, hiérarchique, archivage pérenne 40 ans & SIRH/ERP)
// ==============================================================================
function xmlEsc(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function tag(name: string, value: unknown, indent = 4): string {
  return `${" ".repeat(indent)}<${name}>${xmlEsc(value)}</${name}>`;
}

export function generatePapripactXml(dossier: PapripactDossier): string {
  const kpi = computePapripactKpis(dossier);
  const generatedAt = new Date().toISOString();
  const c = dossier.cse;

  const actionsXml = (dossier.actions || [])
    .map((a) => {
      const gollacItems = (a.facteur_gollac || [])
        .map((g) => `        <facteur>${xmlEsc(g)}</facteur>`)
        .join("\n");
      return [
        `    <action id="${xmlEsc(a.code_action)}" ordre="${a.ordre}">`,
        tag("code_action", a.code_action, 6),
        tag("categorie_risque", a.categorie_risque, 6),
        `      <facteurs_gollac>\n${gollacItems}\n      </facteurs_gollac>`,
        tag("pilier_comes", a.pilier_comes, 6),
        tag("unite_travail", a.unite_travail, 6),
        tag("risque_identifie", a.risque_identifie, 6),
        tag("cotation_duerp", a.cotation_duerp, 6),
        tag("facteur_penibilite_l4161", a.facteur_penibilite_l4161 ? "true" : "false", 6),
        tag("mesure_prevention", a.mesure_prevention, 6),
        tag("conditions_execution", a.conditions_execution, 6),
        tag("ressources_mobilisees", a.ressources_mobilisees, 6),
        tag("heures_internes", a.heures_internes, 6),
        tag("cout_estime_ht", a.cout_estime_ht, 6),
        tag("cout_realise_ht", a.cout_realise_ht, 6),
        tag("indicateurs_resultat", a.indicateurs_resultat, 6),
        tag("pilote_action", a.pilote_action, 6),
        tag("date_debut", a.date_debut, 6),
        tag("date_echeance", a.date_echeance, 6),
        tag("statut_action", a.statut_action, 6),
        tag("origine_demande", a.origine_demande, 6),
        `    </action>`,
      ].join("\n");
    })
    .join("\n");

  const inexXml = (dossier.inexecutions || [])
    .map((inex) =>
      [
        `    <inexecution ref="${xmlEsc(inex.ref_action)}">`,
        tag("ref_action", inex.ref_action, 6),
        tag("origine", inex.origine, 6),
        tag("intitule_mesure", inex.intitule_mesure, 6),
        tag("motif_non_execution", inex.motif_non_execution, 6),
        tag("decision", inex.decision, 6),
        tag("nouvelle_echeance", inex.nouvelle_echeance, 6),
        `    </inexecution>`,
      ].join("\n")
    )
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<papripact version="1.0" generatedAt="${xmlEsc(generatedAt)}" norme="CodeTravail-L4121-3-1">`,
    `  <etablissement>`,
    tag("reference_dossier", dossier.reference_dossier, 4),
    tag("version_dossier", dossier.version, 4),
    tag("statut_dossier", dossier.statut_dossier, 4),
    tag("est_extrait_blf", dossier.est_extrait_blf ? "true" : "false", 4),
    tag("raison_sociale", dossier.raison_sociale, 4),
    tag("siret", dossier.siret, 4),
    tag("etablissement_site", dossier.etablissement_site, 4),
    tag("effectif_moyen_annuel", dossier.effectif_moyen_annuel, 4),
    tag(
      "regime_legal",
      dossier.effectif_moyen_annuel >= 50
        ? "PAPRIPACT obligatoire (art. L. 4121-3-1)"
        : "Liste d'actions de prévention consignée au DUERP (art. L. 4121-3)",
      4
    ),
    tag("exercice_annee", dossier.exercice_annee, 4),
    tag("duerp_version", dossier.duerp_version, 4),
    tag("duerp_date_maj", dossier.duerp_date_maj, 4),
    tag("employeur_nom", dossier.employeur_nom, 4),
    tag("employeur_fonction", dossier.employeur_fonction, 4),
    tag("pilote_nom", dossier.pilote_nom, 4),
    tag("pilote_fonction", dossier.pilote_fonction, 4),
    tag("intervenants_associes", dossier.intervenants_associes, 4),
    `  </etablissement>`,
    `  <synthese_financiere_et_kpi>`,
    tag("actions_planifiees", kpi.totalActions, 4),
    tag("actions_faites", kpi.doneCount, 4),
    tag("actions_en_cours", kpi.inProgressCount, 4),
    tag("actions_a_faire", kpi.todoCount, 4),
    tag("actions_reportees", kpi.postponedCount, 4),
    tag("taux_execution_pct", kpi.completionRate, 4),
    tag("budget_previsionnel_ht", kpi.budgetEstimeTotal, 4),
    tag("budget_realise_ht", kpi.budgetRealiseTotal, 4),
    tag("ecart_budgetaire_ht", kpi.ecartBudgetaire, 4),
    tag("subventions_carsat_fipu_ht", kpi.subventions, 4),
    tag("reste_a_charge_net_ht", kpi.resteAChargeNet, 4),
    tag("total_heures_internes", kpi.totalHeuresInternes, 4),
    tag("completude_legale_pct", kpi.legalCompletenessPct, 4),
    `  </synthese_financiere_et_kpi>`,
    `  <programme_actions>`,
    actionsXml,
    `  </programme_actions>`,
    `  <consultation_cse>`,
    tag("date_transmission_cse", c.date_transmission_cse, 4),
    tag("date_reunion_cse", c.date_reunion_cse, 4),
    tag("reference_pv_cse", c.reference_pv_cse, 4),
    tag("avis_cse", c.avis_cse, 4),
    tag("ordre_priorite_cse", c.ordre_priorite_cse, 4),
    tag("mesures_supplementaires_cse", c.mesures_supplementaires_cse, 4),
    `  </consultation_cse>`,
    `  <annexe_inexecutions>`,
    inexXml,
    `  </annexe_inexecutions>`,
    `  <diffusion_et_archivage>`,
    tag("diffusion_cse_statut", c.diff_cse_statut, 4),
    tag("diffusion_cse_date", c.diff_cse_date, 4),
    tag("transmission_spsti_statut", c.diff_spsti_statut, 4),
    tag("transmission_spsti_date", c.diff_spsti_date, 4),
    tag("disposition_inspection_carsat_statut", c.diff_inspection_statut, 4),
    tag("disposition_inspection_carsat_emplacement", c.diff_inspection_emplacement, 4),
    tag("archivage_40ans_statut", c.archivage_40ans_statut, 4),
    tag("archivage_40ans_reference", c.archivage_40ans_ref, 4),
    tag("signature_lieu", c.signature_lieu, 4),
    tag("signature_date", c.signature_date, 4),
    `  </diffusion_et_archivage>`,
    `  <clause_perimetre_blf>${xmlEsc(CLAUSE_PERIMETRE_BLF)}</clause_perimetre_blf>`,
    `</papripact>`,
  ].join("\n");
}

// ==============================================================================
// 3. EXPORT EXCEL NATIF (.xlsx — 4 ONGLETS + VRAIES FORMULES + VALIDATIONS)
// ==============================================================================
export async function generatePapripactXlsx(dossier: PapripactDossier): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Briser les Frontières (BLF)";
  wb.created = new Date();
  wb.modified = new Date();

  const SLATE = "1E293B";
  const EMERALD = "0F5C45";
  const GOLD = "A67C52";
  const LIGHT = "F8FAFC";
  const CREAM = "F8F7F4";
  const BORDER = "CBD5E1";

  const thinBorder: Partial<ExcelJS.Borders> = {
    top: { style: "thin", color: { argb: BORDER } },
    left: { style: "thin", color: { argb: BORDER } },
    bottom: { style: "thin", color: { argb: BORDER } },
    right: { style: "thin", color: { argb: BORDER } },
  };

  const actions = dossier.actions || [];
  const lastDataRow = 4 + actions.length + 15; // 15 lignes vierges pré-formatées
  const totalRowNum = lastDataRow + 1;

  // --------------------------------------------------------------------------
  // ONGLET 1 : 1_Tableau_de_Bord
  // --------------------------------------------------------------------------
  const ws1 = wb.addWorksheet("1_Tableau_de_Bord", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });

  ws1.mergeCells("A1:F1");
  ws1.getCell("A1").value = `PAPRIPACT ${dossier.exercice_annee} — ${dossier.raison_sociale || "Entreprise"} (${dossier.reference_dossier})`;
  ws1.getCell("A1").font = { name: "Calibri", size: 14, bold: true, color: { argb: "FFFFFF" } };
  ws1.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws1.getCell("A1").alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws1.getRow(1).height = 30;

  ws1.mergeCells("A2:F2");
  ws1.getCell("A2").value = dossier.est_extrait_blf
    ? "Extrait — Volet Organisationnel & RPS à intégrer au PAPRIPACT global par l'employeur · Art. L. 4121-3-1 & L. 2312-27"
    : "Programme Annuel de Prévention des Risques Professionnels et d'Amélioration des Conditions de Travail · Art. L. 4121-3-1 & L. 2312-27";
  ws1.getCell("A2").font = { name: "Calibri", size: 10, italic: true, color: { argb: SLATE } };
  ws1.getCell("A2").fill = { type: "pattern", pattern: "solid", fgColor: { argb: CREAM } };
  ws1.getCell("A2").alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws1.getRow(2).height = 22;

  // Bloc Identification
  ws1.mergeCells("A4:F4");
  ws1.getCell("A4").value = "1. IDENTIFICATION & GOUVERNANCE DE L'ÉTABLISSEMENT";
  ws1.getCell("A4").font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFF" } };
  ws1.getCell("A4").fill = { type: "pattern", pattern: "solid", fgColor: { argb: EMERALD } };
  ws1.getRow(4).height = 24;

  const idRows: [string, string | number, string, string | number][] = [
    ["Raison sociale", dossier.raison_sociale, "SIRET (14 chiffres)", fmtSiretDisplay(dossier.siret)],
    ["Établissement / Site", dossier.etablissement_site, "Exercice", dossier.exercice_annee],
    [
      "Effectif moyen annuel",
      `${dossier.effectif_moyen_annuel} salariés (${dossier.effectif_moyen_annuel >= 50 ? "PAPRIPACT obligatoire L. 4121-3-1" : "Liste d'actions DUERP"})`,
      "Statut du dossier",
      `${dossier.statut_dossier} (v${dossier.version})`,
    ],
    ["DUERP source", `${dossier.duerp_version} — MAJ ${fmtDateFr(dossier.duerp_date_maj)}`, "Référence PV CSE", dossier.cse.reference_pv_cse || "En attente"],
    ["Employeur (Responsable légal)", `${dossier.employeur_nom} (${dossier.employeur_fonction})`, "Pilote / Référent prévention", `${dossier.pilote_nom} (${dossier.pilote_fonction})`],
    ["Intervenants associés", dossier.intervenants_associes, "Subventions CARSAT / FIPU (€ HT)", Number(dossier.subventions_carsat_fipu) || 0],
  ];

  idRows.forEach((vals, idx) => {
    const r = 5 + idx;
    ws1.getRow(r).height = 22;
    ws1.getCell(r, 1).value = vals[0];
    ws1.getCell(r, 1).font = { name: "Calibri", size: 10, bold: true, color: { argb: SLATE } };
    ws1.getCell(r, 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIGHT } };
    ws1.mergeCells(r, 2, r, 3);
    ws1.getCell(r, 2).value = vals[1];
    ws1.getCell(r, 4).value = vals[2];
    ws1.getCell(r, 4).font = { name: "Calibri", size: 10, bold: true, color: { argb: SLATE } };
    ws1.getCell(r, 4).fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIGHT } };
    ws1.mergeCells(r, 5, r, 6);
    ws1.getCell(r, 5).value = vals[3];
    if (idx === 5) {
      ws1.getCell(r, 5).numFmt = '#,##0 "€"';
      ws1.getCell(r, 5).font = { name: "Calibri", size: 10, bold: true, color: { argb: EMERALD } };
    }
    for (let c = 1; c <= 6; c++) {
      ws1.getCell(r, c).border = thinBorder;
      ws1.getCell(r, c).alignment = { vertical: "middle", horizontal: "left", wrapText: true };
    }
  });

  // Bloc KPIs dynamiques par VRAIES FORMULES EXCEL pointant vers '2_Programme_Actions'
  ws1.mergeCells("A12:F12");
  ws1.getCell("A12").value = "2. TABLEAU DE BORD & INDICATEURS TEMPS RÉEL (FORMULES DYNAMIQUES)";
  ws1.getCell("A12").font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFF" } };
  ws1.getCell("A12").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws1.getRow(12).height = 24;

  const actRangeCode = `'2_Programme_Actions'!$A$5:$A$${lastDataRow}`;
  const actRangeStatus = `'2_Programme_Actions'!$S$5:$S$${lastDataRow}`;
  const actRangeHours = `'2_Programme_Actions'!$L$5:$L$${lastDataRow}`;
  const actRangeEst = `'2_Programme_Actions'!$M$5:$M$${lastDataRow}`;
  const actRangeReal = `'2_Programme_Actions'!$N$5:$N$${lastDataRow}`;
  const actRangeCat = `'2_Programme_Actions'!$B$5:$B$${lastDataRow}`;

  const kpiFormulas: { label: string; formula: string; numFmt: string }[] = [
    { label: "Actions planifiées", formula: `COUNTA(${actRangeCode})`, numFmt: "0" },
    { label: "Taux d'exécution (% Fait)", formula: `IFERROR(COUNTIF(${actRangeStatus},"Fait")/COUNTA(${actRangeCode}),0)`, numFmt: "0.0%" },
    { label: "Budget prévisionnel total (€ HT)", formula: `SUM(${actRangeEst})`, numFmt: '#,##0 "€"' },
    { label: "Budget réalisé total (€ HT)", formula: `SUM(${actRangeReal})`, numFmt: '#,##0 "€"' },
    { label: "Écart budgétaire (Prévu - Réalisé)", formula: `B15-B16`, numFmt: '#,##0 "€"' },
    { label: "Reste à charge net (Prévu - Subventions)", formula: `MAX(0,B15-E10)`, numFmt: '#,##0 "€"' },
    { label: "Total heures internes mobilisées", formula: `SUM(${actRangeHours})`, numFmt: '0.0 "h"' },
  ];

  kpiFormulas.forEach((k, idx) => {
    const r = 13 + idx;
    ws1.getRow(r).height = 22;
    ws1.getCell(r, 1).value = k.label;
    ws1.getCell(r, 1).font = { name: "Calibri", size: 10, bold: true, color: { argb: SLATE } };
    ws1.getCell(r, 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIGHT } };
    ws1.getCell(r, 2).value = { formula: k.formula };
    ws1.getCell(r, 2).numFmt = k.numFmt;
    ws1.getCell(r, 2).font = { name: "Calibri", size: 11, bold: true, color: { argb: EMERALD } };
    ws1.getCell(r, 2).alignment = { horizontal: "right", vertical: "middle" };
    ws1.getCell(r, 1).border = thinBorder;
    ws1.getCell(r, 2).border = thinBorder;
  });

  // Synthèse par Statut (Colonnes D-F, lignes 13..17)
  ws1.getCell("D13").value = "Répartition par Statut";
  ws1.getCell("E13").value = "Nb actions";
  ws1.getCell("F13").value = "Part (%)";
  ["D13", "E13", "F13"].forEach((addr) => {
    ws1.getCell(addr).font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
    ws1.getCell(addr).fill = { type: "pattern", pattern: "solid", fgColor: { argb: GOLD } };
    ws1.getCell(addr).alignment = { horizontal: "center", vertical: "middle" };
    ws1.getCell(addr).border = thinBorder;
  });

  STATUTS_ACTION.forEach((st, idx) => {
    const r = 14 + idx;
    ws1.getCell(r, 4).value = st;
    ws1.getCell(r, 5).value = { formula: `COUNTIF(${actRangeStatus},"${st}")` };
    ws1.getCell(r, 6).value = { formula: `IFERROR(E${r}/$B$13,0)` };
    ws1.getCell(r, 6).numFmt = "0.0%";
    for (let c = 4; c <= 6; c++) {
      ws1.getCell(r, c).border = thinBorder;
      ws1.getCell(r, c).alignment = { horizontal: c === 4 ? "left" : "right", vertical: "middle" };
    }
  });

  // Synthèse budgétaire par Catégorie (Lignes 21..27)
  ws1.mergeCells("A21:F21");
  ws1.getCell("A21").value = "3. VENTILATION BUDGÉTAIRE PAR CATÉGORIE DE RISQUE (FORMULES SUMIF)";
  ws1.getCell("A21").font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFF" } };
  ws1.getCell("A21").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws1.getRow(21).height = 24;

  const catHeaders = ["Catégorie de risque", "Nb actions", "Heures internes", "Budget Prévu (€ HT)", "Budget Réalisé (€ HT)", "Écart (€ HT)"];
  ws1.getRow(22).height = 22;
  catHeaders.forEach((h, i) => {
    const cell = ws1.getCell(22, i + 1);
    cell.value = h;
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: EMERALD } };
    cell.alignment = { horizontal: "center", vertical: "middle" };
    cell.border = thinBorder;
  });

  CATEGORIES_RISQUE.forEach((cat, idx) => {
    const r = 23 + idx;
    ws1.getRow(r).height = 21;
    ws1.getCell(r, 1).value = cat;
    ws1.getCell(r, 2).value = { formula: `COUNTIF(${actRangeCat},"${cat}")` };
    ws1.getCell(r, 3).value = { formula: `SUMIF(${actRangeCat},"${cat}",${actRangeHours})` };
    ws1.getCell(r, 3).numFmt = '0.0 "h"';
    ws1.getCell(r, 4).value = { formula: `SUMIF(${actRangeCat},"${cat}",${actRangeEst})` };
    ws1.getCell(r, 4).numFmt = '#,##0 "€"';
    ws1.getCell(r, 5).value = { formula: `SUMIF(${actRangeCat},"${cat}",${actRangeReal})` };
    ws1.getCell(r, 5).numFmt = '#,##0 "€"';
    ws1.getCell(r, 6).value = { formula: `D${r}-E${r}` };
    ws1.getCell(r, 6).numFmt = '#,##0 "€"';
    for (let c = 1; c <= 6; c++) {
      ws1.getCell(r, c).border = thinBorder;
      ws1.getCell(r, c).alignment = { horizontal: c === 1 ? "left" : "right", vertical: "middle" };
    }
  });

  // Clause juridique en bas d'onglet 1
  ws1.mergeCells("A30:F32");
  ws1.getCell("A30").value = CLAUSE_PERIMETRE_BLF;
  ws1.getCell("A30").font = { name: "Calibri", size: 9, italic: true, color: { argb: "475569" } };
  ws1.getCell("A30").fill = { type: "pattern", pattern: "solid", fgColor: { argb: CREAM } };
  ws1.getCell("A30").alignment = { vertical: "middle", horizontal: "left", wrapText: true };
  ws1.getCell("A30").border = thinBorder;

  ws1.columns = [
    { width: 34 },
    { width: 22 },
    { width: 22 },
    { width: 28 },
    { width: 22 },
    { width: 20 },
  ];

  // --------------------------------------------------------------------------
  // ONGLET 2 : 2_Programme_Actions (19 colonnes + 15 lignes vierges + validations)
  // --------------------------------------------------------------------------
  const ws2 = wb.addWorksheet("2_Programme_Actions", {
    views: [{ state: "frozen", xSplit: 2, ySplit: 4 }],
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });

  ws2.mergeCells("A1:T1");
  ws2.getCell("A1").value = `PROGRAMME ANNUEL DES MESURES DE PRÉVENTION (PAPRIPACT ${dossier.exercice_annee}) — ${dossier.raison_sociale}`;
  ws2.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
  ws2.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws2.getCell("A1").alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws2.getRow(1).height = 28;

  ws2.mergeCells("A2:T2");
  ws2.getCell("A2").value = "15 lignes vierges pré-formatées sont disponibles ci-dessous avec menus déroulants. Les totaux et l'onglet 1_Tableau_de_Bord se mettent à jour automatiquement.";
  ws2.getCell("A2").font = { name: "Calibri", size: 9.5, italic: true, color: { argb: SLATE } };
  ws2.getCell("A2").fill = { type: "pattern", pattern: "solid", fgColor: { argb: CREAM } };
  ws2.getRow(2).height = 20;

  const actHeaders = [
    "Code",
    "Catégorie risque",
    "Facteur(s) Gollac",
    "Pilier C.O.M.E.S.",
    "Unité de travail",
    "Risque identifié (DUERP)",
    "Cotation DUERP",
    "Pénibilité L.4161-1",
    "Mesure de prévention",
    "Conditions d'exécution",
    "Ressources mobilisées",
    "Heures int.",
    "Coût estimé HT",
    "Coût réalisé HT",
    "Indicateurs de résultat",
    "Pilote",
    "Début",
    "Échéance",
    "Statut",
    "Origine",
  ];
  ws2.getRow(4).height = 28;
  actHeaders.forEach((h, i) => {
    const cell = ws2.getCell(4, i + 1);
    cell.value = h;
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: EMERALD } };
    cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
    cell.border = thinBorder;
  });

  actions.forEach((a, idx) => {
    const r = 5 + idx;
    ws2.getRow(r).height = 38;
    const vals = [
      a.code_action,
      a.categorie_risque,
      (a.facteur_gollac || []).join("; "),
      a.pilier_comes,
      a.unite_travail,
      a.risque_identifie,
      a.cotation_duerp,
      a.facteur_penibilite_l4161 ? "Oui" : "Non",
      a.mesure_prevention,
      a.conditions_execution,
      a.ressources_mobilisees,
      Number(a.heures_internes) || 0,
      Number(a.cout_estime_ht) || 0,
      Number(a.cout_realise_ht) || 0,
      a.indicateurs_resultat,
      a.pilote_action,
      a.date_debut,
      a.date_echeance,
      a.statut_action,
      a.origine_demande,
    ];
    vals.forEach((v, ci) => {
      const cell = ws2.getCell(r, ci + 1);
      cell.value = v;
      cell.font = { name: "Calibri", size: 9.5, bold: ci === 0, color: { argb: SLATE } };
      cell.border = thinBorder;
      cell.alignment = {
        vertical: "top",
        horizontal: [0, 6, 7, 16, 17, 18].includes(ci) ? "center" : [11, 12, 13].includes(ci) ? "right" : "left",
        wrapText: true,
      };
      if (ci === 11) cell.numFmt = '0.0 "h"';
      if (ci === 12 || ci === 13) cell.numFmt = '#,##0 "€"';
    });
  });

  // 15 lignes vierges pré-formatées + Data Validations sur toutes les lignes
  for (let r = 5 + actions.length; r <= lastDataRow; r++) {
    ws2.getRow(r).height = 24;
    for (let c = 1; c <= 20; c++) {
      const cell = ws2.getCell(r, c);
      cell.border = thinBorder;
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFFF" } };
      if (c === 12) cell.numFmt = '0.0 "h"';
      if (c === 13 || c === 14) cell.numFmt = '#,##0 "€"';
    }
  }

  for (let r = 5; r <= lastDataRow; r++) {
    ws2.getCell(r, 2).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`"${CATEGORIES_RISQUE.join(",")}"`],
    };
    ws2.getCell(r, 4).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`"${PILIERS_COMES.join(",")}"`],
    };
    ws2.getCell(r, 7).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`"${COTATIONS_DUERP.join(",")}"`],
    };
    ws2.getCell(r, 8).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: ['"Oui,Non"'],
    };
    ws2.getCell(r, 19).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`"${STATUTS_ACTION.join(",")}"`],
    };
    ws2.getCell(r, 20).dataValidation = {
      type: "list",
      allowBlank: true,
      formulae: [`"${ORIGINES_DEMANDE.join(",")}"`],
    };
  }

  // Mise en forme conditionnelle (Cotation DUERP & Statut)
  ws2.addConditionalFormatting({
    ref: `G5:G${lastDataRow}`,
    rules: [
      { type: "cellIs", operator: "equal", formulae: ['"Critique"'], priority: 1, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FEE2E2" } }, font: { bold: true, color: { argb: "991B1B" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"Élevée"'], priority: 2, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FFEDD5" } }, font: { bold: true, color: { argb: "9A3412" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"Modérée"'], priority: 3, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FEF3C7" } }, font: { bold: true, color: { argb: "92400E" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"Faible"'], priority: 4, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "DCFCE7" } }, font: { bold: true, color: { argb: "166534" } } } },
    ],
  });
  ws2.addConditionalFormatting({
    ref: `S5:S${lastDataRow}`,
    rules: [
      { type: "cellIs", operator: "equal", formulae: ['"Fait"'], priority: 5, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "DCFCE7" } }, font: { bold: true, color: { argb: "166534" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"En cours"'], priority: 6, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "DBEAFE" } }, font: { bold: true, color: { argb: "1E40AF" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"Reporté"'], priority: 7, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FEE2E2" } }, font: { bold: true, color: { argb: "991B1B" } } } },
      { type: "cellIs", operator: "equal", formulae: ['"À faire"'], priority: 8, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "F1F5F9" } }, font: { bold: true, color: { argb: "334155" } } } },
    ],
  });

  // Ligne de TOTAUX DYNAMIQUES
  ws2.getRow(totalRowNum).height = 26;
  ws2.getCell(totalRowNum, 1).value = "TOTAL";
  ws2.getCell(totalRowNum, 2).value = { formula: `COUNTA(A5:A${lastDataRow}) & " actions"` };
  ws2.getCell(totalRowNum, 12).value = { formula: `SUM(L5:L${lastDataRow})` };
  ws2.getCell(totalRowNum, 12).numFmt = '0.0 "h"';
  ws2.getCell(totalRowNum, 13).value = { formula: `SUM(M5:M${lastDataRow})` };
  ws2.getCell(totalRowNum, 13).numFmt = '#,##0 "€"';
  ws2.getCell(totalRowNum, 14).value = { formula: `SUM(N5:N${lastDataRow})` };
  ws2.getCell(totalRowNum, 14).numFmt = '#,##0 "€"';
  ws2.getCell(totalRowNum, 19).value = { formula: `IFERROR(COUNTIF(S5:S${lastDataRow},"Fait")/COUNTA(A5:A${lastDataRow}),0)` };
  ws2.getCell(totalRowNum, 19).numFmt = '0.0% "Fait"';
  for (let c = 1; c <= 20; c++) {
    const cell = ws2.getCell(totalRowNum, c);
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
    cell.border = thinBorder;
    cell.alignment = { vertical: "middle", horizontal: [12, 13, 14, 19].includes(c) ? "right" : "left" };
  }

  ws2.autoFilter = `A4:T${lastDataRow}`;
  const ws2Widths = [10, 22, 24, 16, 22, 28, 12, 12, 32, 30, 26, 11, 14, 14, 28, 18, 11, 11, 12, 18];
  ws2.columns = ws2Widths.map((w) => ({ width: w }));

  // --------------------------------------------------------------------------
  // ONGLET 3 : 3_Suivi_CSE_et_Inexecutions
  // --------------------------------------------------------------------------
  const ws3 = wb.addWorksheet("3_Suivi_CSE_et_Inexecutions", {
    pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });

  ws3.mergeCells("A1:F1");
  ws3.getCell("A1").value = `CONSULTATION CSE, ANNEXE DES INEXÉCUTIONS & DIFFUSION LÉGALE — ${dossier.raison_sociale} (${dossier.exercice_annee})`;
  ws3.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
  ws3.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws3.getRow(1).height = 28;

  const c = dossier.cse;
  const cseRows: [string, string][] = [
    ["Date de transmission au CSE", fmtDateFr(c.date_transmission_cse)],
    ["Date de réunion CSE / CSSCT", fmtDateFr(c.date_reunion_cse)],
    ["Référence PV CSE (Art. L. 2312-27)", c.reference_pv_cse || "—"],
    ["Avis rendu par le CSE", c.avis_cse],
    ["Ordre de priorité demandé par le CSE", c.ordre_priorite_cse || "Néant"],
    ["Mesures supplémentaires demandées par le CSE", c.mesures_supplementaires_cse || "Néant"],
  ];

  cseRows.forEach((pair, idx) => {
    const r = 3 + idx;
    ws3.getRow(r).height = 24;
    ws3.getCell(r, 1).value = pair[0];
    ws3.getCell(r, 1).font = { name: "Calibri", size: 10, bold: true, color: { argb: SLATE } };
    ws3.getCell(r, 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: LIGHT } };
    ws3.mergeCells(r, 2, r, 6);
    ws3.getCell(r, 2).value = pair[1];
    for (let col = 1; col <= 6; col++) {
      ws3.getCell(r, col).border = thinBorder;
      ws3.getCell(r, col).alignment = { vertical: "middle", wrapText: true };
    }
  });

  // Annexe inexécutions
  ws3.mergeCells("A11:F11");
  ws3.getCell("A11").value = "ANNEXE OBLIGATOIRE DES MESURES NON RÉALISÉES (ART. L. 2312-27)";
  ws3.getCell("A11").font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFF" } };
  ws3.getCell("A11").fill = { type: "pattern", pattern: "solid", fgColor: { argb: GOLD } };
  ws3.getRow(11).height = 24;

  const inexHeaders = ["Réf. Action", "Origine", "Intitulé de la mesure", "Motif de non-exécution (Obligatoire)", "Décision", "Nouvelle échéance"];
  ws3.getRow(12).height = 22;
  inexHeaders.forEach((h, i) => {
    const cell = ws3.getCell(12, i + 1);
    cell.value = h;
    cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
    cell.border = thinBorder;
  });

  const inexList = dossier.inexecutions || [];
  if (inexList.length === 0) {
    ws3.mergeCells("A13:F13");
    ws3.getCell("A13").value = "Aucune mesure inexécutée à justifier à date.";
    ws3.getCell("A13").font = { name: "Calibri", size: 10, italic: true, color: { argb: "475569" } };
    ws3.getCell("A13").border = thinBorder;
  } else {
    inexList.forEach((inex, i) => {
      const r = 13 + i;
      ws3.getRow(r).height = 28;
      [inex.ref_action, inex.origine, inex.intitule_mesure, inex.motif_non_execution, inex.decision, inex.nouvelle_echeance].forEach((v, ci) => {
        const cell = ws3.getCell(r, ci + 1);
        cell.value = v;
        cell.border = thinBorder;
        cell.alignment = { vertical: "top", wrapText: true };
      });
    });
  }

  const diffStart = 15 + Math.max(1, inexList.length);
  ws3.mergeCells(diffStart, 1, diffStart, 6);
  ws3.getCell(diffStart, 1).value = "CHECKLIST DIFFUSION LÉGALE, ARCHIVAGE 40 ANS & SIGNATURE EMPLOYEUR";
  ws3.getCell(diffStart, 1).font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFF" } };
  ws3.getCell(diffStart, 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: EMERALD } };
  ws3.getRow(diffStart).height = 24;

  const diffRows: [string, string, string][] = [
    ["Mise à disposition du CSE / CSSCT", c.diff_cse_statut, fmtDateFr(c.diff_cse_date)],
    ["Transmission au SPSTI / Médecin du travail", c.diff_spsti_statut, fmtDateFr(c.diff_spsti_date)],
    ["Tenue à disposition Inspection du travail & CARSAT", c.diff_inspection_statut, c.diff_inspection_emplacement || "—"],
    ["Archivage annexé au DUERP (40 ans)", c.archivage_40ans_statut, c.archivage_40ans_ref || "—"],
    ["Signature officielle de l'employeur", `Fait à ${c.signature_lieu || "____"}, le ${fmtDateFr(c.signature_date)}`, `${dossier.employeur_nom || "Employeur"} — ${dossier.employeur_fonction || ""}`],
  ];
  diffRows.forEach((row, idx) => {
    const r = diffStart + 1 + idx;
    ws3.getRow(r).height = 22;
    ws3.mergeCells(r, 1, r, 2);
    ws3.getCell(r, 1).value = row[0];
    ws3.getCell(r, 1).font = { name: "Calibri", size: 10, bold: true };
    ws3.getCell(r, 3).value = row[1];
    ws3.mergeCells(r, 4, r, 6);
    ws3.getCell(r, 4).value = row[2];
    for (let col = 1; col <= 6; col++) {
      ws3.getCell(r, col).border = thinBorder;
    }
  });

  ws3.columns = [{ width: 16 }, { width: 20 }, { width: 32 }, { width: 42 }, { width: 22 }, { width: 18 }];

  // --------------------------------------------------------------------------
  // ONGLET 4 : 4_Guide_Methodologique_BLF
  // --------------------------------------------------------------------------
  const ws4 = wb.addWorksheet("4_Guide_Methodologique_BLF");
  ws4.mergeCells("A1:C1");
  ws4.getCell("A1").value = "GUIDE MÉTHODOLOGIQUE BRISER LES FRONTIÈRES — C.O.M.E.S., FACTEURS GOLLAC & CODE DU TRAVAIL";
  ws4.getCell("A1").font = { name: "Calibri", size: 12, bold: true, color: { argb: "FFFFFF" } };
  ws4.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: SLATE } };
  ws4.getRow(1).height = 28;

  const guideData: [string, string, string][] = [
    ["Référentiel", "Élément / Article", "Définition opérationnelle"],
    ["Méthode C.O.M.E.S.", "C — Clarifier", "Rôles, périmètres de responsabilité, priorités et arbitrage des urgences."],
    ["Méthode C.O.M.E.S.", "O — Organiser", "Processus de travail, flux, plages protégées et charge soutenable."],
    ["Méthode C.O.M.E.S.", "M — Maîtriser", "Hygiène numérique, réduction des interruptions et cadrage du télétravail (art. L. 1222-9)."],
    ["Méthode C.O.M.E.S.", "É — Énergiser", "Rythmes de travail soutenables, récupération et prévention de la fatigue décisionnelle."],
    ["Méthode C.O.M.E.S.", "S — Stabiliser", "Rituels managériaux, suivi d'indicateurs J+90 (Grille Score 24) et mise à jour DUERP/PAPRIPACT."],
    ["Rapport Gollac (RPS)", "1. Intensité et temps de travail", "Surcharge, délais irréalistes, interruptions fréquentes, horaires atypiques."],
    ["Rapport Gollac (RPS)", "2. Exigences émotionnelles", "Contact difficile avec le public/clients, tensions, nécessité de masquer ses émotions."],
    ["Rapport Gollac (RPS)", "3. Manque d'autonomie", "Faible marge de manœuvre, procédures rigides, manque de prévisibilité."],
    ["Rapport Gollac (RPS)", "4. Rapports sociaux dégradés", "Défaut de soutien managérial ou collectif, conflits, manque de reconnaissance."],
    ["Rapport Gollac (RPS)", "5. Conflits de valeurs", "Qualité empêchée, sentiment d'inutilité ou d'incohérence éthique."],
    ["Rapport Gollac (RPS)", "6. Insécurité de la situation", "Incertitude sur l'emploi, changements organisationnels non accompagnés."],
    ["Code du travail", "Art. L. 4121-1 & L. 4121-2", "Obligation de sécurité de l'employeur et 9 principes généraux de prévention (combattre les risques à la source)."],
    ["Code du travail", "Art. L. 4121-3-1", "DUERP obligatoire dès 1 salarié (archivage 40 ans) et PAPRIPACT obligatoire dès 50 salariés (mesures, conditions, coûts, ressources, indicateurs, calendrier)."],
    ["Code du travail", "Art. L. 2312-27", "Consultation annuelle du CSE sur le bilan et le PAPRIPACT, justification des inexécutions, PV exigé pour marchés publics et subventions."],
    ["Code du travail", "Art. L. 4161-1", "Facteurs de pénibilité / risques professionnels devant être identifiés dans les mesures de prévention."],
  ];

  guideData.forEach((row, idx) => {
    const r = 3 + idx;
    ws4.getRow(r).height = idx === 0 ? 24 : 26;
    row.forEach((v, ci) => {
      const cell = ws4.getCell(r, ci + 1);
      cell.value = v;
      cell.border = thinBorder;
      if (idx === 0) {
        cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
        cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: EMERALD } };
      } else {
        cell.font = { name: "Calibri", size: 9.5, bold: ci === 1, color: { argb: SLATE } };
        cell.alignment = { vertical: "middle", wrapText: true };
      }
    });
  });
  ws4.columns = [{ width: 22 }, { width: 32 }, { width: 78 }];

  const arrBuf = await wb.xlsx.writeBuffer();
  return Buffer.from(arrBuf);
}

// ==============================================================================
// 4. EXPORT PDF HAUTE FIDÉLITÉ (A4 PAYSAGE, ZERO COUPURE DE LIGNE, PAGE X / Y,
//    NOTES INTERNES STRICTEMENT EXCLUES)
// ==============================================================================
function cotationBadge(cot: string): { bg: string; fg: string } {
  if (cot === "Critique") return { bg: "#FEE2E2", fg: "#991B1B" };
  if (cot === "Élevée") return { bg: "#FFEDD5", fg: "#9A3412" };
  if (cot === "Modérée") return { bg: "#FEF3C7", fg: "#92400E" };
  return { bg: "#DCFCE7", fg: "#166534" };
}

function statutBadge(st: string): { bg: string; fg: string } {
  if (st === "Fait") return { bg: "#DCFCE7", fg: "#166534" };
  if (st === "En cours") return { bg: "#DBEAFE", fg: "#1E40AF" };
  if (st === "Reporté") return { bg: "#FEE2E2", fg: "#991B1B" };
  return { bg: "#F1F5F9", fg: "#334155" };
}

export async function generatePapripactPdf(dossier: PapripactDossier): Promise<Buffer> {
  // Chargement serveur pur JS de pdfmake + polices Roboto en Buffers mémoire (zéro accès disque, 100 % Vercel)
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfmake = require("pdfmake");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const vfsFonts = require("pdfmake/build/vfs_fonts");
  const vfs = vfsFonts?.pdfMake?.vfs || vfsFonts?.vfs || vfsFonts;
  const toFontBuf = (name: string): Buffer => {
    const b64 = vfs?.[name];
    if (!b64) {
      throw new Error(`Police embarquée introuvable dans pdfmake vfs_fonts : ${name}`);
    }
    return Buffer.from(b64, "base64");
  };
  if (typeof pdfmake.setFonts === "function") {
    pdfmake.setFonts({
      Roboto: {
        normal: toFontBuf("Roboto-Regular.ttf"),
        bold: toFontBuf("Roboto-Medium.ttf"),
        italics: toFontBuf("Roboto-Italic.ttf"),
        bolditalics: toFontBuf("Roboto-MediumItalic.ttf"),
      },
    });
  }

  const kpi = computePapripactKpis(dossier);
  const SLATE = "#1E293B";
  const MUTED = "#475569";
  const GOLD = "#A67C52";
  const BORDER = "#CBD5E1";
  const BG_LIGHT = "#F8FAFC";
  const BG_CREAM = "#F8F7F4";

  // Barres horizontales vectorielles (Statuts & Catégories)
  const buildStatusBars = (): Content => {
    const items = [
      { label: "Fait", count: kpi.doneCount, color: "#15803D" },
      { label: "En cours", count: kpi.inProgressCount, color: "#1D4ED8" },
      { label: "À faire", count: kpi.todoCount, color: "#64748B" },
      { label: "Reporté", count: kpi.postponedCount, color: "#B91C1C" },
    ];
    const maxVal = Math.max(1, kpi.totalActions);
    const barMaxW = 145;
    return {
      stack: [
        { text: "RÉPARTITION DES ACTIONS PAR STATUT", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 5] },
        ...items.map((it) => {
          const w = Math.max(2, Math.round((it.count / maxVal) * barMaxW));
          return {
            columns: [
              { text: it.label, width: 52, fontSize: 7.5, color: MUTED },
              {
                width: barMaxW + 4,
                canvas: [
                  { type: "rect", x: 0, y: 2, w: barMaxW, h: 7, color: "#E2E8F0", r: 1.5 },
                  { type: "rect", x: 0, y: 2, w: it.count === 0 ? 0 : w, h: 7, color: it.color, r: 1.5 },
                ],
              },
              { text: `${it.count}`, width: 22, alignment: "right", fontSize: 7.5, bold: true, color: SLATE },
            ],
            margin: [0, 0, 0, 3],
          } as Content;
        }),
      ],
    };
  };

  const buildCategoryBars = (): Content => {
    const maxBudget = Math.max(1, ...kpi.byCategory.map((b) => Math.max(b.estime, b.realise)));
    const barMaxW = 155;
    return {
      stack: [
        { text: "BUDGET PRÉVU VS RÉALISÉ PAR CATÉGORIE (€ HT)", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 5] },
        ...kpi.byCategory
          .filter((b) => b.count > 0 || b.estime > 0)
          .map((b) => {
            const wEst = b.estime > 0 ? Math.max(2, Math.round((b.estime / maxBudget) * barMaxW)) : 0;
            const wReal = b.realise > 0 ? Math.max(2, Math.round((b.realise / maxBudget) * barMaxW)) : 0;
            return {
              columns: [
                { text: b.category, width: 105, fontSize: 7.2, color: MUTED },
                {
                  width: barMaxW + 4,
                  canvas: [
                    { type: "rect", x: 0, y: 1, w: barMaxW, h: 4.5, color: "#E2E8F0" },
                    { type: "rect", x: 0, y: 1, w: wEst, h: 4.5, color: SLATE },
                    { type: "rect", x: 0, y: 6.5, w: barMaxW, h: 4.5, color: "#F1F5F9" },
                    { type: "rect", x: 0, y: 6.5, w: wReal, h: 4.5, color: GOLD },
                  ],
                },
                {
                  text: `${fmtEuro(b.estime)} / ${fmtEuro(b.realise)}`,
                  width: 90,
                  alignment: "right",
                  fontSize: 7,
                  color: SLATE,
                },
              ],
              margin: [0, 0, 0, 3.5],
            } as Content;
          }),
        {
          text: "■ Barre haute : Budget prévu   ■ Barre basse : Budget réalisé",
          fontSize: 6.5,
          color: MUTED,
          margin: [0, 2, 0, 0],
        },
      ],
    };
  };

  // Tableau des actions (largeur utile A4 Paysage = 842 - 56 = 786 pt)
  const actionHeaderRow: TableCell[] = [
    "Code\n& Cat.",
    "Unité de travail\n& Risque DUERP",
    "Cotation\n& Pénib.",
    "Mesure de prévention\n& Pilier / Gollac",
    "Conditions d'exécution\n& Ressources",
    "Indicateurs de résultat",
    "Pilote &\nCalendrier",
    "Heures &\nBudget HT",
    "Statut",
  ].map((h) => ({
    text: h,
    bold: true,
    fontSize: 7.2,
    color: "#FFFFFF",
    fillColor: SLATE,
    alignment: "left",
    margin: [3, 4, 3, 4],
  }));

  const actionBodyRows: TableCell[][] = (dossier.actions || []).map((a, idx): TableCell[] => {
    const cot = cotationBadge(a.cotation_duerp);
    const st = statutBadge(a.statut_action);
    const rowBg = idx % 2 === 1 ? "#F8FAFC" : "#FFFFFF";
    const gollacTxt =
      a.facteur_gollac && a.facteur_gollac.length > 0 && a.facteur_gollac[0] !== "Non applicable"
        ? `Gollac : ${a.facteur_gollac.join(", ")}`
        : "";
    const mesureStack: Content[] = [
      { text: a.mesure_prevention || "—", fontSize: 7, color: SLATE, bold: true },
    ];
    if (a.pilier_comes && a.pilier_comes !== "Hors C.O.M.E.S.") {
      mesureStack.push({
        text: `Pilier : ${a.pilier_comes}`,
        fontSize: 6.3,
        color: "#0F5C45",
        bold: true,
        margin: [0, 2, 0, 0],
      });
    }
    if (gollacTxt) {
      mesureStack.push({
        text: gollacTxt,
        fontSize: 6.2,
        color: MUTED,
        margin: [0, 1.5, 0, 0],
      });
    }
    return [
      {
        stack: [
          { text: a.code_action, bold: true, fontSize: 7.5, color: SLATE },
          { text: a.categorie_risque, fontSize: 6.5, color: MUTED, margin: [0, 2, 0, 0] },
          { text: `Orig. : ${a.origine_demande}`, fontSize: 6, color: GOLD, margin: [0, 2, 0, 0] },
        ],
        fillColor: rowBg,
      },
      {
        stack: [
          { text: a.unite_travail || "—", bold: true, fontSize: 7.2, color: SLATE },
          { text: a.risque_identifie || "—", fontSize: 6.8, color: MUTED, margin: [0, 2, 0, 0] },
        ],
        fillColor: rowBg,
      },
      {
        stack: [
          {
            text: a.cotation_duerp,
            bold: true,
            fontSize: 6.8,
            color: cot.fg,
            background: cot.bg,
            alignment: "center",
          },
          {
            text: a.facteur_penibilite_l4161 ? "Pénib. L.4161 :\nOUI" : "Pénib. L.4161 :\nNon",
            fontSize: 6.2,
            color: a.facteur_penibilite_l4161 ? "#9A3412" : MUTED,
            bold: a.facteur_penibilite_l4161,
            alignment: "center",
            margin: [0, 4, 0, 0],
          },
        ],
        fillColor: rowBg,
      },
      {
        stack: mesureStack,
        fillColor: rowBg,
      },
      {
        stack: [
          { text: a.conditions_execution || "—", fontSize: 6.7, color: SLATE },
          { text: `Ressources : ${a.ressources_mobilisees || "—"}`, fontSize: 6.4, color: MUTED, margin: [0, 2.5, 0, 0] },
        ],
        fillColor: rowBg,
      },
      { text: a.indicateurs_resultat || "—", fontSize: 6.8, color: SLATE, fillColor: rowBg },
      {
        stack: [
          { text: a.pilote_action || "—", bold: true, fontSize: 6.8, color: SLATE },
          {
            text: `${a.date_debut || "—"} au ${a.date_echeance || "—"}`,
            fontSize: 6.5,
            color: MUTED,
            margin: [0, 2, 0, 0],
          },
        ],
        fillColor: rowBg,
      },
      {
        stack: [
          { text: fmtHours(a.heures_internes), fontSize: 6.8, color: MUTED, alignment: "right" },
          { text: `Prév. ${fmtEuro(a.cout_estime_ht)}`, bold: true, fontSize: 7, color: SLATE, alignment: "right", margin: [0, 2, 0, 0] },
          { text: `Réal. ${fmtEuro(a.cout_realise_ht)}`, fontSize: 6.6, color: GOLD, alignment: "right", margin: [0, 1, 0, 0] },
        ],
        fillColor: rowBg,
      },
      {
        text: a.statut_action,
        bold: true,
        fontSize: 7,
        color: st.fg,
        fillColor: st.bg,
        alignment: "center",
      },
    ];
  });

  // Ligne TOTAL en bas du tableau
  const actionTotalRow: TableCell[] = [
    { text: "TOTAL", bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: SLATE, colSpan: 7 },
    {},
    {},
    {},
    {},
    {},
    {},
    {
      stack: [
        { text: fmtHours(kpi.totalHeuresInternes), fontSize: 7, color: "#CBD5E1", alignment: "right" },
        { text: `Prév. ${fmtEuro(kpi.budgetEstimeTotal)}`, bold: true, fontSize: 7.3, color: "#FFFFFF", alignment: "right" },
        { text: `Réal. ${fmtEuro(kpi.budgetRealiseTotal)}`, fontSize: 7, color: "#E2BA6E", alignment: "right" },
      ],
      fillColor: SLATE,
    },
    {
      text: `${kpi.completionRate} %\nFait`,
      bold: true,
      fontSize: 7.5,
      color: "#FFFFFF",
      fillColor: "#0F5C45",
      alignment: "center",
    },
  ];

  // Annexe inexécutions
  const inexSection: Content =
    (dossier.inexecutions || []).length === 0
      ? {
          text: "Aucune mesure inexécutée à justifier à date (art. L. 2312-27 du Code du travail).",
          fontSize: 8.5,
          italics: true,
          color: MUTED,
          margin: [0, 4, 0, 8],
        }
      : {
          table: {
            headerRows: 1,
            dontBreakRows: true,
            widths: [55, 75, 165, "*", 90, 70],
            body: [
              ["Réf.", "Origine", "Intitulé de la mesure", "Motif de non-exécution (Obligatoire)", "Décision", "Nouv. échéance"].map(
                (h) => ({ text: h, bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: SLATE })
              ),
              ...dossier.inexecutions.map((inex) => [
                { text: inex.ref_action, bold: true, fontSize: 7.5 },
                { text: inex.origine, fontSize: 7.5 },
                { text: inex.intitule_mesure, fontSize: 7.5 },
                { text: inex.motif_non_execution, fontSize: 7.5 },
                { text: inex.decision, fontSize: 7.5, bold: true, color: "#9A3412" },
                { text: inex.nouvelle_echeance || "—", fontSize: 7.5 },
              ]),
            ],
          },
          layout: {
            hLineColor: () => BORDER,
            vLineColor: () => BORDER,
            paddingLeft: () => 5,
            paddingRight: () => 5,
            paddingTop: () => 4,
            paddingBottom: () => 4,
          },
          margin: [0, 4, 0, 10],
        };

  const c = dossier.cse;
  const docDef: TDocumentDefinitions = {
    pageSize: "A4",
    pageOrientation: "landscape",
    pageMargins: [28, 28, 28, 36],
    defaultStyle: {
      font: "Roboto",
      fontSize: 8.5,
      color: SLATE,
    },
    footer: (currentPage: number, pageCount: number) => ({
      margin: [28, 8, 28, 0],
      columns: [
        {
          text: `PAPRIPACT ${dossier.exercice_annee} — ${dossier.raison_sociale || "Entreprise"} (SIRET ${fmtSiretDisplay(
            dossier.siret
          )}) | Document confidentiel CSE`,
          fontSize: 7.5,
          color: MUTED,
        },
        {
          text: `Page ${currentPage} / ${pageCount}`,
          fontSize: 7.5,
          bold: true,
          color: SLATE,
          alignment: "right",
          width: 75,
        },
      ],
    }),
    content: [
      // BANDEAU SUPÉRIEUR EXÉCUTIF
      {
        table: {
          widths: ["*"],
          body: [
            [
              {
                fillColor: SLATE,
                margin: [14, 10, 14, 10],
                stack: [
                  {
                    columns: [
                      {
                        text: "BRISER LES FRONTIÈRES (BLF) · CONSEIL ORGANISATIONNEL & PRÉVENTION RPS",
                        fontSize: 7.5,
                        bold: true,
                        color: "#E2BA6E",
                      },
                      {
                        text: `RÉF. ${dossier.reference_dossier} · V${dossier.version} · STATUT : ${dossier.statut_dossier.toUpperCase()}`,
                        fontSize: 7.5,
                        bold: true,
                        color: "#CBD5E1",
                        alignment: "right",
                      },
                    ],
                  },
                  {
                    text: `PROGRAMME ANNUEL DE PRÉVENTION DES RISQUES PROFESSIONNELS (PAPRIPACT) — EXERCICE ${dossier.exercice_annee}`,
                    fontSize: 13.5,
                    bold: true,
                    color: "#FFFFFF",
                    margin: [0, 4, 0, 2],
                  },
                  ...(dossier.est_extrait_blf
                    ? [
                        {
                          text: "Extrait — Volet Organisationnel & RPS à intégrer au PAPRIPACT global par l'employeur",
                          fontSize: 9,
                          italics: true,
                          color: "#E2BA6E",
                          margin: [0, 1, 0, 2] as [number, number, number, number],
                        } as Content,
                      ]
                    : []),
                  {
                    text: "Cadre légal : Articles L. 4121-1, L. 4121-2, L. 4121-3-1 et L. 2312-27 du Code du travail",
                    fontSize: 7.5,
                    color: "#CBD5E1",
                  },
                ],
              },
            ],
          ],
        },
        layout: {
          hLineWidth: (i: number) => (i === 1 ? 3 : 0),
          vLineWidth: () => 0,
          hLineColor: () => GOLD,
        },
        margin: [0, 0, 0, 10],
      },

      // TABLEAU IDENTIFICATION ÉTABLISSEMENT
      {
        table: {
          widths: [110, "*", 115, "*"],
          body: [
            [
              { text: "Raison sociale", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: dossier.raison_sociale || "—", bold: true, fontSize: 8.5 },
              { text: "SIRET (Établissement)", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: fmtSiretDisplay(dossier.siret), fontSize: 8.2 },
            ],
            [
              { text: "Site / Adresse", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: dossier.etablissement_site || "—", fontSize: 8 },
              { text: "Effectif moyen annuel", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              {
                text: `${dossier.effectif_moyen_annuel} salariés — ${
                  dossier.effectif_moyen_annuel >= 50
                    ? "PAPRIPACT obligatoire (art. L. 4121-3-1)"
                    : "Liste d'actions DUERP obligatoire (art. L. 4121-3)"
                }`,
                fontSize: 8,
              },
            ],
            [
              { text: "DUERP source", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: `${dossier.duerp_version || "—"} (MAJ ${fmtDateFr(dossier.duerp_date_maj)})`, fontSize: 8 },
              { text: "Consultation CSE", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: `${fmtDateFr(c.date_reunion_cse)} · ${c.reference_pv_cse || "PV en attente"}`, fontSize: 8 },
            ],
            [
              { text: "Employeur (Légal)", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: `${dossier.employeur_nom || "—"} (${dossier.employeur_fonction || "—"})`, fontSize: 8 },
              { text: "Pilote / Référent", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: `${dossier.pilote_nom || "—"} (${dossier.pilote_fonction || "—"})`, fontSize: 8 },
            ],
            [
              { text: "Intervenants associés", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: dossier.intervenants_associes || "—", fontSize: 7.8, colSpan: 3 },
              {},
              {},
            ],
          ],
        },
        layout: {
          hLineColor: () => BORDER,
          vLineColor: () => BORDER,
          paddingLeft: () => 6,
          paddingRight: () => 6,
          paddingTop: () => 3.5,
          paddingBottom: () => 3.5,
        },
        margin: [0, 0, 0, 10],
      },

      // BANDEAU KPI EXÉCUTIF (7 CARTES)
      {
        table: {
          widths: ["*", "*", "*", "*", "*", "*", "*"],
          body: [
            [
              { label: "ACTIONS PLANIFIÉES", val: String(kpi.totalActions), accent: SLATE },
              { label: "TAUX D'EXÉCUTION", val: `${kpi.completionRate} %`, accent: "#0F5C45" },
              { label: "BUDGET PRÉVU HT", val: fmtEuro(kpi.budgetEstimeTotal), accent: SLATE },
              { label: "BUDGET RÉALISÉ HT", val: fmtEuro(kpi.budgetRealiseTotal), accent: GOLD },
              { label: "SUBVENTIONS CARSAT", val: fmtEuro(kpi.subventions), accent: "#0F5C45" },
              { label: "RESTE À CHARGE NET", val: fmtEuro(kpi.resteAChargeNet), accent: SLATE },
              { label: "HEURES INTERNES", val: fmtHours(kpi.totalHeuresInternes), accent: MUTED },
            ].map((card) => ({
              fillColor: BG_CREAM,
              margin: [4, 5, 4, 5],
              stack: [
                { text: card.label, fontSize: 6.2, bold: true, color: MUTED },
                { text: card.val, fontSize: 11.5, bold: true, color: card.accent, margin: [0, 2, 0, 0] },
              ],
            })),
          ],
        },
        layout: {
          hLineColor: () => BORDER,
          vLineColor: () => BORDER,
        },
        margin: [0, 0, 0, 10],
      },

      // VISUEL SYNTHÉTIQUE : BARRES STATUTS & CATÉGORIES
      {
        table: {
          widths: ["42%", "58%"],
          body: [
            [
              { margin: [8, 6, 8, 6], stack: [buildStatusBars()] },
              { margin: [8, 6, 8, 6], stack: [buildCategoryBars()] },
            ],
          ],
        },
        layout: {
          hLineColor: () => BORDER,
          vLineColor: () => BORDER,
        },
        margin: [0, 0, 0, 10],
      },

      // SECTION 2 : PROGRAMME ANNUEL DES MESURES
      {
        text: `1. PROGRAMME ANNUEL DES MESURES DE PRÉVENTION (${kpi.totalActions} MESURES)`,
        fontSize: 10,
        bold: true,
        color: SLATE,
        pageBreak: "before",
        margin: [0, 0, 0, 6],
      },
      {
        table: {
          headerRows: 1,
          dontBreakRows: true,
          widths: [54, 92, 46, "*", "*", 90, 62, 62, 46],
          body: [
            actionHeaderRow,
            ...(actionBodyRows.length > 0
              ? actionBodyRows
              : [[{ text: "Aucune action saisie dans ce dossier.", colSpan: 9, italics: true, color: MUTED }, {}, {}, {}, {}, {}, {}, {}, {}]]),
            actionTotalRow,
          ],
        },
        layout: {
          hLineColor: () => BORDER,
          vLineColor: () => BORDER,
          paddingLeft: () => 3.5,
          paddingRight: () => 3.5,
          paddingTop: () => 4,
          paddingBottom: () => 4,
        },
        margin: [0, 0, 0, 12],
      },

      // SECTION 3 : CONSULTATION CSE, ANNEXE INEXÉCUTIONS & DIFFUSION (page propre dédiée)
      {
        text: "2. CONSULTATION DU CSE / CSSCT (ART. L. 2312-27)",
        fontSize: 10,
        bold: true,
        color: SLATE,
        pageBreak: "before",
        margin: [0, 0, 0, 5],
      },
      {
        table: {
          widths: [130, "*", 130, "*"],
          dontBreakRows: true,
          body: [
            [
              { text: "Transmission au CSE", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: fmtDateFr(c.date_transmission_cse), fontSize: 8 },
              { text: "Réunion CSE / CSSCT", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: fmtDateFr(c.date_reunion_cse), fontSize: 8 },
            ],
            [
              { text: "Référence PV CSE", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: c.reference_pv_cse || "En attente", bold: true, fontSize: 8 },
              { text: "Avis rendu par le CSE", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: c.avis_cse, bold: true, fontSize: 8, color: c.avis_cse === "Défavorable" ? "#991B1B" : "#0F5C45" },
            ],
            [
              { text: "Ordre de priorité demandé", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: c.ordre_priorite_cse || "Aucune modification d'ordre de priorité demandée.", fontSize: 7.8, colSpan: 3 },
              {},
              {},
            ],
            [
              { text: "Mesures supplémentaires CSE", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
              { text: c.mesures_supplementaires_cse || "Aucune mesure supplémentaire consignée.", fontSize: 7.8, colSpan: 3 },
              {},
              {},
            ],
          ],
        },
        layout: {
          hLineColor: () => BORDER,
          vLineColor: () => BORDER,
          paddingLeft: () => 5,
          paddingRight: () => 5,
          paddingTop: () => 3.5,
          paddingBottom: () => 3.5,
        },
        margin: [0, 0, 0, 10],
      },

      {
        text: "3. ANNEXE OBLIGATOIRE DES MESURES NON RÉALISÉES (ART. L. 2312-27 AL. 3)",
        fontSize: 10,
        bold: true,
        color: SLATE,
        margin: [0, 2, 0, 4],
      },
      inexSection,

      {
        unbreakable: true,
        stack: [
          {
            text: "4. SUIVI DE DIFFUSION LÉGALE & ARCHIVAGE 40 ANS",
            fontSize: 10,
            bold: true,
            color: SLATE,
            margin: [0, 2, 0, 5],
          },
          {
            table: {
              headerRows: 1,
              widths: [240, 75, "*"],
              dontBreakRows: true,
              body: [
                ["Obligation réglementaire", "Statut", "Date / Emplacement / Référence d'archive"].map((h) => ({
                  text: h,
                  bold: true,
                  fontSize: 7.5,
                  color: "#FFFFFF",
                  fillColor: SLATE,
                })),
                ["Mise à disposition du CSE / CSSCT", { text: c.diff_cse_statut, bold: true, color: c.diff_cse_statut === "Fait" ? "#166534" : MUTED }, fmtDateFr(c.diff_cse_date)],
                ["Transmission au SPSTI / Médecin du travail", { text: c.diff_spsti_statut, bold: true, color: c.diff_spsti_statut === "Fait" ? "#166534" : MUTED }, fmtDateFr(c.diff_spsti_date)],
                ["Tenue à disposition Inspection du travail & CARSAT", { text: c.diff_inspection_statut, bold: true, color: c.diff_inspection_statut === "Fait" ? "#166534" : MUTED }, c.diff_inspection_emplacement || "—"],
                ["Archivage annexé au DUERP (conservation 40 ans)", { text: c.archivage_40ans_statut, bold: true, color: c.archivage_40ans_statut === "Fait" ? "#166534" : MUTED }, c.archivage_40ans_ref || "—"],
              ],
            },
            layout: {
              hLineColor: () => BORDER,
              vLineColor: () => BORDER,
              paddingLeft: () => 5,
              paddingRight: () => 5,
              paddingTop: () => 3.5,
              paddingBottom: () => 3.5,
            },
            margin: [0, 0, 0, 10],
          },
        ],
      },

      // CLAUSE JURIDIQUE DE PÉRIMÈTRE BLF & BLOC SIGNATURE OFFICIELLE
      {
        unbreakable: true,
        columns: [
          {
            width: "58%",
            table: {
              widths: ["*"],
              body: [
                [
                  {
                    fillColor: BG_CREAM,
                    margin: [8, 7, 8, 7],
                    stack: [
                      { text: "CLAUSE DE PÉRIMÈTRE MÉTHODOLOGIQUE & RESPONSABILITÉ LÉGALE", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 3] },
                      { text: CLAUSE_PERIMETRE_BLF, fontSize: 7.2, color: MUTED, lineHeight: 1.3 },
                    ],
                  },
                ],
              ],
            },
            layout: {
              hLineColor: () => BORDER,
              vLineColor: () => GOLD,
              vLineWidth: (i: number) => (i === 0 ? 3 : 0.5),
            },
          },
          { width: 12, text: "" },
          {
            width: "40%",
            table: {
              widths: ["*"],
              body: [
                [
                  {
                    margin: [10, 7, 10, 10],
                    stack: [
                      { text: "VALIDATION OFFICIELLE DE L'EMPLOYEUR", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
                      {
                        text: `Fait à ${c.signature_lieu || "________________"}, le ${
                          c.signature_date ? fmtDateFr(c.signature_date) : "____ / ____ / ________"
                        }`,
                        fontSize: 8,
                        color: SLATE,
                        margin: [0, 0, 0, 4],
                      },
                      {
                        text: `${dossier.employeur_nom || "Nom du représentant légal"} — ${dossier.employeur_fonction || "Fonction"}`,
                        fontSize: 7.8,
                        bold: true,
                        color: MUTED,
                        margin: [0, 0, 0, 18],
                      },
                      {
                        text: "Signature et cachet de l'employeur",
                        fontSize: 7.2,
                        italics: true,
                        color: "#94A3B8",
                        alignment: "center",
                        margin: [0, 16, 0, 0],
                      },
                    ],
                  },
                ],
              ],
            },
            layout: {
              hLineColor: () => SLATE,
              vLineColor: () => SLATE,
            },
          },
        ],
      },
    ],
  };

  const pdfDoc = pdfmake.createPdf(docDef);
  const buffer = await pdfDoc.getBuffer();
  return Buffer.from(buffer);
}
