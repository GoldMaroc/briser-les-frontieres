import ExcelJS from "exceljs";
import type { Content, TDocumentDefinitions, TableCell } from "pdfmake/interfaces";
import {
  CLAUSE_CONFIDENTIALITE_ATELIER,
  CLAUSE_PERIMETRE_BLF,
  computeAssiduiteIndividuelle,
  computeBilanImpactMetrics,
  computeDiagnosticMetrics,
  computeFeuilleRouteMetrics,
  getSelectedNotePapripactActions,
  type BlfAccompagnementIndividuel,
  type BlfCompteRenduAtelier,
  type BlfDiagnosticScore24,
  type BlfMissionDossier,
} from "./blfMissionTypes";
import type { PapripactDossier } from "./papripactTypes";

export type MissionReportType =
  | "diagnostic"
  | "note_papripact"
  | "feuille_route"
  | "atelier"
  | "individuel_rh"
  | "individuel_brouillon"
  | "bilan_impact"
  | "dossier_complet";

const SLATE = "#1E293B";
const MUTED = "#475569";
const GOLD = "#A67C52";
const EMERALD = "#0F5C45";
const BORDER = "#CBD5E1";
const BG_LIGHT = "#F8FAFC";
const BG_CREAM = "#F8F7F4";

function fmtEuro(n: number): string {
  const rounded = Math.round((Number(n) || 0) * 100) / 100;
  return (
    rounded
      .toFixed(rounded % 1 === 0 ? 0 : 2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, " ")
      .replace(".", ",") + " €"
  );
}

function fmtDateFr(iso: string): string {
  if (!iso) return "—";
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  }
  return iso;
}

function fmtSiret(s: string): string {
  const d = (s || "").replace(/\D/g, "");
  if (d.length === 14) return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}`;
  return s || "Non renseigné";
}

function loadPdfMake() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const pdfmake = require("pdfmake");
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const vfsFonts = require("pdfmake/build/vfs_fonts");
  const vfs = vfsFonts?.pdfMake?.vfs || vfsFonts?.vfs || vfsFonts;
  const toBuf = (name: string): Buffer => {
    const b64 = vfs?.[name];
    if (!b64) throw new Error(`Police manquante dans pdfmake vfs_fonts: ${name}`);
    return Buffer.from(b64, "base64");
  };
  if (typeof pdfmake.setFonts === "function") {
    pdfmake.setFonts({
      Roboto: {
        normal: toBuf("Roboto-Regular.ttf"),
        bold: toBuf("Roboto-Medium.ttf"),
        italics: toBuf("Roboto-Italic.ttf"),
        bolditalics: toBuf("Roboto-MediumItalic.ttf"),
      },
    });
  }
  return pdfmake;
}

function csvEsc(val: unknown): string {
  const s = String(val ?? "").replace(/\r\n/g, "\n");
  if (s.includes(";") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function xmlEsc(val: unknown): string {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function xtag(name: string, val: unknown, indent = 4): string {
  return `${" ".repeat(indent)}<${name}>${xmlEsc(val)}</${name}>`;
}

// ==============================================================================
// 1. BLOCS PDF RÉUTILISABLES (CHARTE INSTITUTIONNELLE BLF)
// ==============================================================================
function pdfHeaderBand(
  title: string,
  subtitle: string,
  ref: string,
  statut: string,
  entreprise: BlfMissionDossier["entreprise"]
): Content {
  return {
    table: {
      widths: ["*"],
      body: [
        [
          {
            fillColor: SLATE,
            margin: [12, 9, 12, 9],
            stack: [
              {
                columns: [
                  {
                    text: "BRISER LES FRONTIÈRES (BLF) · CONSEIL ORGANISATIONNEL & PRÉVENTION RPS",
                    fontSize: 7.2,
                    bold: true,
                    color: "#E2BA6E",
                  },
                  {
                    text: `CONFIDENTIEL DIRECTION / RH / CSE · RÉF. ${ref} · ${statut.toUpperCase()}`,
                    fontSize: 7,
                    bold: true,
                    color: "#CBD5E1",
                    alignment: "right",
                  },
                ],
              },
              { text: title, fontSize: 13, bold: true, color: "#FFFFFF", margin: [0, 4, 0, 2] },
              { text: subtitle, fontSize: 8.5, italics: true, color: "#E2BA6E", margin: [0, 0, 0, 3] },
              {
                text: `${entreprise.raison_sociale} · SIRET ${fmtSiret(entreprise.siret)} · ${entreprise.etablissement_site || "Site principal"} · Effectif : ${entreprise.effectif_moyen_annuel} sal. · Exercice ${entreprise.exercice_annee}`,
                fontSize: 7.5,
                color: "#CBD5E1",
              },
            ],
          },
        ],
      ],
    },
    layout: {
      hLineWidth: (i: number) => (i === 1 ? 2.5 : 0),
      vLineWidth: () => 0,
      hLineColor: () => GOLD,
    },
    margin: [0, 0, 0, 10],
  };
}

function pdfLegalClauseAndSignature(
  entreprise: BlfMissionDossier["entreprise"],
  mode: "employeur" | "individuel",
  indivMeta?: { salarie: string; dateValidation: string; dateRemiseRh: string }
): Content {
  const rightStack: Content[] =
    mode === "individuel" && indivMeta
      ? [
          { text: "VALIDATION SALARIÉ & REMISE RH", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
          { text: `Salarié accompagné : ${indivMeta.salarie || "—"}`, fontSize: 7.8, bold: true, color: SLATE },
          { text: `Validation salarié : ${fmtDateFr(indivMeta.dateValidation)}`, fontSize: 7.5, color: MUTED, margin: [0, 2, 0, 0] },
          { text: `Consultant : Mounir BYAR (Briser les Frontières)`, fontSize: 7.5, color: MUTED, margin: [0, 2, 0, 0] },
          { text: `Date de remise RH : ${fmtDateFr(indivMeta.dateRemiseRh)}`, fontSize: 7.5, color: SLATE, bold: true, margin: [0, 2, 0, 12] },
          { text: "Signatures (Salarié + Consultant BLF)", fontSize: 7, italics: true, color: "#94A3B8", alignment: "center", margin: [0, 10, 0, 0] },
        ]
      : [
          { text: "VALIDATION OFFICIELLE DIRECTION / EMPLOYEUR", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
          { text: `Employeur : ${entreprise.employeur_nom || "—"} (${entreprise.employeur_fonction || "—"})`, fontSize: 7.6, bold: true, color: SLATE },
          { text: `Pilote / DRH : ${entreprise.pilote_nom || "—"} (${entreprise.pilote_fonction || "—"})`, fontSize: 7.5, color: MUTED, margin: [0, 2, 0, 4] },
          { text: `Fait à Reims, le ____ / ____ / ________`, fontSize: 7.6, color: SLATE, margin: [0, 2, 0, 12] },
          { text: "Signature et cachet de l'employeur", fontSize: 7, italics: true, color: "#94A3B8", alignment: "center", margin: [0, 10, 0, 0] },
        ];

  return {
    unbreakable: true,
    margin: [0, 10, 0, 0],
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
                  { text: "CLAUSE DE PÉRIMÈTRE MÉTHODOLOGIQUE BLF (APE 70.22Z)", fontSize: 7.2, bold: true, color: SLATE, margin: [0, 0, 0, 3] },
                  { text: CLAUSE_PERIMETRE_BLF, fontSize: 6.9, color: MUTED, lineHeight: 1.3 },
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
      { width: 10, text: "" },
      {
        width: "40%",
        table: {
          widths: ["*"],
          body: [[{ margin: [8, 7, 8, 8], stack: rightStack }]],
        },
        layout: { hLineColor: () => SLATE, vLineColor: () => SLATE },
      },
    ],
  };
}

// --- SECTIONS PDF PAR MODULE (RÉUTILISÉES POUR INDIVIDUEL ET DOSSIER COMPILÉ) ---
function buildDiagnosticPdfContent(
  mission: BlfMissionDossier,
  diag: BlfDiagnosticScore24
): Content[] {
  const m = computeDiagnosticMetrics(diag);
  const ent = mission.entreprise;
  const barW = 160;

  return [
    pdfHeaderBand(
      `RAPPORT DE DIAGNOSTIC FLASH RPS — GRILLE SCORE 24 (${diag.type_mesure.replace(/_/g, " ")})`,
      `Unité auditée : ${diag.unite_travail_auditee || "Établissement"} · Intervention : ${diag.dates_intervention || "—"}`,
      diag.reference,
      diag.statut,
      ent
    ),
    // Bandeau KPI Méthodologie & Score Global
    {
      table: {
        widths: ["*", "*", "*", "*", "*"],
        body: [
          [
            { label: "SCORE 24 GLOBAL", val: `${m.scoreTotal} / 24`, sub: `${m.pourcentageMaitrise} % maîtrise`, accent: m.zone.fg },
            { label: "ZONE ORGANISATIONNELLE", val: m.zone.label, sub: "Échelle BLF / Gollac", accent: m.zone.fg },
            { label: "PARTICIPATION", val: `${m.tauxParticipation} %`, sub: `${diag.nb_repondants_questionnaire}/${diag.effectif_unite} rép. · ${diag.nb_entretiens_realises} entr.`, accent: EMERALD },
            { label: "ARRÊTS COURTS (< 15 J)", val: String(diag.nb_arrets_courts_ref), sub: "Période de référence", accent: SLATE },
            { label: "ARRÊTS LONGS (> 30 J)", val: String(diag.nb_arrets_longs_ref), sub: "Période de référence", accent: GOLD },
          ].map((c) => ({
            fillColor: BG_CREAM,
            margin: [5, 5, 5, 5],
            stack: [
              { text: c.label, fontSize: 6.2, bold: true, color: MUTED },
              { text: c.val, fontSize: 10.5, bold: true, color: c.accent, margin: [0, 2, 0, 1] },
              { text: c.sub, fontSize: 6.5, color: MUTED },
            ],
          })),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
      margin: [0, 0, 0, 10],
    },
    // Synthèse exécutive
    {
      table: {
        widths: ["*"],
        body: [
          [
            {
              fillColor: BG_LIGHT,
              margin: [9, 7, 9, 7],
              stack: [
                { text: "SYNTHÈSE EXÉCUTIVE DIRECTION", fontSize: 8, bold: true, color: SLATE, margin: [0, 0, 0, 3] },
                { text: diag.synthese_executive || "Aucune synthèse renseignée.", fontSize: 8.2, color: SLATE, lineHeight: 1.35 },
              ],
            },
          ],
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => EMERALD, vLineWidth: (i: number) => (i === 0 ? 3 : 0.5) },
      margin: [0, 0, 0, 10],
    },
    // Graphique Barres 6 Axes Gollac (/4)
    {
      text: "1. PROFIL GRILLE SCORE 24 — 6 AXES ALIGNÉS SUR LE RAPPORT GOLLAC (NOTÉS DE 0 À 4)",
      fontSize: 9.5,
      bold: true,
      color: SLATE,
      margin: [0, 2, 0, 6],
    },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [130, barW + 10, 48, "*"],
        body: [
          ["Axe Gollac", "Niveau (/4)", "Score", "Constat factuel anonymisé"].map((h) => ({
            text: h,
            bold: true,
            fontSize: 7.5,
            color: "#FFFFFF",
            fillColor: SLATE,
          })),
          ...m.axes.map((ax) => {
            const w = Math.max(2, Math.round((ax.score / 4) * barW));
            return [
              { text: ax.label, bold: true, fontSize: 7.5, color: SLATE },
              {
                canvas: [
                  { type: "rect", x: 0, y: 3, w: barW, h: 9, color: "#E2E8F0", r: 2 },
                  { type: "rect", x: 0, y: 3, w: ax.score === 0 ? 0 : w, h: 9, color: ax.level.color, r: 2 },
                ],
              },
              {
                stack: [
                  { text: `${ax.score} / 4`, bold: true, fontSize: 8, color: ax.level.fg, alignment: "center" },
                  { text: ax.level.label, fontSize: 6.5, bold: true, color: ax.level.fg, alignment: "center" },
                ],
                fillColor: ax.level.bg,
              },
              { text: ax.constat || "—", fontSize: 7.4, color: MUTED },
            ] as TableCell[];
          }),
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
      margin: [0, 0, 0, 10],
    },
    // Préconisations 90 jours
    {
      text: "2. PRÉCONISATIONS PRIORITAIRES (HORIZON 90 JOURS)",
      fontSize: 9.5,
      bold: true,
      color: SLATE,
      margin: [0, 2, 0, 5],
    },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [75, 115, 80, "*"],
        body: [
          ["Priorité", "Axe Gollac ciblé", "Pilier C.O.M.E.S.", "Préconisation opérationnelle"].map((h) => ({
            text: h,
            bold: true,
            fontSize: 7.5,
            color: "#FFFFFF",
            fillColor: SLATE,
          })),
          ...(diag.preconisations.length > 0
            ? diag.preconisations.map((p) => [
                { text: p.priorite, bold: true, fontSize: 7.3, color: p.priorite.startsWith("P1") ? "#991B1B" : SLATE },
                { text: p.axe_gollac_cible, fontSize: 7.3, color: MUTED },
                { text: p.pilier_comes_associe, bold: true, fontSize: 7.3, color: EMERALD },
                { text: p.preconisation_texte, fontSize: 7.5, color: SLATE },
              ])
            : [[{ text: "Aucune préconisation renseignée.", colSpan: 4, italics: true, color: MUTED }, {}, {}, {}]]),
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
    },
    pdfLegalClauseAndSignature(ent, "employeur"),
  ];
}

function buildNotePapripactPdfContent(
  mission: BlfMissionDossier,
  papripact?: PapripactDossier | null
): Content[] {
  const ent = mission.entreprise;
  const actions = getSelectedNotePapripactActions(mission, papripact);
  const totalH = actions.reduce((s, a) => s + (Number(a.heures_internes) || 0), 0);
  const totalBudget = actions.reduce((s, a) => s + (Number(a.cout_estime_ht) || 0), 0);

  return [
    pdfHeaderBand(
      `NOTE D'INTÉGRATION DUERP / PAPRIPACT — EXTRAIT VOLET ORGANISATIONNEL & RPS`,
      `DUERP source : ${ent.duerp_version} (MAJ ${fmtDateFr(ent.duerp_date_maj)}) · À intégrer au PAPRIPACT global par l'employeur (art. L. 4121-3-1)`,
      mission.note_duerp.reference,
      mission.note_duerp.statut,
      ent
    ),
    {
      table: {
        widths: ["*", "*", "*"],
        body: [
          [
            { label: "ACTIONS RPS RETENUES", val: String(actions.length) },
            { label: "HEURES INTERNES TOTALES", val: `${String(Math.round(totalH * 10) / 10).replace(".", ",")} h` },
            { label: "BUDGET PRÉVISIONNEL VOLET BLF HT", val: fmtEuro(totalBudget) },
          ].map((c) => ({
            fillColor: BG_CREAM,
            margin: [8, 5, 8, 5],
            stack: [
              { text: c.label, fontSize: 6.5, bold: true, color: MUTED },
              { text: c.val, fontSize: 12, bold: true, color: SLATE, margin: [0, 2, 0, 0] },
            ],
          })),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
      margin: [0, 0, 0, 10],
    },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [46, 95, 50, "*", "*", 95, 65, 58],
        body: [
          ["Code", "Unité & Risque", "Cotation", "Mesure RPS & Pilier C.O.M.E.S.", "Conditions & Ressources", "Indicateurs de résultat", "Pilote & Échéance", "Heures / HT"].map(
            (h) => ({ text: h, bold: true, fontSize: 7.2, color: "#FFFFFF", fillColor: SLATE })
          ),
          ...(actions.length > 0
            ? actions.map((a): TableCell[] => [
                { text: a.code_action, bold: true, fontSize: 7.3 },
                { stack: [{ text: a.unite_travail || "—", bold: true, fontSize: 7.2 }, { text: a.risque_identifie || "—", fontSize: 6.7, color: MUTED }] },
                { text: a.cotation_duerp, bold: true, fontSize: 7.2, alignment: "center" },
                { stack: [{ text: a.mesure_prevention || "—", bold: true, fontSize: 7.1 }, { text: `${a.pilier_comes} · ${(a.facteur_gollac || []).join(", ")}`, fontSize: 6.4, color: EMERALD }] },
                { stack: [{ text: a.conditions_execution || "—", fontSize: 6.8 }, { text: `Ressources : ${a.ressources_mobilisees || "—"}`, fontSize: 6.4, color: MUTED }] },
                { text: a.indicateurs_resultat || "—", fontSize: 6.8 },
                { stack: [{ text: a.pilote_action || "—", bold: true, fontSize: 6.8 }, { text: `${a.date_debut || "—"} au ${a.date_echeance || "—"}`, fontSize: 6.5, color: MUTED }] },
                { stack: [{ text: `${a.heures_internes} h`, fontSize: 6.8, alignment: "right" }, { text: fmtEuro(a.cout_estime_ht), bold: true, fontSize: 7.2, alignment: "right" }] },
              ])
            : [[{ text: "Aucune action RPS sélectionnée.", colSpan: 8, italics: true, color: MUTED }, {}, {}, {}, {}, {}, {}, {}]]),
          [
            { text: "TOTAL VOLET RPS BLF", bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: SLATE, colSpan: 7 },
            {}, {}, {}, {}, {}, {},
            {
              stack: [
                { text: `${totalH} h`, fontSize: 7, color: "#CBD5E1", alignment: "right" },
                { text: fmtEuro(totalBudget), bold: true, fontSize: 7.5, color: "#E2BA6E", alignment: "right" },
              ],
              fillColor: SLATE,
            },
          ],
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 4, paddingBottom: () => 4 },
      margin: [0, 0, 0, 10],
    },
    {
      columns: [
        {
          width: "50%",
          table: {
            widths: ["*"],
            body: [
              [
                {
                  fillColor: BG_LIGHT,
                  margin: [8, 6, 8, 6],
                  stack: [
                    { text: "POINTS DE VIGILANCE CSE (ART. L. 2312-27)", fontSize: 7.5, bold: true, color: SLATE, margin: [0, 0, 0, 3] },
                    { text: mission.note_duerp.points_vigilance_cse || "—", fontSize: 7.4, color: MUTED, lineHeight: 1.3 },
                  ],
                },
              ],
            ],
          },
          layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
        },
        { width: 10, text: "" },
        {
          width: "50%",
          table: {
            widths: ["*"],
            body: [
              [
                {
                  fillColor: BG_LIGHT,
                  margin: [8, 6, 8, 6],
                  stack: [
                    { text: "RECOMMANDATIONS D'INTÉGRATION AU DUERP", fontSize: 7.5, bold: true, color: EMERALD, margin: [0, 0, 0, 3] },
                    { text: mission.note_duerp.recommandations_integration_duerp || "—", fontSize: 7.4, color: MUTED, lineHeight: 1.3 },
                  ],
                },
              ],
            ],
          },
          layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
        },
      ],
    },
    pdfLegalClauseAndSignature(ent, "employeur"),
  ];
}

function buildFeuilleRoutePdfContent(mission: BlfMissionDossier): Content[] {
  const ent = mission.entreprise;
  const fr = mission.feuille_route;
  const m = computeFeuilleRouteMetrics(fr);

  return [
    pdfHeaderBand(
      `FEUILLE DE ROUTE OPÉRATIONNELLE « C.O.M.E.S. » (90 JOURS)`,
      `Période : ${fmtDateFr(fr.date_debut)} au ${fmtDateFr(fr.date_fin)} · Cible Score 24 : ${fr.score24_initial}/24 vers ${fr.score24_cible}/24 · Objectif : ${fr.objectif_absenteisme || "—"}`,
      fr.reference,
      fr.statut,
      ent
    ),
    {
      table: {
        widths: ["*", "*", "*", "*"],
        body: [
          [
            { label: "AVANCEMENT GLOBAL", val: `${m.avancementPct} %`, sub: `${m.valides}/${m.total} chantiers validés`, accent: EMERALD },
            { label: "CIBLE SCORE 24", val: `${fr.score24_initial} -> ${fr.score24_cible} / 24`, sub: `Gain visé : +${Math.max(0, fr.score24_cible - fr.score24_initial)} pts`, accent: SLATE },
            { label: "OBJECTIF ABSENTÉISME", val: fr.objectif_absenteisme || "—", sub: "Indicateur RH cible", accent: GOLD },
            { label: "GOUVERNANCE COPIL", val: "J+30 · J+60 · J+90", sub: "Points flash 30 min", accent: SLATE },
          ].map((c) => ({
            fillColor: BG_CREAM,
            margin: [5, 3, 5, 3],
            stack: [
              { text: c.label, fontSize: 6, bold: true, color: MUTED },
              { text: c.val, fontSize: 9.5, bold: true, color: c.accent, margin: [0, 1.5, 0, 1] },
              { text: c.sub, fontSize: 6.2, color: MUTED },
            ],
          })),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
      margin: [0, 0, 0, 6],
    },
    // Tableau chantiers + frise chronologique S1 à S12
    {
      text: "1. CHANTIERS PAR PILIER C.O.M.E.S. & FRISE CHRONOLOGIQUE (S1 À S12)",
      fontSize: 8.8,
      bold: true,
      color: SLATE,
      margin: [0, 1, 0, 3],
    },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [74, "*", 115, 76, 128, 108, 48],
        body: [
          ["Pilier C.O.M.E.S.", "Chantier opérationnel", "Livrable produit", "Pilote", "Frise S1 à S12", "Critère validation", "Statut"].map(
            (h) => ({ text: h, bold: true, fontSize: 7.2, color: "#FFFFFF", fillColor: SLATE })
          ),
          ...(fr.chantiers.length > 0
            ? fr.chantiers.map((ch): TableCell[] => {
                const sNum = Math.max(1, Math.min(12, Number(ch.semaine_num) || 6));
                const startX = Math.max(0, (sNum - 2) * 10);
                const barLen = 20;
                const barCol =
                  ch.statut === "Validé" ? "#15803D" : ch.statut === "Bloqué" ? "#B91C1C" : ch.statut === "En cours" ? "#1D4ED8" : GOLD;
                return [
                  { text: ch.pilier_comes, bold: true, fontSize: 7.2, color: EMERALD },
                  { text: ch.intitule_chantier, bold: true, fontSize: 7.2, color: SLATE },
                  { text: ch.livrable_produit || "—", fontSize: 6.9, color: MUTED },
                  { text: ch.pilote_client || "—", fontSize: 7, color: SLATE },
                  {
                    stack: [
                      {
                        canvas: [
                          { type: "rect", x: 0, y: 2, w: 120, h: 7, color: "#E2E8F0", r: 1.5 },
                          { type: "rect", x: Math.min(100, startX), y: 2, w: barLen, h: 7, color: barCol, r: 1.5 },
                        ],
                      },
                      { text: ch.semaine_echeance || `S${sNum}`, fontSize: 6.5, color: MUTED, margin: [0, 2, 0, 0] },
                    ],
                  },
                  { text: ch.critere_validation || "—", fontSize: 6.8, color: MUTED },
                  { text: ch.statut, bold: true, fontSize: 7, alignment: "center", color: barCol },
                ];
              })
            : [[{ text: "Aucun chantier renseigné.", colSpan: 7, italics: true, color: MUTED }, {}, {}, {}, {}, {}, {}]]),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 2.2, paddingBottom: () => 2.2 },
      margin: [0, 0, 0, 6],
    },
    // Jalons COPIL
    {
      text: "2. JALONS COMITÉS DE PILOTAGE (COPIL FLASH 30 MIN)",
      fontSize: 8.8,
      bold: true,
      color: SLATE,
      margin: [0, 1, 0, 3],
    },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [55, 85, 220, "*"],
        body: [
          ["Jalon", "Date prévue", "Participants", "Objectif d'arbitrage"].map((h) => ({
            text: h,
            bold: true,
            fontSize: 7.5,
            color: "#FFFFFF",
            fillColor: SLATE,
          })),
          ...(fr.copils || []).map((cp) => [
            { text: cp.jalon, bold: true, fontSize: 7.5, color: GOLD },
            { text: fmtDateFr(cp.date_prevue), fontSize: 7.5 },
            { text: cp.participants || "—", fontSize: 7.5 },
            { text: cp.objectif || "—", fontSize: 7.5, color: MUTED },
          ]),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 2, paddingBottom: () => 2 },
    },
    pdfLegalClauseAndSignature(ent, "employeur"),
  ];
}

function buildAtelierPdfContent(
  mission: BlfMissionDossier,
  at: BlfCompteRenduAtelier
): Content[] {
  const ent = mission.entreprise;
  return [
    pdfHeaderBand(
      `COMPTE-RENDU D'ATELIER COLLECTIF — ${at.numero_atelier.toUpperCase()}`,
      `${at.titre_atelier || "Régulation organisationnelle"} · Le ${fmtDateFr(at.date_atelier)} (${at.horaire_debut} - ${at.horaire_fin}) · Animateur : ${at.animateur}`,
      at.reference,
      at.statut,
      ent
    ),
    {
      table: {
        widths: [130, "*"],
        body: [
          [{ text: "Piliers C.O.M.E.S. travaillés", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 }, { text: (at.piliers_comes_travailles || []).join(" · ") || "—", bold: true, fontSize: 8, color: EMERALD }],
          [{ text: "Présence & Fonctions", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 }, { text: `${at.nb_participants_presents}/${at.nb_participants_attendus} présents · ${at.fonctions_representees || "—"}`, fontSize: 8 }],
          [{ text: "Prochain atelier prévu", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 }, { text: fmtDateFr(at.date_prochain_atelier), fontSize: 8 }],
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 6, paddingRight: () => 6, paddingTop: () => 3.5, paddingBottom: () => 3.5 },
      margin: [0, 0, 0, 8],
    },
    {
      table: {
        widths: ["*"],
        body: [[{ fillColor: BG_CREAM, margin: [8, 5, 8, 5], text: `CONFIDENTIALITÉ COLLECTIVE : ${CLAUSE_CONFIDENTIALITE_ATELIER}`, fontSize: 7.5, italics: true, color: SLATE }]],
      },
      layout: { hLineColor: () => GOLD, vLineColor: () => GOLD },
      margin: [0, 0, 0, 10],
    },
    { text: "1. IRRITANTS ORGANISATIONNELS IDENTIFIÉS ET TRANCHÉS", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: ["38%", "62%"],
        body: [
          ["Irritant identifié", "Constat factuel collectif"].map((h) => ({ text: h, bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: SLATE })),
          ...(at.irritants.length > 0
            ? at.irritants.map((i) => [{ text: i.titre_irritant, bold: true, fontSize: 7.6 }, { text: i.constat_factuel, fontSize: 7.6, color: MUTED }])
            : [[{ text: "Aucun irritant consigné.", colSpan: 2, italics: true, color: MUTED }, {}]]),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 4, paddingBottom: () => 4 },
      margin: [0, 0, 0, 10],
    },
    { text: "2. RÈGLES DU JEU ACTÉES COLLECTIVEMENT", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: [70, "*", 130],
        body: [
          ["Date d'effet", "Règle actée", "Périmètre d'application"].map((h) => ({ text: h, bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: EMERALD })),
          ...(at.regles_actees.length > 0
            ? at.regles_actees.map((r) => [{ text: fmtDateFr(r.date_effet), bold: true, fontSize: 7.5 }, { text: r.regle_actee, fontSize: 7.6 }, { text: r.perimetre_application, fontSize: 7.5, color: MUTED }])
            : [[{ text: "Aucune règle consignée.", colSpan: 3, italics: true, color: MUTED }, {}, {}]]),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 4, paddingBottom: () => 4 },
      margin: [0, 0, 0, 10],
    },
    { text: "3. PLAN D'ACTIONS INTER-ATELIERS", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: ["*", 105, 72, 55],
        body: [
          ["Action à mener", "Responsable", "Échéance", "Statut"].map((h) => ({ text: h, bold: true, fontSize: 7.5, color: "#FFFFFF", fillColor: SLATE })),
          ...(at.actions_inter_ateliers.length > 0
            ? at.actions_inter_ateliers.map((aa): TableCell[] => [{ text: aa.action, fontSize: 7.6 }, { text: aa.responsable, bold: true, fontSize: 7.5 }, { text: fmtDateFr(aa.echeance), fontSize: 7.5 }, { text: aa.statut, bold: true, fontSize: 7.5, alignment: "center" }])
            : [[{ text: "Aucune action inter-atelier.", colSpan: 4, italics: true, color: MUTED }, {}, {}, {}]]),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 4, paddingBottom: () => 4 },
    },
    pdfLegalClauseAndSignature(ent, "employeur"),
  ];
}

function buildIndividuelPdfContent(
  mission: BlfMissionDossier,
  acc: BlfAccompagnementIndividuel,
  isDraftForEmployee: boolean
): Content[] {
  const ent = mission.entreprise;
  const assiduite = computeAssiduiteIndividuelle(acc);
  // STRICTEMENT JAMAIS acc.notes_seances_privees !
  return [
    pdfHeaderBand(
      isDraftForEmployee
        ? "BROUILLON DE SYNTHÈSE INDIVIDUELLE — RELECTURE SALARIÉ (NE PAS TRANSMETTRE)"
        : "SYNTHÈSE D'ACCOMPAGNEMENT INDIVIDUEL — RESTITUTION DIRECTION / RH",
      `Cadre : ${acc.cadre_intervention} · Synthèse exclusivement organisationnelle validée par le salarié`,
      acc.reference,
      isDraftForEmployee ? "Brouillon Relecture" : acc.statut,
      ent
    ),
    {
      table: {
        widths: [130, "*", 110, "*"],
        body: [
          [
            { text: "Salarié accompagné", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
            { text: acc.salarie_nom_prenom || "—", bold: true, fontSize: 8.2 },
            { text: "Poste / Fonction", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
            { text: acc.poste_fonction || "—", fontSize: 8 },
          ],
          [
            { text: "Séances réalisées", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
            { text: `${acc.liste_seances.filter((s) => s.present).length} / ${acc.liste_seances.length} séances (${acc.liste_seances.map((s) => fmtDateFr(s.date)).join(", ")})`, fontSize: 7.6 },
            { text: "Taux d'assiduité", bold: true, fillColor: BG_LIGHT, fontSize: 7.8 },
            { text: `${assiduite} %`, bold: true, fontSize: 8.5, color: EMERALD },
          ],
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 5, paddingRight: () => 5, paddingTop: () => 4, paddingBottom: () => 4 },
      margin: [0, 0, 0, 10],
    },
    { text: "1. LEVIERS OPÉRATIONNELS MIS EN PLACE PAR LE SALARIÉ (MÉTHODE C.O.M.E.S.)", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 2, 0, 5] },
    {
      ul:
        acc.leviers_mis_en_place_salarie.length > 0
          ? acc.leviers_mis_en_place_salarie.map((l) => ({ text: l, fontSize: 8.2, margin: [0, 0, 0, 3] }))
          : [{ text: "Aucun levier renseigné.", italics: true, color: MUTED }],
      margin: [8, 0, 0, 10],
    },
    { text: "2. AJUSTEMENTS D'ORGANISATION DE POSTE RECOMMANDÉS À L'EMPLOYEUR", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 2, 0, 5] },
    {
      ul:
        acc.ajustements_poste_recommandes_employeur.length > 0
          ? acc.ajustements_poste_recommandes_employeur.map((a) => ({ text: a, fontSize: 8.2, margin: [0, 0, 0, 3] }))
          : [{ text: "Aucun ajustement recommandé.", italics: true, color: MUTED }],
      margin: [8, 0, 0, 10],
    },
    { text: "3. VOLET HORS CHAMP ORGANISATIONNEL (MENTION NEUTRE CONFORME RGPD)", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 2, 0, 5] },
    {
      table: {
        widths: ["*"],
        body: [[{ fillColor: BG_LIGHT, margin: [8, 6, 8, 6], text: acc.volet_hors_champ_organisationnel, fontSize: 8, color: SLATE }]],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
      margin: [0, 0, 0, 8],
    },
    pdfLegalClauseAndSignature(ent, "individuel", {
      salarie: acc.salarie_nom_prenom,
      dateValidation: acc.date_validation_salarie,
      dateRemiseRh: acc.date_remise_rh,
    }),
  ];
}

function buildBilanImpactPdfContent(
  mission: BlfMissionDossier,
  papripact?: PapripactDossier | null
): Content[] {
  const ent = mission.entreprise;
  const b = mission.bilan_impact;
  const m = computeBilanImpactMetrics(mission, papripact);
  const barW = 140;

  return [
    pdfHeaderBand(
      `BILAN DE CLÔTURE & MESURE D'IMPACT (+6 MOIS) — PREUVE DE ROI`,
      `Comparatif Avant / Après Grille Score 24, Exécution PAPRIPACT & Indicateurs RH · Exercice ${ent.exercice_annee}`,
      b.reference,
      b.statut,
      ent
    ),
    // KPI ROI Banner
    {
      table: {
        widths: ["*", "*", "*", "*"],
        body: [
          [
            {
              label: "DELTA SCORE 24 (+6 MOIS)",
              val: `${m.scoreInitial}/24 -> ${m.scoreFinal}/24`,
              sub: `${m.deltaTotal >= 0 ? "+" : ""}${m.deltaTotal} pts (Cible : ${m.scoreCible}/24 ${m.cibleAtteinte ? "ATTEINTE" : ""})`,
              accent: m.deltaTotal >= 0 ? EMERALD : "#991B1B",
            },
            {
              label: "EXÉCUTION PAPRIPACT RPS",
              val: `${m.tauxExecutionPapPct} %`,
              sub: `${m.actionsRealiseesBlf}/${m.actionsPrevuesBlf} actions · ${fmtEuro(m.budgetRealiseHt)} / ${fmtEuro(m.budgetPrevuHt)}`,
              accent: SLATE,
            },
            {
              label: "ARRÊTS COURTS (< 15 J)",
              val: `${b.arrets_courts_avant} -> ${b.arrets_courts_apres}`,
              sub: m.evolArretsCourtsPct !== null ? `Évolution : ${m.evolArretsCourtsPct > 0 ? "+" : ""}${m.evolArretsCourtsPct} %` : "—",
              accent: (m.evolArretsCourtsPct ?? 0) <= 0 ? EMERALD : "#991B1B",
            },
            {
              label: "TENUE DES RITUELS C.O.M.E.S.",
              val: `${b.taux_tenue_rituels_pct} %`,
              sub: `Arrêts longs : ${b.arrets_longs_avant} -> ${b.arrets_longs_apres}`,
              accent: GOLD,
            },
          ].map((c) => ({
            fillColor: BG_CREAM,
            margin: [5, 5, 5, 5],
            stack: [
              { text: c.label, fontSize: 6.2, bold: true, color: MUTED },
              { text: c.val, fontSize: 10.5, bold: true, color: c.accent, margin: [0, 2, 0, 1] },
              { text: c.sub, fontSize: 6.5, color: MUTED },
            ],
          })),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
      margin: [0, 0, 0, 9],
    },
    {
      table: {
        widths: ["*"],
        body: [[{ fillColor: BG_LIGHT, margin: [8, 6, 8, 6], stack: [{ text: "SYNTHÈSE DE CLÔTURE", fontSize: 7.8, bold: true, color: SLATE }, { text: b.synthese_cloture || "—", fontSize: 8, color: SLATE, margin: [0, 2, 0, 0] }] }]],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => EMERALD, vLineWidth: (i: number) => (i === 0 ? 3 : 0.5) },
      margin: [0, 0, 0, 9],
    },
    { text: "1. ÉVOLUTION AVANT / APRÈS — GRILLE SCORE 24 (6 AXES GOLLAC)", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 0, 0, 5] },
    {
      table: {
        headerRows: 1,
        dontBreakRows: true,
        widths: ["*", barW + 10, 42, 42, 46, 58],
        body: [
          ["Axe Gollac", "Comparatif Avant (gris) / Après (émeraude)", "Initial", "Final", "Delta", "Statut final"].map((h) => ({
            text: h,
            bold: true,
            fontSize: 7.2,
            color: "#FFFFFF",
            fillColor: SLATE,
          })),
          ...m.axesDelta.map((ax): TableCell[] => {
            const wInit = ax.initial > 0 ? Math.max(2, Math.round((ax.initial / 4) * barW)) : 0;
            const wFin = ax.final > 0 ? Math.max(2, Math.round((ax.final / 4) * barW)) : 0;
            return [
              { text: ax.label, bold: true, fontSize: 7.4 },
              {
                canvas: [
                  { type: "rect", x: 0, y: 1, w: barW, h: 4.5, color: "#E2E8F0" },
                  { type: "rect", x: 0, y: 1, w: wInit, h: 4.5, color: "#64748B" },
                  { type: "rect", x: 0, y: 6.5, w: barW, h: 4.5, color: "#E2E8F0" },
                  { type: "rect", x: 0, y: 6.5, w: wFin, h: 4.5, color: EMERALD },
                ],
              },
              { text: `${ax.initial}/4`, alignment: "center", fontSize: 7.5 },
              { text: `${ax.final}/4`, bold: true, alignment: "center", fontSize: 7.5, color: EMERALD },
              { text: `${ax.delta >= 0 ? "+" : ""}${ax.delta}`, bold: true, alignment: "center", fontSize: 7.5, color: ax.delta >= 0 ? EMERALD : "#991B1B" },
              { text: ax.finalLevel.label, bold: true, alignment: "center", fontSize: 7, fillColor: ax.finalLevel.bg, color: ax.finalLevel.fg },
            ];
          }),
        ],
      },
      layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 3.5, paddingBottom: () => 3.5 },
      margin: [0, 0, 0, 9],
    },
    ...(b.indicateurs_personnalises.length > 0
      ? [
          { text: "2. INDICATEURS RH & OPÉRATIONNELS COMPLÉMENTAIRES", fontSize: 9.5, bold: true, color: SLATE, margin: [0, 0, 0, 4] } as Content,
          {
            table: {
              headerRows: 1,
              dontBreakRows: true,
              widths: ["*", 68, 68, "*"],
              body: [
                ["Indicateur suivi", "Avant (T0)", "Après (+6 m)", "Commentaire"].map((h) => ({ text: h, bold: true, fontSize: 7.3, color: "#FFFFFF", fillColor: SLATE })),
                ...b.indicateurs_personnalises.map((ip): TableCell[] => [
                  { text: ip.libelle, bold: true, fontSize: 7.4 },
                  { text: ip.avant, fontSize: 7.4, alignment: "center" },
                  { text: ip.apres, bold: true, fontSize: 7.4, alignment: "center", color: EMERALD },
                  { text: ip.commentaire, fontSize: 7.3, color: MUTED },
                ]),
              ],
            },
            layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 4, paddingRight: () => 4, paddingTop: () => 3.5, paddingBottom: () => 3.5 },
            margin: [0, 0, 0, 9],
          } as Content,
        ]
      : []),
    {
      columns: [
        {
          width: "49%",
          table: {
            widths: ["*"],
            body: [[{ fillColor: BG_LIGHT, margin: [7, 6, 7, 6], stack: [{ text: "POINTS DE VIGILANCE DÉRIVE", fontSize: 7.4, bold: true, color: "#9A3412" }, { text: b.points_vigilance_derive || "—", fontSize: 7.4, color: MUTED, margin: [0, 2, 0, 0] }] }]],
          },
          layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
        },
        { width: 8, text: "" },
        {
          width: "49%",
          table: {
            widths: ["*"],
            body: [[{ fillColor: BG_LIGHT, margin: [7, 6, 7, 6], stack: [{ text: "RECOMMANDATIONS N+1 (CONTINUITÉ)", fontSize: 7.4, bold: true, color: EMERALD }, { text: b.recommandations_n_plus_1 || "—", fontSize: 7.4, color: MUTED, margin: [0, 2, 0, 0] }] }]],
          },
          layout: { hLineColor: () => BORDER, vLineColor: () => BORDER },
        },
      ],
    },
    pdfLegalClauseAndSignature(ent, "employeur"),
  ];
}

// ==============================================================================
// 2. GÉNÉRATEUR PDF PRINCIPAL (INDIVIDUEL PAR MODULE OU DOSSIER COMPLET COMPILÉ)
// ==============================================================================
export async function generateMissionPdf(
  mission: BlfMissionDossier,
  reportType: MissionReportType,
  options?: {
    itemId?: string;
    papripact?: PapripactDossier | null;
    compiledSections?: string[]; // ["diagnostic", "note_papripact", "feuille_route", "atelier", "individuel", "bilan_impact"]
  }
): Promise<Buffer> {
  const pdfmake = loadPdfMake();
  const ent = mission.entreprise;
  const pap = options?.papripact || null;

  let orientation: "portrait" | "landscape" = "portrait";
  let watermark: TDocumentDefinitions["watermark"] = undefined;
  let content: Content[] = [];
  let footerTitle = `Mission BLF ${ent.exercice_annee}`;

  if (reportType === "diagnostic") {
    const diag =
      mission.diagnostics.find((d) => d.id === options?.itemId) || mission.diagnostics[0];
    if (!diag) throw new Error("Aucun diagnostic Score 24 dans ce dossier.");
    content = buildDiagnosticPdfContent(mission, diag);
    footerTitle = `Diagnostic Score 24 (${diag.reference})`;
  } else if (reportType === "note_papripact") {
    orientation = "landscape";
    content = buildNotePapripactPdfContent(mission, pap);
    footerTitle = `Note DUERP / PAPRIPACT (${mission.note_duerp.reference})`;
  } else if (reportType === "feuille_route") {
    orientation = "landscape";
    content = buildFeuilleRoutePdfContent(mission);
    footerTitle = `Feuille de Route C.O.M.E.S. (${mission.feuille_route.reference})`;
  } else if (reportType === "atelier") {
    const at =
      mission.ateliers.find((a) => a.id === options?.itemId) || mission.ateliers[0];
    if (!at) throw new Error("Aucun compte-rendu d'atelier dans ce dossier.");
    content = buildAtelierPdfContent(mission, at);
    footerTitle = `CR Atelier (${at.reference})`;
  } else if (reportType === "individuel_rh" || reportType === "individuel_brouillon") {
    const acc =
      mission.accompagnements.find((a) => a.id === options?.itemId) ||
      mission.accompagnements[0];
    if (!acc) throw new Error("Aucune synthèse individuelle dans ce dossier.");
    if (reportType === "individuel_rh" && !acc.valide_par_salarie) {
      throw new Error("VERROU_SALARIE: Impossible d'exporter le PDF RH sans validation préalable du salarié.");
    }
    const isDraft = reportType === "individuel_brouillon";
    if (isDraft) {
      watermark = {
        text: "BROUILLON RELECTURE SALARIÉ — NE PAS TRANSMETTRE",
        color: "#DC2626",
        opacity: 0.14,
        bold: true,
        fontSize: 28,
      };
    }
    content = buildIndividuelPdfContent(mission, acc, isDraft);
    footerTitle = isDraft ? `Brouillon Relecture (${acc.reference})` : `Synthèse Individuelle (${acc.reference})`;
  } else if (reportType === "bilan_impact") {
    content = buildBilanImpactPdfContent(mission, pap);
    footerTitle = `Bilan d'Impact +6 mois (${mission.bilan_impact.reference})`;
  } else if (reportType === "dossier_complet") {
    const sections = options?.compiledSections || [
      "diagnostic",
      "note_papripact",
      "feuille_route",
      "atelier",
      "individuel",
      "bilan_impact",
    ];
    footerTitle = `Dossier Complet Mission BLF ${ent.exercice_annee}`;

    // Page de garde + Sommaire automatique
    const tocItems: string[] = [];
    if (sections.includes("diagnostic") && mission.diagnostics.length > 0) {
      mission.diagnostics.forEach((d) =>
        tocItems.push(`Diagnostic Flash RPS — Grille Score 24 (${d.type_mesure.replace(/_/g, " ")}) — ${d.reference}`)
      );
    }
    if (sections.includes("note_papripact")) {
      tocItems.push(`Note d'Intégration DUERP / PAPRIPACT (Volet RPS) — ${mission.note_duerp.reference}`);
    }
    if (sections.includes("feuille_route")) {
      tocItems.push(`Feuille de Route Opérationnelle C.O.M.E.S. (90 jours) — ${mission.feuille_route.reference}`);
    }
    if (sections.includes("atelier") && mission.ateliers.length > 0) {
      mission.ateliers.forEach((a) => tocItems.push(`Compte-Rendu ${a.numero_atelier} : ${a.titre_atelier} — ${a.reference}`));
    }
    const validatedInd = mission.accompagnements.filter((a) => a.valide_par_salarie);
    if (sections.includes("individuel") && validatedInd.length > 0) {
      validatedInd.forEach((ind) =>
        tocItems.push(`Synthèse d'Accompagnement Individuel validée — ${ind.reference}`)
      );
    }
    if (sections.includes("bilan_impact")) {
      tocItems.push(`Bilan de Clôture & Mesure d'Impact (+6 mois) — ${mission.bilan_impact.reference}`);
    }

    content.push(
      {
        table: {
          widths: ["*"],
          body: [
            [
              {
                fillColor: SLATE,
                margin: [20, 26, 20, 26],
                stack: [
                  { text: "BRISER LES FRONTIÈRES (BLF) · CABINET DE CONSEIL ORGANISATIONNEL & PRÉVENTION RPS", fontSize: 8.5, bold: true, color: "#E2BA6E" },
                  { text: `DOSSIER COMPLET DE MISSION B2B — EXERCICE ${ent.exercice_annee}`, fontSize: 20, bold: true, color: "#FFFFFF", margin: [0, 12, 0, 6] },
                  { text: ent.raison_sociale, fontSize: 15, bold: true, color: "#E2BA6E", margin: [0, 0, 0, 6] },
                  { text: `SIRET ${fmtSiret(ent.siret)} · ${ent.etablissement_site || "—"} · Effectif : ${ent.effectif_moyen_annuel} salariés`, fontSize: 9.5, color: "#CBD5E1" },
                ],
              },
            ],
          ],
        },
        layout: { hLineWidth: (i: number) => (i === 1 ? 4 : 0), vLineWidth: () => 0, hLineColor: () => GOLD },
        margin: [0, 10, 0, 22],
      },
      { text: "SOMMAIRE DU DOSSIER COMPILÉ", fontSize: 11, bold: true, color: SLATE, margin: [0, 0, 0, 8] },
      {
        ol: tocItems.map((t) => ({ text: t, fontSize: 9.5, color: SLATE, margin: [0, 0, 0, 5] })),
        margin: [10, 0, 0, 24],
      },
      {
        table: {
          widths: [140, "*"],
          body: [
            [{ text: "Dirigeant / Employeur", bold: true, fillColor: BG_LIGHT }, `${ent.employeur_nom || "—"} (${ent.employeur_fonction || "—"})`],
            [{ text: "Pilote / Référent RH", bold: true, fillColor: BG_LIGHT }, `${ent.pilote_nom || "—"} (${ent.pilote_fonction || "—"})`],
            [{ text: "DUERP Source", bold: true, fillColor: BG_LIGHT }, `${ent.duerp_version || "—"} (MAJ ${fmtDateFr(ent.duerp_date_maj)})`],
            [{ text: "Intervenants associés", bold: true, fillColor: BG_LIGHT }, ent.intervenants_associes || "—"],
          ],
        },
        layout: { hLineColor: () => BORDER, vLineColor: () => BORDER, paddingLeft: () => 6, paddingRight: () => 6, paddingTop: () => 5, paddingBottom: () => 5 },
        margin: [0, 0, 0, 20],
      },
      {
        table: {
          widths: ["*"],
          body: [[{ fillColor: BG_CREAM, margin: [10, 8, 10, 8], text: CLAUSE_PERIMETRE_BLF, fontSize: 7.8, color: MUTED, lineHeight: 1.35 }]],
        },
        layout: { hLineColor: () => BORDER, vLineColor: () => GOLD, vLineWidth: (i: number) => (i === 0 ? 3 : 0.5) },
      }
    );

    const pushSection = (blocks: Content[], pageOrientation: "portrait" | "landscape") => {
      if (blocks.length === 0) return;
      const first = { ...(blocks[0] as unknown as Record<string, unknown>), pageBreak: "before", pageOrientation } as Content;
      content.push(first, ...blocks.slice(1));
    };

    if (sections.includes("diagnostic")) {
      mission.diagnostics.forEach((d) => pushSection(buildDiagnosticPdfContent(mission, d), "portrait"));
    }
    if (sections.includes("note_papripact")) {
      pushSection(buildNotePapripactPdfContent(mission, pap), "landscape");
    }
    if (sections.includes("feuille_route")) {
      pushSection(buildFeuilleRoutePdfContent(mission), "landscape");
    }
    if (sections.includes("atelier")) {
      mission.ateliers.forEach((a) => pushSection(buildAtelierPdfContent(mission, a), "portrait"));
    }
    if (sections.includes("individuel")) {
      validatedInd.forEach((ind) => pushSection(buildIndividuelPdfContent(mission, ind, false), "portrait"));
    }
    if (sections.includes("bilan_impact")) {
      pushSection(buildBilanImpactPdfContent(mission, pap), "portrait");
    }
  }

  const sanitizePdfNode = (node: unknown): unknown => {
    if (typeof node === "string") {
      return node
        .replace(/→/g, "->")
        .replace(/←/g, "<-")
        .replace(/≥/g, ">=")
        .replace(/≤/g, "<=")
        .replace(/≠/g, "!=")
        .replace(/✓/g, "OK")
        .replace(/✗/g, "X");
    }
    if (Array.isArray(node)) return node.map(sanitizePdfNode);
    if (node && typeof node === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
        out[k] = typeof v === "function" ? v : sanitizePdfNode(v);
      }
      return out;
    }
    return node;
  };

  const docDef: TDocumentDefinitions = {
    pageSize: "A4",
    pageOrientation: orientation,
    pageMargins: [28, 28, 28, 36],
    watermark,
    defaultStyle: { font: "Roboto", fontSize: 8.5, color: SLATE },
    footer: (currentPage: number, pageCount: number) => ({
      margin: [28, 8, 28, 0],
      columns: [
        {
          text: `${footerTitle} — ${ent.raison_sociale} (SIRET ${fmtSiret(ent.siret)}) | Confidentiel Direction / RH / CSE`,
          fontSize: 7.2,
          color: MUTED,
        },
        {
          text: `Page ${currentPage} / ${pageCount}`,
          fontSize: 7.5,
          bold: true,
          color: SLATE,
          alignment: "right",
          width: 70,
        },
      ],
    }),
    content: sanitizePdfNode(content) as Content[],
  };

  const buf = await pdfmake.createPdf(docDef).getBuffer();
  return Buffer.from(buf);
}

// ==============================================================================
// 3. EXPORT EXCEL (.xlsx) — INDIVIDUEL OU CLASSEUR MISSION CONSOLIDÉ (5 ONGLETS)
//    (STRICTEMENT ZERO NOTE PRIVÉE MODULE 5)
// ==============================================================================
export async function generateMissionXlsx(
  mission: BlfMissionDossier,
  reportType: MissionReportType,
  papripact?: PapripactDossier | null
): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Briser les Frontières (BLF)";
  const ent = mission.entreprise;
  const thin: Partial<ExcelJS.Borders> = {
    top: { style: "thin", color: { argb: "CBD5E1" } },
    left: { style: "thin", color: { argb: "CBD5E1" } },
    bottom: { style: "thin", color: { argb: "CBD5E1" } },
    right: { style: "thin", color: { argb: "CBD5E1" } },
  };

  const styleHeader = (ws: ExcelJS.Worksheet, rowIdx: number, colCount: number, bg = "1E293B") => {
    ws.getRow(rowIdx).height = 24;
    for (let c = 1; c <= colCount; c++) {
      const cell = ws.getCell(rowIdx, c);
      cell.font = { name: "Calibri", size: 10, bold: true, color: { argb: "FFFFFF" } };
      cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: bg } };
      cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
      cell.border = thin;
    }
  };

  const addSyntheseSheet = () => {
    const ws = wb.addWorksheet("Synthese_Client", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
    ws.mergeCells("A1:D1");
    ws.getCell("A1").value = `DOSSIER MISSION B2B BLF — ${ent.raison_sociale} (${ent.exercice_annee})`;
    ws.getCell("A1").font = { name: "Calibri", size: 14, bold: true, color: { argb: "FFFFFF" } };
    ws.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "1E293B" } };
    ws.getRow(1).height = 30;

    const rows: [string, string | number, string, string | number][] = [
      ["Raison sociale", ent.raison_sociale, "SIRET", fmtSiret(ent.siret)],
      ["Site / Établissement", ent.etablissement_site, "Effectif moyen annuel", ent.effectif_moyen_annuel],
      ["DUERP source", `${ent.duerp_version} (${fmtDateFr(ent.duerp_date_maj)})`, "Exercice", ent.exercice_annee],
      ["Dirigeant / Employeur", `${ent.employeur_nom} (${ent.employeur_fonction})`, "Pilote / DRH", `${ent.pilote_nom} (${ent.pilote_fonction})`],
      ["Intervenants", ent.intervenants_associes, "Version dossier", `v${mission.version}`],
    ];
    rows.forEach((r, i) => {
      const row = ws.getRow(3 + i);
      row.height = 22;
      r.forEach((v, ci) => {
        const cell = ws.getCell(3 + i, ci + 1);
        cell.value = v;
        cell.border = thin;
        cell.font = { name: "Calibri", size: 10, bold: ci === 0 || ci === 2 };
      });
    });
    ws.mergeCells("A10:D12");
    ws.getCell("A10").value = CLAUSE_PERIMETRE_BLF;
    ws.getCell("A10").font = { name: "Calibri", size: 9, italic: true, color: { argb: "475569" } };
    ws.getCell("A10").alignment = { wrapText: true, vertical: "middle" };
    ws.columns = [{ width: 24 }, { width: 40 }, { width: 24 }, { width: 34 }];
  };

  const addDiagnosticSheet = () => {
    const ws = wb.addWorksheet("Diagnostic_Score24", { pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: true, fitToWidth: 1 } });
    ws.mergeCells("A1:E1");
    ws.getCell("A1").value = `GRILLE SCORE 24 (GOLLAC) — ${ent.raison_sociale}`;
    ws.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
    ws.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "1E293B" } };
    ws.getRow(1).height = 28;

    const diagInit = mission.diagnostics.find((d) => d.type_mesure === "Initial") || mission.diagnostics[0];
    const diagFinal = mission.diagnostics.find((d) => d.type_mesure === "Final_6_mois");
    const mInit = diagInit ? computeDiagnosticMetrics(diagInit) : null;
    const mFinal = diagFinal ? computeDiagnosticMetrics(diagFinal) : null;

    ws.getRow(3).values = ["Axe Gollac", "Score Initial (/4)", "Score Final +6m (/4)", "Évolution (pts)", "Constat Initial"];
    styleHeader(ws, 3, 5, "0F5C45");

    for (let i = 0; i < 6; i++) {
      const r = 4 + i;
      ws.getRow(r).height = 28;
      ws.getCell(r, 1).value = mInit ? mInit.axes[i].label : `Axe ${i + 1}`;
      ws.getCell(r, 2).value = mInit ? mInit.axes[i].score : 0;
      ws.getCell(r, 3).value = mFinal ? mFinal.axes[i].score : "";
      ws.getCell(r, 4).value = mFinal ? { formula: `C${r}-B${r}` } : "";
      ws.getCell(r, 5).value = mInit ? mInit.axes[i].constat : "";
      for (let c = 1; c <= 5; c++) {
        ws.getCell(r, c).border = thin;
        ws.getCell(r, c).alignment = { vertical: "middle", horizontal: c >= 2 && c <= 4 ? "center" : "left", wrapText: true };
      }
    }

    // Ligne TOTAL avec formules SUM & AVERAGE
    ws.getRow(10).height = 24;
    ws.getCell("A10").value = "TOTAL SCORE 24 (/24)";
    ws.getCell("B10").value = { formula: "SUM(B4:B9)" };
    ws.getCell("C10").value = mFinal ? { formula: "SUM(C4:C9)" } : "";
    ws.getCell("D10").value = mFinal ? { formula: "C10-B10" } : "";
    ws.getCell("E10").value = { formula: 'ROUND(B10/24*100,1) & "% maîtrise initiale"' };
    styleHeader(ws, 10, 5, "1E293B");

    ws.getCell("A11").value = "MOYENNE PAR AXE (/4)";
    ws.getCell("B11").value = { formula: "AVERAGE(B4:B9)" };
    ws.getCell("B11").numFmt = "0.00";
    if (mFinal) {
      ws.getCell("C11").value = { formula: "AVERAGE(C4:C9)" };
      ws.getCell("C11").numFmt = "0.00";
    }
    ws.addConditionalFormatting({
      ref: "B4:C9",
      rules: [
        { type: "cellIs", operator: "lessThan", formulae: ["2"], priority: 1, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FEE2E2" } }, font: { bold: true, color: { argb: "991B1B" } } } },
        { type: "cellIs", operator: "equal", formulae: ["2"], priority: 2, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "FFEDD5" } }, font: { bold: true, color: { argb: "9A3412" } } } },
        { type: "cellIs", operator: "greaterThan", formulae: ["2"], priority: 3, style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: "DCFCE7" } }, font: { bold: true, color: { argb: "166534" } } } },
      ],
    });
    ws.columns = [{ width: 34 }, { width: 18 }, { width: 18 }, { width: 16 }, { width: 52 }];
  };

  const addFeuilleRouteSheet = () => {
    const ws = wb.addWorksheet("Feuille_Route_COMES", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
    ws.mergeCells("A1:G1");
    ws.getCell("A1").value = `FEUILLE DE ROUTE C.O.M.E.S. (90 JOURS) — ${ent.raison_sociale}`;
    ws.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
    ws.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "1E293B" } };
    ws.getRow(1).height = 28;

    ws.getRow(3).values = ["Pilier C.O.M.E.S.", "Chantier opérationnel", "Livrable", "Pilote", "Échéance", "Critère validation", "Statut"];
    styleHeader(ws, 3, 7, "0F5C45");

    mission.feuille_route.chantiers.forEach((ch, i) => {
      const r = 4 + i;
      ws.getRow(r).height = 26;
      ws.getRow(r).values = [ch.pilier_comes, ch.intitule_chantier, ch.livrable_produit, ch.pilote_client, ch.semaine_echeance, ch.critere_validation, ch.statut];
      for (let c = 1; c <= 7; c++) {
        ws.getCell(r, c).border = thin;
        ws.getCell(r, c).alignment = { vertical: "middle", wrapText: true };
      }
    });
    const lastR = Math.max(4, 3 + mission.feuille_route.chantiers.length);
    const totR = lastR + 1;
    ws.getCell(totR, 1).value = "AVANCEMENT";
    ws.getCell(totR, 2).value = { formula: `IFERROR(COUNTIF(G4:G${lastR},"Validé")/COUNTA(B4:B${lastR}),0)` };
    ws.getCell(totR, 2).numFmt = "0.0%";
    styleHeader(ws, totR, 7, "1E293B");
    ws.columns = [{ width: 18 }, { width: 34 }, { width: 30 }, { width: 20 }, { width: 16 }, { width: 34 }, { width: 14 }];
  };

  const addAteliersSheet = () => {
    const ws = wb.addWorksheet("Ateliers", { pageSetup: { paperSize: 9, orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
    ws.mergeCells("A1:F1");
    ws.getCell("A1").value = `COMPTES-RENDUS D'ATELIERS COLLECTIFS — ${ent.raison_sociale}`;
    ws.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
    ws.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "1E293B" } };
    ws.getRow(1).height = 28;

    ws.getRow(3).values = ["Atelier", "Date", "Type", "Élément consigné", "Responsable / Périmètre", "Échéance / Statut"];
    styleHeader(ws, 3, 6, "0F5C45");

    let r = 4;
    mission.ateliers.forEach((at) => {
      at.regles_actees.forEach((reg) => {
        ws.getRow(r).values = [at.numero_atelier, fmtDateFr(at.date_atelier), "Règle actée", reg.regle_actee, reg.perimetre_application, fmtDateFr(reg.date_effet)];
        for (let c = 1; c <= 6; c++) ws.getCell(r, c).border = thin;
        r++;
      });
      at.actions_inter_ateliers.forEach((aa) => {
        ws.getRow(r).values = [at.numero_atelier, fmtDateFr(at.date_atelier), "Action inter-atelier", aa.action, aa.responsable, `${fmtDateFr(aa.echeance)} · ${aa.statut}`];
        for (let c = 1; c <= 6; c++) ws.getCell(r, c).border = thin;
        r++;
      });
    });
    ws.columns = [{ width: 14 }, { width: 14 }, { width: 18 }, { width: 48 }, { width: 26 }, { width: 22 }];
  };

  const addBilanSheet = (hasDiagSheet: boolean) => {
    const ws = wb.addWorksheet("Bilan_Impact", { pageSetup: { paperSize: 9, orientation: "portrait", fitToPage: true, fitToWidth: 1 } });
    ws.mergeCells("A1:D1");
    ws.getCell("A1").value = `BILAN DE CLÔTURE & MESURE D'IMPACT (+6 MOIS) — ${ent.raison_sociale}`;
    ws.getCell("A1").font = { name: "Calibri", size: 13, bold: true, color: { argb: "FFFFFF" } };
    ws.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "1E293B" } };
    ws.getRow(1).height = 28;

    const m = computeBilanImpactMetrics(mission, papripact);
    const b = mission.bilan_impact;

    ws.getRow(3).values = ["Indicateur clé de ROI", "Avant (T0)", "Après (+6 mois)", "Évolution / Écart"];
    styleHeader(ws, 3, 4, "0F5C45");

    ws.getRow(4).values = [
      "Score 24 Global (/24)",
      hasDiagSheet ? { formula: "'Diagnostic_Score24'!B10" } : m.scoreInitial,
      hasDiagSheet ? { formula: "'Diagnostic_Score24'!C10" } : m.scoreFinal,
      { formula: "C4-B4" },
    ];
    ws.getRow(5).values = ["Arrêts courts (< 15 j)", b.arrets_courts_avant, b.arrets_courts_apres, { formula: "IFERROR((C5-B5)/B5,0)" }];
    ws.getCell("D5").numFmt = "0.0%";
    ws.getRow(6).values = ["Arrêts longs (> 30 j)", b.arrets_longs_avant, b.arrets_longs_apres, { formula: "IFERROR((C6-B6)/B6,0)" }];
    ws.getCell("D6").numFmt = "0.0%";
    ws.getRow(7).values = ["Budget PAPRIPACT RPS (€ HT)", m.budgetPrevuHt, m.budgetRealiseHt, { formula: "B7-C7" }];
    ws.getCell("B7").numFmt = '#,##0 "€"';
    ws.getCell("C7").numFmt = '#,##0 "€"';
    ws.getCell("D7").numFmt = '#,##0 "€"';
    ws.getRow(8).values = ["Actions PAPRIPACT RPS (Prévues vs Faites)", m.actionsPrevuesBlf, m.actionsRealiseesBlf, { formula: "IFERROR(C8/B8,0)" }];
    ws.getCell("D8").numFmt = "0.0%";
    ws.getRow(9).values = ["Taux de tenue des rituels C.O.M.E.S.", "—", b.taux_tenue_rituels_pct / 100, "Objectif >= 80 %"];
    ws.getCell("C9").numFmt = "0.0%";

    for (let r = 4; r <= 9; r++) {
      ws.getRow(r).height = 22;
      for (let c = 1; c <= 4; c++) ws.getCell(r, c).border = thin;
    }
    ws.columns = [{ width: 38 }, { width: 18 }, { width: 18 }, { width: 22 }];
  };

  if (reportType === "diagnostic") {
    addDiagnosticSheet();
  } else if (reportType === "feuille_route") {
    addFeuilleRouteSheet();
  } else if (reportType === "atelier") {
    addAteliersSheet();
  } else if (reportType === "bilan_impact") {
    addDiagnosticSheet();
    addBilanSheet(true);
  } else {
    // Classeur Mission Consolidé (5 onglets reliés par formules — ZERO note privée M5)
    addSyntheseSheet();
    addDiagnosticSheet();
    addFeuilleRouteSheet();
    addAteliersSheet();
    addBilanSheet(true);
  }

  const buf = await wb.xlsx.writeBuffer();
  return Buffer.from(buf);
}

// ==============================================================================
// 4. EXPORT CSV (UTF-8 BOM, ';', RFC 4180 — ZERO NOTE PRIVÉE)
// ==============================================================================
export function generateMissionCsv(
  mission: BlfMissionDossier,
  reportType: MissionReportType,
  papripact?: PapripactDossier | null
): string {
  const ent = mission.entreprise;
  const lines: string[] = [];

  if (reportType === "diagnostic") {
    lines.push(["Reference", "Type_Mesure", "Entreprise", "SIRET", "Unite_Travail", "Axe_Gollac", "Score_sur_4", "Niveau", "Constat_Factuel"].join(";"));
    mission.diagnostics.forEach((d) => {
      const m = computeDiagnosticMetrics(d);
      m.axes.forEach((ax) => {
        lines.push([d.reference, d.type_mesure, ent.raison_sociale, ent.siret, d.unite_travail_auditee, ax.label, ax.score, ax.level.label, ax.constat].map(csvEsc).join(";"));
      });
    });
  } else if (reportType === "note_papripact") {
    const actions = getSelectedNotePapripactActions(mission, papripact);
    lines.push(["Code", "Unite_Travail", "Cotation_DUERP", "Pilier_COMES", "Facteurs_Gollac", "Mesure_Prevention", "Heures_Internes", "Cout_Estime_HT", "Indicateurs", "Pilote", "Echeance", "Statut"].join(";"));
    actions.forEach((a) => {
      lines.push([a.code_action, a.unite_travail, a.cotation_duerp, a.pilier_comes, (a.facteur_gollac || []).join(" | "), a.mesure_prevention, a.heures_internes, a.cout_estime_ht, a.indicateurs_resultat, a.pilote_action, a.date_echeance, a.statut_action].map(csvEsc).join(";"));
    });
  } else if (reportType === "feuille_route") {
    lines.push(["Reference", "Entreprise", "Pilier_COMES", "Chantier", "Livrable", "Pilote", "Semaine_Echeance", "Critere_Validation", "Statut"].join(";"));
    mission.feuille_route.chantiers.forEach((ch) => {
      lines.push([mission.feuille_route.reference, ent.raison_sociale, ch.pilier_comes, ch.intitule_chantier, ch.livrable_produit, ch.pilote_client, ch.semaine_echeance, ch.critere_validation, ch.statut].map(csvEsc).join(";"));
    });
  } else if (reportType === "atelier") {
    lines.push(["Reference", "Atelier", "Date", "Action_Inter_Atelier", "Responsable", "Echeance", "Statut"].join(";"));
    mission.ateliers.forEach((at) => {
      at.actions_inter_ateliers.forEach((aa) => {
        lines.push([at.reference, at.numero_atelier, at.date_atelier, aa.action, aa.responsable, aa.echeance, aa.statut].map(csvEsc).join(";"));
      });
    });
  } else {
    // Bilan d'impact ou consolidé
    const m = computeBilanImpactMetrics(mission, papripact);
    const b = mission.bilan_impact;
    lines.push(["Reference", "Entreprise", "Indicateur", "Valeur_Avant", "Valeur_Apres", "Evolution"].join(";"));
    lines.push([b.reference, ent.raison_sociale, "Score 24 Global (/24)", m.scoreInitial, m.scoreFinal, `${m.deltaTotal >= 0 ? "+" : ""}${m.deltaTotal} pts`].map(csvEsc).join(";"));
    lines.push([b.reference, ent.raison_sociale, "Arrêts courts (< 15 j)", b.arrets_courts_avant, b.arrets_courts_apres, m.evolArretsCourtsPct !== null ? `${m.evolArretsCourtsPct} %` : "—"].map(csvEsc).join(";"));
    lines.push([b.reference, ent.raison_sociale, "Arrêts longs (> 30 j)", b.arrets_longs_avant, b.arrets_longs_apres, m.evolArretsLongsPct !== null ? `${m.evolArretsLongsPct} %` : "—"].map(csvEsc).join(";"));
    lines.push([b.reference, ent.raison_sociale, "Budget PAPRIPACT RPS (€ HT)", m.budgetPrevuHt, m.budgetRealiseHt, `${m.ecartBudgetaireHt} €`].map(csvEsc).join(";"));
    lines.push([b.reference, ent.raison_sociale, "Taux tenue rituels C.O.M.E.S.", "—", `${b.taux_tenue_rituels_pct} %`, "—"].map(csvEsc).join(";"));
  }

  return "\uFEFF" + lines.join("\r\n");
}

// ==============================================================================
// 5. EXPORT XML (UTF-8, ARCHIVAGE 40 ANS — ZERO NOTE PRIVÉE, M5 VALIDÉ UNIQUEMENT)
// ==============================================================================
export function generateMissionXml(
  mission: BlfMissionDossier,
  papripact?: PapripactDossier | null
): string {
  const ent = mission.entreprise;
  const bilanM = computeBilanImpactMetrics(mission, papripact);
  const b = mission.bilan_impact;
  const fr = mission.feuille_route;

  const diagsXml = mission.diagnostics
    .map((d) => {
      const m = computeDiagnosticMetrics(d);
      const axesXml = m.axes
        .map(
          (ax) =>
            `        <axe nom="${xmlEsc(ax.label)}" score="${ax.score}" niveau="${xmlEsc(ax.level.label)}">${xmlEsc(ax.constat)}</axe>`
        )
        .join("\n");
      return [
        `    <diagnostic id="${xmlEsc(d.id)}" reference="${xmlEsc(d.reference)}" type="${xmlEsc(d.type_mesure)}" statut="${xmlEsc(d.statut)}">`,
        xtag("unite_travail_auditee", d.unite_travail_auditee, 6),
        xtag("taux_participation_pct", m.tauxParticipation, 6),
        xtag("score_total_sur_24", m.scoreTotal, 6),
        xtag("zone_globale", m.zone.label, 6),
        `      <axes_gollac>\n${axesXml}\n      </axes_gollac>`,
        xtag("synthese_executive", d.synthese_executive, 6),
        `    </diagnostic>`,
      ].join("\n");
    })
    .join("\n");

  const chantiersXml = fr.chantiers
    .map((ch) =>
      [
        `      <chantier id="${xmlEsc(ch.id)}" pilier="${xmlEsc(ch.pilier_comes)}" statut="${xmlEsc(ch.statut)}">`,
        xtag("intitule", ch.intitule_chantier, 8),
        xtag("livrable", ch.livrable_produit, 8),
        xtag("pilote", ch.pilote_client, 8),
        xtag("echeance", ch.semaine_echeance, 8),
        xtag("critere_validation", ch.critere_validation, 8),
        `      </chantier>`,
      ].join("\n")
    )
    .join("\n");

  const ateliersXml = mission.ateliers
    .map((at) =>
      [
        `    <atelier id="${xmlEsc(at.id)}" reference="${xmlEsc(at.reference)}" date="${xmlEsc(at.date_atelier)}">`,
        xtag("titre", at.titre_atelier, 6),
        xtag("presence", `${at.nb_participants_presents}/${at.nb_participants_attendus}`, 6),
        xtag("fonctions_representees", at.fonctions_representees, 6),
        `      <regles_actees>\n${at.regles_actees
          .map((r) => `        <regle effet="${xmlEsc(r.date_effet)}" perimetre="${xmlEsc(r.perimetre_application)}">${xmlEsc(r.regle_actee)}</regle>`)
          .join("\n")}\n      </regles_actees>`,
        `    </atelier>`,
      ].join("\n")
    )
    .join("\n");

  // STRICT RGPD : uniquement les synthèses VALIDÉES par le salarié, et JAMAIS notes_seances_privees
  const validatedIndivXml = mission.accompagnements
    .filter((a) => a.valide_par_salarie === true)
    .map((a) =>
      [
        `    <synthese id="${xmlEsc(a.id)}" reference="${xmlEsc(a.reference)}" valide_par_salarie="true" date_validation="${xmlEsc(a.date_validation_salarie)}">`,
        xtag("salarie", a.salarie_nom_prenom, 6),
        xtag("poste_fonction", a.poste_fonction, 6),
        xtag("taux_assiduite_pct", computeAssiduiteIndividuelle(a), 6),
        `      <leviers_salarie>\n${a.leviers_mis_en_place_salarie.map((l) => `        <levier>${xmlEsc(l)}</levier>`).join("\n")}\n      </leviers_salarie>`,
        `      <ajustements_employeur>\n${a.ajustements_poste_recommandes_employeur.map((aj) => `        <ajustement>${xmlEsc(aj)}</ajustement>`).join("\n")}\n      </ajustements_employeur>`,
        xtag("volet_hors_champ_organisationnel", a.volet_hors_champ_organisationnel, 6),
        `    </synthese>`,
      ].join("\n")
    )
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<blf_dossier_mission version="1.0" generatedAt="${xmlEsc(new Date().toISOString())}" norme="CodeTravail-L4121-3-1">`,
    `  <entreprise>`,
    xtag("raison_sociale", ent.raison_sociale, 4),
    xtag("siret", ent.siret, 4),
    xtag("etablissement_site", ent.etablissement_site, 4),
    xtag("effectif_moyen_annuel", ent.effectif_moyen_annuel, 4),
    xtag("exercice_annee", ent.exercice_annee, 4),
    xtag("duerp_version", ent.duerp_version, 4),
    xtag("duerp_date_maj", ent.duerp_date_maj, 4),
    xtag("employeur", `${ent.employeur_nom} (${ent.employeur_fonction})`, 4),
    xtag("pilote_rh", `${ent.pilote_nom} (${ent.pilote_fonction})`, 4),
    `  </entreprise>`,
    `  <diagnostics_score24>`,
    diagsXml,
    `  </diagnostics_score24>`,
    `  <feuille_route_comes reference="${xmlEsc(fr.reference)}" score_initial="${fr.score24_initial}" score_cible="${fr.score24_cible}">`,
    `    <chantiers>`,
    chantiersXml,
    `    </chantiers>`,
    `  </feuille_route_comes>`,
    `  <ateliers>`,
    ateliersXml,
    `  </ateliers>`,
    `  <syntheses_individuelles_validees>`,
    validatedIndivXml,
    `  </syntheses_individuelles_validees>`,
    `  <bilan_impact reference="${xmlEsc(b.reference)}">`,
    xtag("score24_initial", bilanM.scoreInitial, 4),
    xtag("score24_final", bilanM.scoreFinal, 4),
    xtag("delta_score24", bilanM.deltaTotal, 4),
    xtag("actions_papripact_prevues", bilanM.actionsPrevuesBlf, 4),
    xtag("actions_papripact_realisees", bilanM.actionsRealiseesBlf, 4),
    xtag("budget_prevu_ht", bilanM.budgetPrevuHt, 4),
    xtag("budget_realise_ht", bilanM.budgetRealiseHt, 4),
    xtag("arrets_courts_avant", b.arrets_courts_avant, 4),
    xtag("arrets_courts_apres", b.arrets_courts_apres, 4),
    xtag("taux_tenue_rituels_pct", b.taux_tenue_rituels_pct, 4),
    xtag("recommandations_n_plus_1", b.recommandations_n_plus_1, 4),
    `  </bilan_impact>`,
    `  <clause_perimetre_blf>${xmlEsc(CLAUSE_PERIMETRE_BLF)}</clause_perimetre_blf>`,
    `</blf_dossier_mission>`,
  ].join("\n");
}
