// Moteur scientifique & générateur HTML 14 pages A4 pour le Studio Rapport RPS (Briser les Frontières)
// Référentiels : Gollac (2011), Karasek-Johnson (SUMER), UWES, eNPS, RGPD n >= 5, Méthode C.O.M.E.S.

import {
  RPS_REPORT_CSS,
  RPS_SCHEMA,
  type RpsRespondentRow,
} from "./rpsReportData";

export interface RpsReportState {
  client: string;
  period: string;
  invites: number;
  isDemo: boolean;
  rows: RpsRespondentRow[];
}

const RGPD_MIN = 5;
const RGPD_MERGED = "Autres / Effectif < 5 (anonymisé RGPD)";

function esc(s: unknown): string {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[
        m
      ] || m)
  );
}

function scoreColor(sc: number): string {
  if (sc < 5.0) return "#D94826";
  if (sc < 7.0) return "#D97706";
  return "#0F5C45";
}

function anonymizeComment(txt: unknown): string {
  return String(txt || "")
    .trim()
    .replace(/\b[\w.-]+@[\w.-]+\.\w+\b/g, "[email masqué]")
    .replace(/\b(?:0|\+33)[1-9](?:[\s.-]?\d{2}){4}\b/g, "[téléphone masqué]")
    .replace(
      /\b(M\.|Mr|Mme|Mlle)\s+[A-ZÉÈÊÀÂÎÏÔÙÛÇ][a-zéèêàâîïôùûç-]+\b/g,
      "[interlocuteur anonymisé]"
    );
}

function countMap(arr: string[]): Record<string, number> {
  return arr.reduce<Record<string, number>>((m, v) => {
    m[v] = (m[v] || 0) + 1;
    return m;
  }, {});
}

function parseNum(v: unknown, max: number): number | null {
  const x = parseFloat(String(v ?? ""));
  return !Number.isNaN(x) && x >= 1 && x <= max ? x : null;
}

function mean(arr: Array<number | null>): number {
  const v = arr.filter((x): x is number => x !== null && !Number.isNaN(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
}

function to10(m: number, max: number): number {
  return +(((m - 1) / (max - 1)) * 10).toFixed(2);
}

function dist5(arr: Array<number | null>) {
  const v = arr.filter((x): x is number => x !== null);
  const len = v.length || 1;
  return {
    neg: +((v.filter((x) => x <= 2).length / len) * 100).toFixed(1),
    neu: +((v.filter((x) => x === 3).length / len) * 100).toFixed(1),
    pos: +((v.filter((x) => x >= 4).length / len) * 100).toFixed(1),
    very_pos: +((v.filter((x) => x === 5).length / len) * 100).toFixed(1),
  };
}

export function analyzeRpsData(state: RpsReportState) {
  const rows = state.rows;
  const n = rows.length;
  if (n === 0) return null;

  const invites = Math.max(state.invites || n, n);
  const partRate = +((n / invites) * 100).toFixed(1);

  const rawSvcs = rows.map(
    (r) => String(r.Service || "Équipe globale").trim() || "Équipe globale"
  );
  const rawStats = rows.map(
    (r) => String(r.Statut || "Collaborateur").trim() || "Collaborateur"
  );

  const svcCountsRaw = countMap(rawSvcs);
  const mergedServices = Object.keys(svcCountsRaw).filter(
    (k) => svcCountsRaw[k] < RGPD_MIN
  );
  const rgpdSvcs = rawSvcs.map((s) =>
    mergedServices.includes(s) ? RGPD_MERGED : s
  );
  const svcCounts = countMap(rgpdSvcs);

  const statCountsRaw = countMap(rawStats);
  const mergedStatuts = Object.keys(statCountsRaw).filter(
    (k) => statCountsRaw[k] < RGPD_MIN
  );
  const rgpdStats = rawStats.map((s) =>
    mergedStatuts.includes(s) ? RGPD_MERGED : s
  );
  const statCounts = countMap(rgpdStats);

  const mgrCount = statCountsRaw["Manager"] || 0;
  const collabCount = statCountsRaw["Collaborateur"] || 0;
  const canCompareMgr = mgrCount >= RGPD_MIN && collabCount >= RGPD_MIN;

  const redressed: Record<string, Array<number | null>> = {};
  [...RPS_SCHEMA.gollac, ...RPS_SCHEMA.uwes, ...RPS_SCHEMA.app].forEach((q) => {
    redressed[q.code] = rows.map((r) => {
      const x = parseNum(r[q.code], 5);
      if (x === null) return null;
      return q.reversed ? 6 - x : x;
    });
  });

  const items = RPS_SCHEMA.gollac.map((q) => {
    const arr = redressed[q.code];
    const sc = to10(mean(arr), 5);
    const d = dist5(arr);
    let mgrScore: number | null = null;
    let colScore: number | null = null;
    let gap = 0;
    if (canCompareMgr) {
      mgrScore = to10(
        mean(arr.filter((_, i) => rawStats[i] === "Manager")),
        5
      );
      colScore = to10(
        mean(arr.filter((_, i) => rawStats[i] === "Collaborateur")),
        5
      );
      gap = +Math.abs(mgrScore - colScore).toFixed(2);
    }
    return {
      ...q,
      axisName: RPS_SCHEMA.gollacAxes[q.axis],
      score_10: sc,
      ...d,
      mgrScore,
      colScore,
      gap,
      alertNeg: d.neg > 30,
      alertGap: canCompareMgr && gap > 1.5,
    };
  });

  const subKeys: string[] = [];
  RPS_SCHEMA.gollac.forEach((q) => {
    const k = `${q.axis}|${q.subtheme}`;
    if (!subKeys.includes(k)) subKeys.push(k);
  });

  const subthemes = subKeys.map((k) => {
    const [ax, sub] = k.split("|");
    const subItems = items.filter((it) => it.axis === ax && it.subtheme === sub);
    const sc = +mean(subItems.map((x) => x.score_10)).toFixed(2);
    const neg = +mean(subItems.map((x) => x.neg)).toFixed(1);
    const neu = +mean(subItems.map((x) => x.neu)).toFixed(1);
    const pos = +mean(subItems.map((x) => x.pos)).toFixed(1);
    const mgrS = canCompareMgr
      ? +mean(subItems.map((x) => x.mgrScore)).toFixed(2)
      : null;
    const colS = canCompareMgr
      ? +mean(subItems.map((x) => x.colScore)).toFixed(2)
      : null;
    const gap =
      canCompareMgr && mgrS !== null && colS !== null
        ? +Math.abs(mgrS - colS).toFixed(2)
        : 0;
    return {
      axis: ax,
      axisName: RPS_SCHEMA.gollacAxes[ax],
      subtheme: sub,
      score_10: sc,
      neg,
      neu,
      pos,
      mgrScore: mgrS,
      colScore: colS,
      gap,
      alertNeg: neg > 30,
      alertGap: canCompareMgr && gap > 1.5,
    };
  });

  const gollacAxes: Record<
    string,
    {
      code: string;
      name: string;
      score_10: number;
      neg: number;
      neu: number;
      pos: number;
      subthemes: typeof subthemes;
      questions: typeof items;
    }
  > = {};

  Object.entries(RPS_SCHEMA.gollacAxes).forEach(([ax, name]) => {
    const axItems = items.filter((it) => it.axis === ax);
    const axSubs = subthemes.filter((st) => st.axis === ax);
    gollacAxes[ax] = {
      code: ax,
      name,
      score_10: +mean(axItems.map((x) => x.score_10)).toFixed(2),
      neg: +mean(axItems.map((x) => x.neg)).toFixed(1),
      neu: +mean(axItems.map((x) => x.neu)).toFixed(1),
      pos: +mean(axItems.map((x) => x.pos)).toFixed(1),
      subthemes: axSubs,
      questions: axItems,
    };
  });

  const allVals = [...RPS_SCHEMA.gollac, ...RPS_SCHEMA.uwes]
    .flatMap((q) => redressed[q.code])
    .filter((x): x is number => x !== null);
  const nAll = allVals.length || 1;
  const globalDist = {
    insatisfaits: +((allVals.filter((x) => x <= 2).length / nAll) * 100).toFixed(1),
    neutres: +((allVals.filter((x) => x === 3).length / nAll) * 100).toFixed(1),
    satisfaits: +((allVals.filter((x) => x === 4).length / nAll) * 100).toFixed(1),
    tres_satisfaits: +((allVals.filter((x) => x === 5).length / nAll) * 100).toFixed(1),
    positifs_total: 0,
  };
  globalDist.positifs_total = +(
    globalDist.satisfaits + globalDist.tres_satisfaits
  ).toFixed(1);

  const karasekPts = rows.map((r) => {
    const ex = mean(RPS_SCHEMA.kEx.map((q) => parseNum(r[q.code], 4))) * 9 || 18;
    const lat =
      mean(RPS_SCHEMA.kLat.map((q) => parseNum(r[q.code], 4))) * 3 * 4 || 30;
    const comp =
      mean(RPS_SCHEMA.kComp.map((q) => parseNum(r[q.code], 4))) * 6 * 2 || 36;
    const auto = lat + comp;
    const sou =
      mean(RPS_SCHEMA.kSou.map((q) => parseNum(r[q.code], 4))) * 8 || 25;
    let prof = "Détendu";
    if (ex > 21 && auto < 70 && sou < 24) prof = "Iso-Strain";
    else if (ex > 21 && auto < 70 && sou >= 24) prof = "Job-Strain";
    else if (ex > 21 && auto >= 70) prof = "Actif";
    else if (ex <= 21 && auto < 70) prof = "Passif";
    return {
      exigence: +ex.toFixed(1),
      autonomie: +auto.toFixed(1),
      soutien: +sou.toFixed(1),
      profil: prof,
    };
  });

  const profCounts = countMap(karasekPts.map((p) => p.profil));
  const profiles: Record<string, { count: number; pct: number }> = {};
  ["Iso-Strain", "Job-Strain", "Actif", "Passif", "Détendu"].forEach((k) => {
    profiles[k] = {
      count: profCounts[k] || 0,
      pct: +(((profCounts[k] || 0) / n) * 100).toFixed(1),
    };
  });

  const tensionTotalCount =
    profiles["Iso-Strain"].count + profiles["Job-Strain"].count;

  const karasek = {
    mean_exigence: +mean(karasekPts.map((p) => p.exigence)).toFixed(1),
    mean_autonomie: +mean(karasekPts.map((p) => p.autonomie)).toFixed(1),
    mean_soutien: +mean(karasekPts.map((p) => p.soutien)).toFixed(1),
    alert_exigence_pct: +(
      (karasekPts.filter((p) => p.exigence > 21).length / n) *
      100
    ).toFixed(1),
    alert_autonomie_pct: +(
      (karasekPts.filter((p) => p.autonomie < 70).length / n) *
      100
    ).toFixed(1),
    alert_soutien_pct: +(
      (karasekPts.filter((p) => p.soutien < 24).length / n) *
      100
    ).toFixed(1),
    profiles,
    points: karasekPts,
    tension_total_count: tensionTotalCount,
    tension_total_pct: +((tensionTotalCount / n) * 100).toFixed(1),
  };

  const uwesAxes: Record<
    string,
    {
      code: string;
      name: string;
      score_10: number;
      neg: number;
      neu: number;
      pos: number;
      very_pos: number;
    }
  > = {};

  (
    [
      ["SENS", "Sens"],
      ["ENERGIE", "Énergie"],
      ["CONCENTRATION", "Concentration"],
    ] as const
  ).forEach(([ax, lbl]) => {
    const qs = RPS_SCHEMA.uwes.filter((q) => q.axis === ax);
    const flat = qs.flatMap((q) => redressed[q.code]);
    const d = dist5(flat);
    uwesAxes[ax] = { code: ax, name: lbl, score_10: to10(mean(flat), 5), ...d };
  });

  const uwesGlobal10 = +mean(
    Object.values(uwesAxes).map((x) => x.score_10)
  ).toFixed(2);

  const enpsVals = rows
    .map((r) => parseInt(String(r.eNPS ?? ""), 10))
    .filter((x) => !Number.isNaN(x) && x >= 0 && x <= 10);
  const enpsHist: Record<number, number> = {};
  for (let k = 0; k <= 10; k++) {
    enpsHist[k] = enpsVals.filter((x) => x === k).length;
  }
  const nEnps = enpsVals.length || 1;
  const promPct = +((enpsVals.filter((x) => x >= 9).length / nEnps) * 100).toFixed(1);
  const passPct = +(
    (enpsVals.filter((x) => x >= 7 && x <= 8).length / nEnps) *
    100
  ).toFixed(1);
  const detrPct = +((enpsVals.filter((x) => x <= 6).length / nEnps) * 100).toFixed(1);
  const enpsScore = +(promPct - detrPct).toFixed(1);

  const engCounts: Record<string, number> = {
    Ambassadeurs: 0,
    "Loyaux désabusés": 0,
    Mercenaires: 0,
    Désengagés: 0,
  };
  rows.forEach((_, i) => {
    const inv = mean(RPS_SCHEMA.uwes.map((q) => redressed[q.code][i])) || 3;
    const app = mean(RPS_SCHEMA.app.map((q) => redressed[q.code][i])) || 3;
    if (inv >= 3.5 && app >= 3.5) engCounts["Ambassadeurs"]++;
    else if (inv < 3.5 && app >= 3.5) engCounts["Loyaux désabusés"]++;
    else if (inv >= 3.5 && app < 3.5) engCounts["Mercenaires"]++;
    else engCounts["Désengagés"]++;
  });
  const engMatrix: Record<string, { count: number; pct: number }> = {};
  Object.entries(engCounts).forEach(([k, v]) => {
    engMatrix[k] = { count: v, pct: +((v / n) * 100).toFixed(1) };
  });

  const gollacMean10 = mean(Object.values(gollacAxes).map((x) => x.score_10));
  const globalHealth = +(gollacMean10 * 0.7 + uwesGlobal10 * 0.3).toFixed(2);

  const critCounts: Record<string, number> = {};
  RPS_SCHEMA.signals.forEach((s) => {
    critCounts[s.code] = rows.filter((r) =>
      ["oui", "yes", "1", "true"].includes(
        String(r[s.code] || "")
          .trim()
          .toLowerCase()
      )
    ).length;
  });
  const critTotal = Object.values(critCounts).reduce((a, b) => a + b, 0);

  const countQcm = (col: string): Array<[string, number, number]> => {
    const m: Record<string, number> = {};
    rows.forEach((r) => {
      const parts = new Set(
        String(r[col] || "")
          .split(/[;|]/)
          .map((s) => s.trim())
          .filter(Boolean)
      );
      parts.forEach((p) => {
        m[p] = (m[p] || 0) + 1;
      });
    });
    return Object.entries(m)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => [k, v, +((v / n) * 100).toFixed(1)]);
  };

  const eligSvcs = Object.keys(svcCounts).filter(
    (s) => svcCounts[s] >= RGPD_MIN && s !== RGPD_MERGED
  );
  if ((svcCounts[RGPD_MERGED] || 0) >= RGPD_MIN) eligSvcs.push(RGPD_MERGED);
  const hmMode = eligSvcs.length >= 2 ? "services" : "items_extrema";
  const hmRows: Array<[string, string]> = [
    ["G1", "Gollac 1 · Intensité & temps"],
    ["G2", "Gollac 2 · Exigences émotionnelles"],
    ["G3", "Gollac 3 · Autonomie & marges"],
    ["G4", "Gollac 4 · Rapports sociaux"],
    ["G5", "Gollac 5 · Conflits de valeurs"],
    ["G6", "Gollac 6 · Insécurité travail"],
    ["SENS", "UWES · Sens"],
    ["ENERGIE", "UWES · Énergie"],
    ["CONCENTRATION", "UWES · Concentration"],
  ];

  const hmData: Record<string, Record<string, number>> = {};
  if (hmMode === "services") {
    eligSvcs.forEach((svc) => {
      hmData[svc] = {};
      const idxs = rgpdSvcs
        .map((s, i) => (s === svc ? i : -1))
        .filter((i) => i >= 0);
      Object.keys(RPS_SCHEMA.gollacAxes).forEach((ax) => {
        const qs = RPS_SCHEMA.gollac.filter((q) => q.axis === ax);
        const vals = qs.flatMap((q) => idxs.map((i) => redressed[q.code][i]));
        hmData[svc][ax] = to10(mean(vals), 5);
      });
      ["SENS", "ENERGIE", "CONCENTRATION"].forEach((uax) => {
        const qs = RPS_SCHEMA.uwes.filter((q) => q.axis === uax);
        const vals = qs.flatMap((q) => idxs.map((i) => redressed[q.code][i]));
        hmData[svc][uax] = to10(mean(vals), 5);
      });
    });
  }

  const sortedItems = [...items].sort(
    (a, b) => a.score_10 - b.score_10 || b.neg - a.neg
  );
  const weakest10 = sortedItems.slice(0, 10);
  const strongest10 = [...sortedItems].slice(-10).reverse();

  const prioSubs = [...subthemes].sort(
    (a, b) =>
      (a.alertNeg || a.alertGap ? 0 : 1) - (b.alertNeg || b.alertGap ? 0 : 1) ||
      a.score_10 - b.score_10 ||
      b.neg - a.neg
  );
  const comesPlan: Array<{
    subtheme: string;
    axisName: string;
    irritant: string;
    pillar: string;
    pillarName: string;
    action: string;
    priority: string;
    kpi: string;
  }> = [];

  for (const st of prioSubs) {
    if (comesPlan.length >= 7) break;
    const lib = RPS_SCHEMA.comesLib[st.subtheme];
    if (!lib) continue;
    const prio =
      st.score_10 < 5.2 || st.neg > 35
        ? "P1 · Immédiat (J+30)"
        : st.score_10 < 6.4 || st.alertNeg || st.alertGap
        ? "P2 · Prioritaire (J+60)"
        : "P3 · Consolidation (J+90)";
    const gapTxt = st.alertGap ? ` | Écart Mgr/Collab : ${st.gap.toFixed(1)} pt` : "";
    comesPlan.push({
      subtheme: st.subtheme,
      axisName: st.axisName,
      irritant: `${st.subtheme} : ${st.score_10.toFixed(1)}/10 (${st.neg.toFixed(0)} % négatif${gapTxt})`,
      pillar: lib.pillar,
      pillarName: lib.pillar_name,
      action: lib.action,
      priority: prio,
      kpi: lib.kpi,
    });
  }

  return {
    meta: {
      client: state.client,
      period: state.period,
      n,
      invites,
      partRate,
      isDemo: state.isDemo,
      mergedServices,
      canCompareMgr,
      mgrCount,
      collabCount,
    },
    globalHealth,
    globalDist,
    gollacAxes,
    subthemes,
    items,
    weakest10,
    strongest10,
    top3: prioSubs.slice(0, 3),
    karasek,
    uwes: {
      global10: uwesGlobal10,
      axes: uwesAxes,
      enpsScore,
      promPct,
      passPct,
      detrPct,
      enpsHist,
      engMatrix,
    },
    critical: { counts: critCounts, total: critTotal, hasAlert: critTotal > 0 },
    irritantsPareto: countQcm("Irritants_QCM"),
    overtimePareto: countQcm("Debordements_Horaires_QCM"),
    commentsPos: rows
      .map((r) => anonymizeComment(r.Commentaire_Points_Forts))
      .filter((s) => s.length > 6)
      .slice(0, 5),
    commentsNeg: rows
      .map((r) => anonymizeComment(r.Commentaire_Ameliorations))
      .filter((s) => s.length > 6)
      .slice(0, 5),
    partSvcs: Object.entries(svcCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ({ label: k, count: v, pct: +((v / n) * 100).toFixed(1) })),
    partStats: Object.entries(statCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => ({ label: k, count: v, pct: +((v / n) * 100).toFixed(1) })),
    heatmap: {
      mode: hmMode,
      services: eligSvcs,
      rows: hmRows,
      data: hmData,
      counts: svcCounts,
    },
    comesPlan,
  };
}

type AnalysisResult = NonNullable<ReturnType<typeof analyzeRpsData>>;

function svgProcess5Steps() {
  const steps = [
    ["01", "Cadrer", "Identifier acteurs", "Direction / CSE", "#0B192C"],
    ["02", "Adapter", "Ajuster items &", "services (n ≥ 5)", "#1E3A5F"],
    ["03", "Diffuser", "Collecte anonyme", "RGPD (10–15 j)", "#0F5C45"],
    ["04", "Analyser", "Gollac, Karasek,", "UWES & eNPS", "#B88A65"],
    ["05", "Agir", "Plan C.O.M.E.S.", "& suivi DUERP", "#0F5C45"],
  ];
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 726 90" style="width:100%;height:auto;display:block;">` +
    steps
      .map((s, i) => {
        const x = 8 + i * 144;
        const arr =
          i < 4
            ? `<path d="M ${x + 128} 44 L ${x + 140} 44 M ${x + 135} 39 L ${x + 140} 44 L ${x + 135} 49" stroke="#B88A65" stroke-width="1.8" fill="none"/>`
            : "";
        return `<rect x="${x}" y="8" width="124" height="74" rx="7" fill="#F8F7F4" stroke="#E2E8F0"/><rect x="${x}" y="8" width="124" height="4" rx="2" fill="${s[4]}"/><circle cx="${x + 18}" cy="27" r="10" fill="${s[4]}"/><text x="${x + 18}" y="30.5" text-anchor="middle" fill="#FFF" font-size="9" font-weight="700">${s[0]}</text><text x="${x + 34}" y="30.5" fill="#0B192C" font-size="10.5" font-weight="800">${s[1]}</text><text x="${x + 10}" y="52" fill="#475569" font-size="8.6">${s[2]}</text><text x="${x + 10}" y="64" fill="#475569" font-size="8.6">${s[3]}</text>${arr}`;
      })
      .join("") +
    `</svg>`
  );
}

function svgSunburst(A: AnalysisResult) {
  const subs = A.subthemes;
  const n = subs.length;
  const cx = 250,
    cy = 225,
    rIn = 38,
    rMax = 92;
  let parts = "";
  [5, 7, 10].forEach((ref, i) => {
    const r = rIn + (ref / 10) * rMax;
    parts += `<circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="none" stroke="${i === 2 ? "#E2E8F0" : "#CBD5E1"}" stroke-width="0.9" stroke-dasharray="${i < 2 ? "3,3" : ""}"/>`;
  });
  const step = (2 * Math.PI) / n;
  subs.forEach((s, i) => {
    const a1 = -Math.PI / 2 + i * step + 0.025;
    const a2 = -Math.PI / 2 + (i + 1) * step - 0.025;
    const amid = (a1 + a2) / 2;
    const rOut = rIn + (s.score_10 / 10) * rMax;
    const rBg = rIn + rMax;
    const arc = (ra: number, rb: number) => {
      const x1 = cx + ra * Math.cos(a1),
        y1 = cy + ra * Math.sin(a1);
      const x2 = cx + ra * Math.cos(a2),
        y2 = cy + ra * Math.sin(a2);
      const x3 = cx + rb * Math.cos(a2),
        y3 = cy + rb * Math.sin(a2);
      const x4 = cx + rb * Math.cos(a1),
        y4 = cy + rb * Math.sin(a1);
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${ra} ${ra} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rb} ${rb} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
    };
    const col = RPS_SCHEMA.gollacColors[s.axis];
    parts += `<path d="${arc(rBg, rIn)}" fill="#F1F5F9"/>`;
    parts += `<path d="${arc(rOut, rIn)}" fill="${col}" fill-opacity="0.9"/>`;
    const rTxt = rBg + 7;
    const tx = cx + rTxt * Math.cos(amid),
      ty = cy + rTxt * Math.sin(amid);
    const deg = ((amid * 180) / Math.PI + 360) % 360;
    const flip = deg > 90 && deg < 270;
    const rot = flip ? deg + 180 : deg;
    const shortL = s.subtheme
      .replace(" professionnelle", "")
      .replace(" décisionnelle", "")
      .replace(" & interruptions", "");
    parts += `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" font-size="6.8" font-weight="700" fill="#0B192C" text-anchor="${flip ? "end" : "start"}" dominant-baseline="central" transform="rotate(${rot.toFixed(1)},${tx.toFixed(1)},${ty.toFixed(1)})">${esc(shortL)} (${s.score_10.toFixed(1)})</text>`;
  });
  parts += `<circle cx="${cx}" cy="${cy}" r="${rIn - 2}" fill="#FFF" stroke="#0B192C" stroke-width="2"/>`;
  parts += `<text x="${cx}" y="${cy + 2}" text-anchor="middle" font-size="21" font-weight="800" fill="${scoreColor(A.globalHealth)}">${A.globalHealth.toFixed(1)}</text>`;
  parts += `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="7.3" font-weight="700" fill="#475569">/ 10 · Santé org.</text>`;
  let leg = "";
  Object.entries(RPS_SCHEMA.gollacAxes).forEach(([k, nm], idx) => {
    const col = idx % 2 === 0 ? 18 : 262;
    const row = 468 + Math.floor(idx / 2) * 15;
    leg += `<rect x="${col}" y="${row - 7}" width="9" height="8" rx="2" fill="${RPS_SCHEMA.gollacColors[k]}"/><text x="${col + 13}" y="${row}" font-size="7.6" fill="#334155" font-weight="600">${k} · ${esc(nm)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 512" style="width:100%;height:auto;display:block;">${parts}${leg}</svg>`;
}

function svgGlobalDist(A: AnalysisResult) {
  const gd = A.globalDist;
  const cols: Array<[string, number, string]> = [
    ["Insatisfaits (1-2)", gd.insatisfaits, "#D94826"],
    ["Neutres (3)", gd.neutres, "#94A3B8"],
    ["Satisfaits (4)", gd.satisfaits, "#0F5C45"],
    ["Très sat. (5)", gd.tres_satisfaits, "#0B192C"],
  ];
  const maxV = Math.max(...cols.map((c) => c[1]), 35);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 145" style="width:100%;height:auto;display:block;">` +
    cols
      .map((c, i) => {
        const x = 18 + i * 74;
        const h = (c[1] / (maxV * 1.25)) * 100;
        const y = 114 - h;
        return `<rect x="${x}" y="${y.toFixed(1)}" width="48" height="${h.toFixed(1)}" rx="3" fill="${c[2]}"/><text x="${x + 24}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#0B192C">${c[1].toFixed(1)}%</text><text x="${x + 24}" y="130" text-anchor="middle" font-size="7.2" fill="#475569" font-weight="600">${c[0]}</text>`;
      })
      .join("") +
    `</svg>`
  );
}

function svgGollacWheel(A: AnalysisResult) {
  const cx = 280,
    cy = 178,
    rOrb = 120;
  const shorts: Record<string, string> = {
    G1: "Intensité & temps",
    G2: "Exigences émotionnelles",
    G3: "Autonomie & marges",
    G4: "Rapports sociaux",
    G5: "Conflits de valeurs",
    G6: "Insécurité au travail",
  };
  let out = "";
  Object.keys(RPS_SCHEMA.gollacAxes).forEach((code, i) => {
    const ang = ((-90 + i * 60) * Math.PI) / 180;
    const nx = cx + rOrb * Math.cos(ang),
      ny = cy + rOrb * Math.sin(ang);
    const ax = A.gollacAxes[code];
    const col = RPS_SCHEMA.gollacColors[code];
    const w = 158,
      h = 52,
      bx = nx - w / 2,
      by = ny - h / 2;
    out += `<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="3,3"/>`;
    out += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${w}" height="${h}" rx="7" fill="#FFF" stroke="${col}" stroke-width="1.5"/><rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="6" height="${h}" rx="2" fill="${col}"/><text x="${(bx + 14).toFixed(1)}" y="${(by + 16).toFixed(1)}" fill="${col}" font-size="8" font-weight="800">AXE ${i + 1}</text><rect x="${(bx + w - 45).toFixed(1)}" y="${(by + 6).toFixed(1)}" width="37" height="16" rx="4" fill="${scoreColor(ax.score_10)}"/><text x="${(bx + w - 26.5).toFixed(1)}" y="${(by + 17).toFixed(1)}" text-anchor="middle" fill="#FFF" font-size="8.4" font-weight="800">${ax.score_10.toFixed(1)}/10</text><text x="${(bx + 14).toFixed(1)}" y="${(by + 31).toFixed(1)}" fill="#0B192C" font-size="8.5" font-weight="700">${shorts[code]}</text><text x="${(bx + 14).toFixed(1)}" y="${(by + 43).toFixed(1)}" fill="#64748B" font-size="7.4">${ax.neg.toFixed(0)} % réponses négatives</text>`;
  });
  out += `<circle cx="${cx}" cy="${cy}" r="42" fill="#0B192C" stroke="#B88A65" stroke-width="2.5"/><text x="${cx}" y="${cy - 7}" text-anchor="middle" fill="#B88A65" font-size="8" font-weight="700">RAPPORT</text><text x="${cx}" y="${cy + 7}" text-anchor="middle" fill="#FFF" font-size="11.5" font-weight="800">GOLLAC</text><text x="${cx}" y="${cy + 20}" text-anchor="middle" fill="#CBD5E1" font-size="7.8">6 AXES (2011)</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 356" style="width:100%;max-height:86mm;display:block;margin:0 auto;">${out}</svg>`;
}

function svgParticipation(A: AnalysisResult) {
  const maxS = Math.max(...A.partSvcs.map((x) => x.count), 5);
  const maxSt = Math.max(...A.partStats.map((x) => x.count), 5);
  const h = Math.max(A.partSvcs.length, A.partStats.length) * 28 + 38;
  let out = `<text x="10" y="16" font-size="9.5" font-weight="800" fill="#0B192C">Par service (seuil RGPD n ≥ 5)</text><text x="380" y="16" font-size="9.5" font-weight="800" fill="#0B192C">Par statut</text>`;
  A.partSvcs.forEach((s, i) => {
    const y = 30 + i * 26;
    const lbl = s.label.includes("anonymisé RGPD")
      ? "Autres (< 5 · RGPD)"
      : s.label.slice(0, 26);
    const w = (s.count / maxS) * 145;
    out += `<text x="148" y="${y + 13}" text-anchor="end" font-size="8.2" fill="#334155" font-weight="600">${esc(lbl)}</text><rect x="155" y="${y + 2}" width="${w.toFixed(1)}" height="15" rx="3" fill="#0B192C"/><text x="${(161 + w).toFixed(1)}" y="${y + 13}" font-size="8.2" font-weight="800" fill="#0B192C">${s.count} (${s.pct.toFixed(0)}%)</text>`;
  });
  A.partStats.forEach((s, i) => {
    const y = 30 + i * 28;
    const w = (s.count / maxSt) * 135;
    out += `<text x="468" y="${y + 13}" text-anchor="end" font-size="8.2" fill="#334155" font-weight="600">${esc(s.label.slice(0, 18))}</text><rect x="475" y="${y + 2}" width="${w.toFixed(1)}" height="16" rx="3" fill="#0F5C45"/><text x="${(481 + w).toFixed(1)}" y="${y + 13}" font-size="8.2" font-weight="800" fill="#0B192C">${s.count} (${s.pct.toFixed(0)}%)</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 ${h}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgKarasek2D(A: AnalysisResult) {
  const x0 = 56,
    y0 = 20,
    pw = 560,
    ph = 240;
  const mapX = (v: number) => x0 + ((v - 24) / (96 - 24)) * pw;
  const mapY = (v: number) => y0 + ph - ((v - 9) / (36 - 9)) * ph;
  const x70 = mapX(70),
    y21 = mapY(21);
  let out = `
    <rect x="${x0}" y="${y0}" width="${(x70 - x0).toFixed(1)}" height="${(y21 - y0).toFixed(1)}" fill="#FEE2E2" fill-opacity="0.6"/>
    <rect x="${x70.toFixed(1)}" y="${y0}" width="${(x0 + pw - x70).toFixed(1)}" height="${(y21 - y0).toFixed(1)}" fill="#FEF3C7" fill-opacity="0.5"/>
    <rect x="${x0}" y="${y21.toFixed(1)}" width="${(x70 - x0).toFixed(1)}" height="${(y0 + ph - y21).toFixed(1)}" fill="#F1F5F9"/>
    <rect x="${x70.toFixed(1)}" y="${y21.toFixed(1)}" width="${(x0 + pw - x70).toFixed(1)}" height="${(y0 + ph - y21).toFixed(1)}" fill="#DCFCE7" fill-opacity="0.6"/>
    <line x1="${x70.toFixed(1)}" y1="${y0}" x2="${x70.toFixed(1)}" y2="${y0 + ph}" stroke="#0B192C" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="${x0}" y1="${y21.toFixed(1)}" x2="${x0 + pw}" y2="${y21.toFixed(1)}" stroke="#0B192C" stroke-width="1.3" stroke-dasharray="4,3"/>
    <rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="none" stroke="#CBD5E1"/>
    <text x="${x0 + 10}" y="${y0 + 18}" font-size="8.6" font-weight="800" fill="#991B1B">ZONE DE TENSION (Job-Strain / Iso-Strain)</text>
    <text x="${x0 + pw - 10}" y="${y0 + 18}" text-anchor="end" font-size="8.4" font-weight="700" fill="#92400E">ACTIF</text>
    <text x="${x0 + 10}" y="${y0 + ph - 10}" font-size="8.4" font-weight="700" fill="#475569">PASSIF</text>
    <text x="${x0 + pw - 10}" y="${y0 + ph - 10}" text-anchor="end" font-size="8.6" font-weight="800" fill="#0F5C45">DÉTENDU (Équilibré)</text>
  `;
  const pCols: Record<string, string> = {
    "Iso-Strain": "#D94826",
    "Job-Strain": "#D97706",
    Actif: "#2563EB",
    Passif: "#64748B",
    Détendu: "#0F5C45",
  };
  A.karasek.points.forEach((pt, idx) => {
    const jx = (((idx * 17) % 9) - 4) * 0.9;
    const jy = (((idx * 13) % 7) - 3) * 0.8;
    const cx = Math.max(x0 + 6, Math.min(x0 + pw - 6, mapX(pt.autonomie) + jx));
    const cy = Math.max(y0 + 6, Math.min(y0 + ph - 6, mapY(pt.exigence) + jy));
    const r = pt.profil === "Iso-Strain" ? 6 : 4.8;
    out += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${pCols[pt.profil]}" stroke="#FFF" stroke-width="1.2"/>`;
  });
  [30, 40, 50, 60, 70, 80, 90].forEach((v) => {
    out += `<text x="${mapX(v).toFixed(1)}" y="${y0 + ph + 14}" text-anchor="middle" font-size="8" fill="#475569">${v}</text>`;
  });
  [10, 15, 21, 25, 30, 35].forEach((v) => {
    out += `<text x="${x0 - 8}" y="${(mapY(v) + 3).toFixed(1)}" text-anchor="end" font-size="8" fill="#475569">${v}</text>`;
  });
  out += `<text x="${x0 + pw / 2}" y="${y0 + ph + 30}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0B192C">Autonomie / Latitude décisionnelle (Seuil SUMER = 70)</text>`;
  out += `<text x="16" y="${y0 + ph / 2}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#0B192C" transform="rotate(-90,16,${y0 + ph / 2})">Exigence (Seuil = 21)</text>`;
  Object.entries(pCols).forEach(([k, c], i) => {
    const lx = 58 + i * 116;
    out += `<circle cx="${lx}" cy="312" r="4.5" fill="${c}"/><text x="${lx + 9}" y="315" font-size="8" font-weight="700" fill="#0B192C">${k} (${A.karasek.profiles[k].count})</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 326" style="width:100%;max-height:105mm;display:block;margin:0 auto;">${out}</svg>`;
}

function svgAxis1Diverging(A: AnalysisResult) {
  const subs = A.gollacAxes.G1.subthemes;
  const cx = 395,
    halfW = 195;
  let out = `<line x1="${cx}" y1="22" x2="${cx}" y2="${22 + subs.length * 34}" stroke="#0B192C" stroke-width="1.2"/>`;
  out += `<line x1="${(cx - 0.3 * halfW).toFixed(1)}" y1="22" x2="${(cx - 0.3 * halfW).toFixed(1)}" y2="${22 + subs.length * 34}" stroke="#D94826" stroke-dasharray="3,3"/>`;
  out += `<text x="${cx - 40}" y="14" text-anchor="end" font-size="8" font-weight="700" fill="#D94826">← % Négatifs (seuil 30%)</text><text x="${cx + 20}" y="14" font-size="8" font-weight="700" fill="#0F5C45">% Positifs →</text>`;
  subs.forEach((s, i) => {
    const y = 30 + i * 34;
    const nw = (s.neg / 100) * halfW,
      pw = (s.pos / 100) * halfW;
    out += `<text x="155" y="${y + 13}" text-anchor="end" font-size="8.6" font-weight="700" fill="#0B192C">${esc(s.subtheme)}</text>`;
    out += `<rect x="${(cx - nw).toFixed(1)}" y="${y + 2}" width="${nw.toFixed(1)}" height="16" rx="2" fill="#D94826"/><text x="${(cx - nw - 5).toFixed(1)}" y="${y + 13}" text-anchor="end" font-size="8" font-weight="800" fill="#D94826">${s.neg.toFixed(0)}%</text>`;
    out += `<rect x="${cx}" y="${y + 2}" width="${pw.toFixed(1)}" height="16" rx="2" fill="#0F5C45"/><text x="${(cx + pw + 5).toFixed(1)}" y="${y + 13}" font-size="8" font-weight="800" fill="#0F5C45">${s.pos.toFixed(0)}%</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${34 + subs.length * 34}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgDumbbell(A: AnalysisResult) {
  const subs = [...A.gollacAxes.G2.subthemes, ...A.gollacAxes.G3.subthemes];
  const x0 = 185,
    pw = 390;
  const mx = (v: number) => x0 + (v / 10) * pw;
  let out = `<line x1="${mx(5)}" y1="22" x2="${mx(5)}" y2="${22 + subs.length * 38}" stroke="#D94826" stroke-dasharray="3,3" stroke-opacity="0.5"/>`;
  out += `<line x1="${mx(7)}" y1="22" x2="${mx(7)}" y2="${22 + subs.length * 38}" stroke="#0F5C45" stroke-dasharray="3,3" stroke-opacity="0.5"/>`;
  if (A.meta.canCompareMgr) {
    out += `<circle cx="240" cy="12" r="4.5" fill="#0B192C"/><text x="249" y="15" font-size="8.2" font-weight="700" fill="#0B192C">Collaborateurs</text>`;
    out += `<circle cx="350" cy="12" r="4.5" fill="#B88A65"/><text x="359" y="15" font-size="8.2" font-weight="700" fill="#8A5629">Managers</text>`;
  }
  subs.forEach((s, i) => {
    const y = 40 + i * 38;
    out += `<text x="${x0 - 10}" y="${y + 3}" text-anchor="end" font-size="8.4" font-weight="700" fill="#0B192C">${esc(s.subtheme)} (${s.axis})</text>`;
    if (A.meta.canCompareMgr && s.colScore !== null && s.mgrScore !== null) {
      const xc = mx(s.colScore),
        xm = mx(s.mgrScore);
      out += `<line x1="${xc.toFixed(1)}" y1="${y}" x2="${xm.toFixed(1)}" y2="${y}" stroke="${s.alertGap ? "#D94826" : "#94A3B8"}" stroke-width="3"/>`;
      out += `<circle cx="${xc.toFixed(1)}" cy="${y}" r="5.5" fill="#0B192C"/><text x="${xc.toFixed(1)}" y="${y + 15}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0B192C">${s.colScore.toFixed(1)}</text>`;
      out += `<circle cx="${xm.toFixed(1)}" cy="${y}" r="5.5" fill="#B88A65"/><text x="${xm.toFixed(1)}" y="${y - 9}" text-anchor="middle" font-size="7.5" font-weight="700" fill="#8A5629">${s.mgrScore.toFixed(1)}</text>`;
      if (s.alertGap)
        out += `<text x="${(Math.max(xc, xm) + 10).toFixed(1)}" y="${y + 3}" font-size="7.8" font-weight="800" fill="#D94826">Δ ${s.gap.toFixed(1)} pt !</text>`;
    } else {
      const w = (s.score_10 / 10) * pw;
      out += `<rect x="${x0}" y="${y - 8}" width="${w.toFixed(1)}" height="16" rx="3" fill="${scoreColor(s.score_10)}"/><text x="${(x0 + w + 6).toFixed(1)}" y="${y + 3}" font-size="8.2" font-weight="800" fill="#0B192C">${s.score_10.toFixed(1)}/10</text>`;
    }
  });
  [0, 2, 5, 7, 10].forEach((v) => {
    out += `<text x="${mx(v)}" y="${36 + subs.length * 38}" text-anchor="middle" font-size="7.8" fill="#475569">${v}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${46 + subs.length * 38}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgAxis4Bars(A: AnalysisResult) {
  const subs = A.gollacAxes.G4.subthemes;
  const x0 = 165,
    pw = 365;
  let out = `<line x1="${(x0 + 0.7 * pw).toFixed(1)}" y1="8" x2="${(x0 + 0.7 * pw).toFixed(1)}" y2="${14 + subs.length * 30}" stroke="#0F5C45" stroke-dasharray="3,3"/>`;
  subs.forEach((s, i) => {
    const y = 14 + i * 30;
    const w = (s.score_10 / 10) * pw;
    out += `<text x="${x0 - 10}" y="${y + 13}" text-anchor="end" font-size="8.5" font-weight="700" fill="#0B192C">${esc(s.subtheme)}</text>`;
    out += `<rect x="${x0}" y="${y + 2}" width="${w.toFixed(1)}" height="16" rx="3" fill="${scoreColor(s.score_10)}"/>`;
    out += `<text x="${(x0 + w + 7).toFixed(1)}" y="${y + 13}" font-size="8.1" font-weight="800" fill="#0B192C">${s.score_10.toFixed(1)}/10 (${s.neg.toFixed(0)}% nég.)</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${24 + subs.length * 30}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgAxes56Stacked(A: AnalysisResult) {
  const subs = [...A.gollacAxes.G5.subthemes, ...A.gollacAxes.G6.subthemes];
  const x0 = 185,
    pw = 420;
  let out = `<rect x="200" y="4" width="10" height="9" rx="2" fill="#D94826"/><text x="214" y="12" font-size="8" font-weight="700" fill="#0B192C">Insatisfaits (1-2)</text>`;
  out += `<rect x="315" y="4" width="10" height="9" rx="2" fill="#CBD5E1"/><text x="329" y="12" font-size="8" font-weight="700" fill="#0B192C">Neutres (3)</text>`;
  out += `<rect x="405" y="4" width="10" height="9" rx="2" fill="#0F5C45"/><text x="419" y="12" font-size="8" font-weight="700" fill="#0B192C">Satisfaits (4-5)</text>`;
  subs.forEach((s, i) => {
    const y = 24 + i * 28;
    const w1 = (s.neg / 100) * pw,
      w2 = (s.neu / 100) * pw,
      w3 = (s.pos / 100) * pw;
    out += `<text x="${x0 - 10}" y="${y + 13}" text-anchor="end" font-size="8.2" font-weight="700" fill="#0B192C">${esc(s.subtheme)} (${s.axis})</text>`;
    out += `<rect x="${x0}" y="${y + 2}" width="${w1.toFixed(1)}" height="16" fill="#D94826"/>`;
    out += `<rect x="${(x0 + w1).toFixed(1)}" y="${y + 2}" width="${w2.toFixed(1)}" height="16" fill="#CBD5E1"/>`;
    out += `<rect x="${(x0 + w1 + w2).toFixed(1)}" y="${y + 2}" width="${w3.toFixed(1)}" height="16" fill="#0F5C45"/>`;
    if (s.neg >= 10)
      out += `<text x="${(x0 + w1 / 2).toFixed(1)}" y="${y + 13}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#FFF">${s.neg.toFixed(0)}%</text>`;
    if (s.pos >= 12)
      out += `<text x="${(x0 + w1 + w2 + w3 / 2).toFixed(1)}" y="${y + 13}" text-anchor="middle" font-size="7.5" font-weight="800" fill="#FFF">${s.pos.toFixed(0)}%</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${30 + subs.length * 28}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgEnpsHist(A: AnalysisResult) {
  const hist = A.uwes.enpsHist;
  const maxV = Math.max(...Object.values(hist), 4);
  let out = `<rect x="80" y="4" width="10" height="9" rx="2" fill="#D94826"/><text x="94" y="12" font-size="8" font-weight="700" fill="#0B192C">Détracteurs [0-6] : ${A.uwes.detrPct}%</text>`;
  out += `<rect x="255" y="4" width="10" height="9" rx="2" fill="#D97706"/><text x="269" y="12" font-size="8" font-weight="700" fill="#0B192C">Passifs [7-8] : ${A.uwes.passPct}%</text>`;
  out += `<rect x="405" y="4" width="10" height="9" rx="2" fill="#0F5C45"/><text x="419" y="12" font-size="8" font-weight="700" fill="#0B192C">Promoteurs [9-10] : ${A.uwes.promPct}%</text>`;
  for (let k = 0; k <= 10; k++) {
    const v = hist[k] || 0;
    const x = 44 + k * 52;
    const h = (v / (maxV * 1.25)) * 105;
    const y = 135 - h;
    const col = k <= 6 ? "#D94826" : k <= 8 ? "#D97706" : "#0F5C45";
    out += `<rect x="${x}" y="${y.toFixed(1)}" width="34" height="${h.toFixed(1)}" rx="3" fill="${col}"/>`;
    if (v > 0)
      out += `<text x="${x + 17}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="8.6" font-weight="800" fill="#0B192C">${v}</text>`;
    out += `<text x="${x + 17}" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#334155">${k}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgPareto(A: AnalysisResult) {
  const items = A.irritantsPareto.slice(0, 8);
  if (!items.length)
    return `<p style="font-size:8.5pt;color:#64748B;padding:10px;">Aucun irritant QCM renseigné.</p>`;
  const maxP = Math.max(...items.map((x) => x[2]), 20);
  const x0 = 290,
    pw = 270;
  let out = "";
  items.forEach(([lbl, cnt, pct], i) => {
    const y = 8 + i * 26;
    const w = (pct / (maxP * 1.15)) * pw;
    const col = pct >= 35 ? "#D94826" : pct >= 20 ? "#B88A65" : "#0B192C";
    out += `<text x="${x0 - 10}" y="${y + 13}" text-anchor="end" font-size="8" font-weight="600" fill="#0B192C">${esc(lbl.slice(0, 48))}</text>`;
    out += `<rect x="${x0}" y="${y + 2}" width="${w.toFixed(1)}" height="16" rx="3" fill="${col}"/>`;
    out += `<text x="${(x0 + w + 6).toFixed(1)}" y="${y + 13}" font-size="8" font-weight="800" fill="#0B192C">${pct.toFixed(0)}% (${cnt})</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 ${16 + items.length * 26}" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

function svgRoadmap90() {
  const ms = [
    ["J0", "Restitution CODIR & CSE", "Partage des constats, validation", "des 3 priorités DUERP", "#0B192C"],
    ["J+30", "Actions rapides (C & O)", "Clarification priorités, charte", "réunions & plages protégées", "#0F5C45"],
    ["J+60", "Ancrage terrain (M & É)", "Hygiène numérique, postes", "télétravail & relais managers", "#B88A65"],
    ["J+90", "Stabilisation & Re-mesure", "Évaluation avant/après Score 24", "& mise à jour annuelle DUERP", "#0F5C45"],
  ];
  let out = `<line x1="55" y1="28" x2="670" y2="28" stroke="#CBD5E1" stroke-width="3"/>`;
  ms.forEach((m, i) => {
    const x = 12 + i * 178,
      cx = x + 82;
    out += `<circle cx="${cx}" cy="28" r="17" fill="${m[4]}" stroke="#FFF" stroke-width="2.5"/><text x="${cx}" y="31.5" text-anchor="middle" fill="#FFF" font-size="9" font-weight="800">${m[0]}</text><rect x="${x}" y="54" width="164" height="62" rx="6" fill="#F8F7F4" stroke="#E2E8F0"/><text x="${cx}" y="72" text-anchor="middle" fill="#0B192C" font-size="9.2" font-weight="800">${m[1]}</text><text x="${cx}" y="89" text-anchor="middle" fill="#475569" font-size="8">${m[2]}</text><text x="${cx}" y="102" text-anchor="middle" fill="#475569" font-size="8">${m[3]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 726 124" style="width:100%;height:auto;display:block;">${out}</svg>`;
}

export function build14PagesStandaloneHtml(
  state: RpsReportState,
  originUrl: string = ""
): string {
  const A = analyzeRpsData(state);
  const logoSrc = `${originUrl}/logo_blf.png`;

  if (!A) {
    return `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"/></head><body style="font-family:Segoe UI,Arial,sans-serif;padding:40px;text-align:center;color:#0B192C;background:#E9E7E0;"><h2>Aucun répondant saisi</h2><p>Saisissez au moins 1 répondant ou cliquez sur « Charger démo (38 répondants) ».</p></body></html>`;
  }

  const B = RPS_SCHEMA.meta;
  const logoImg = `<img src="${logoSrc}" alt="Logo Briser les Frontières"/>`;
  const hdr = (lbl: string) =>
    `<div class="topbar"><div class="topbar-brand">${logoImg}<span>${B.brand}</span></div><div class="topbar-sec">${lbl}</div></div>`;
  const ftr = (n: number) =>
    `<div class="footer"><div><strong>${esc(A.meta.client)}</strong> · Confidentiel RGPD${
      A.meta.isDemo
        ? ' &nbsp;|&nbsp; <span class="footer-demo">SPÉCIMEN DE RESTITUTION — DONNÉES SIMULÉES</span>'
        : ""
    }</div><div class="page-num">Page ${n} / 14</div></div>`;

  let p11Html = "";
  if (A.heatmap.mode === "services") {
    p11Html = `
      <div class="kicker">PRIORISATION CIBLÉE PAR SERVICE (SEUIL ANONYMAT n ≥ 5)</div>
      <h2 class="h2-title">Heatmap croisée : 6 axes Gollac + 3 piliers UWES par service.</h2>
      <p class="lead">Code couleur : <strong style="color:#991B1B;">Rouge (&lt; 5,0)</strong> zone prioritaire · <strong style="color:#92400E;">Ambre (5,0 à 6,9)</strong> vigilance · <strong style="color:#065F46;">Vert (≥ 7,0)</strong> solide.</p>
      <table class="data-table" style="margin-bottom:5mm;">
        <thead><tr><th style="width:36%;">Dimension analysée (/10)</th>${A.heatmap.services
          .map(
            (s) =>
              `<th style="text-align:center;">${esc(s)}<br/><span style="font-weight:500;color:#CBD5E1;">(n = ${A.heatmap.counts[s]})</span></th>`
          )
          .join("")}<th style="text-align:center;background:#1E3A5F;">Moy.</th></tr></thead>
        <tbody>${A.heatmap.rows
          .map(([rk, rl]) => {
            const gval = A.gollacAxes[rk]
              ? A.gollacAxes[rk].score_10
              : A.uwes.axes[rk].score_10;
            return `<tr><td style="font-weight:700;">${rl}</td>${A.heatmap.services
              .map((s) => {
                const v = A.heatmap.data[s][rk];
                return `<td class="${v < 5 ? "hm-red" : v < 7 ? "hm-amber" : "hm-green"}">${v.toFixed(1)}</td>`;
              })
              .join("")}<td style="text-align:center;font-weight:800;background:#F1F5F9;">${gval.toFixed(1)}</td></tr>`;
          })
          .join("")}</tbody>
      </table>
      <div class="grid-2">
        <div class="card"><div class="kicker">LES 5 POINTS DE FRICTION PRIORITAIRES</div>${A.weakest10
          .slice(0, 5)
          .map(
            (it) =>
              `<div style="display:flex;justify-content:space-between;font-size:7.6pt;padding:1.2mm 0;border-bottom:1px solid #E2E8F0;"><span style="padding-right:3mm;">${esc(it.label)}</span><strong style="color:#B91C1C;white-space:nowrap;">${it.score_10.toFixed(1)}/10</strong></div>`
          )
          .join("")}</div>
        <div class="card"><div class="kicker">LES 5 POINTS D'APPUI COLLECTIFS</div>${A.strongest10
          .slice(0, 5)
          .map(
            (it) =>
              `<div style="display:flex;justify-content:space-between;font-size:7.6pt;padding:1.2mm 0;border-bottom:1px solid #E2E8F0;"><span style="padding-right:3mm;">${esc(it.label)}</span><strong style="color:#0F5C45;white-space:nowrap;">${it.score_10.toFixed(1)}/10</strong></div>`
          )
          .join("")}</div>
      </div>`;
  } else {
    p11Html = `
      <div class="kicker">ANALYSE CONSOLIDÉE (PETITE ÉQUIPE — ANONYMAT RGPD n ≥ 5)</div>
      <h2 class="h2-title">Top 10 des priorités d'amélioration vs Top 10 des points d'appui.</h2>
      <div class="grid-2">
        <table class="data-table"><thead><tr><th>10 items les plus faibles</th><th style="text-align:center;">/10</th></tr></thead><tbody>${A.weakest10
          .map(
            (it) =>
              `<tr><td>${esc(it.label)}</td><td class="hm-red">${it.score_10.toFixed(1)}</td></tr>`
          )
          .join("")}</tbody></table>
        <table class="data-table"><thead><tr><th>10 principaux points d'appui</th><th style="text-align:center;">/10</th></tr></thead><tbody>${A.strongest10
          .map(
            (it) =>
              `<tr><td>${esc(it.label)}</td><td class="hm-green">${it.score_10.toFixed(1)}</td></tr>`
          )
          .join("")}</tbody></table>
      </div>`;
  }

  const pagesHtml = `
  <section class="page cover">
    ${A.meta.isDemo ? '<div class="cover-demo-banner">SPÉCIMEN DE RESTITUTION COMMERCIALE — DONNÉES SYNTHÉTIQUES SIMULÉES</div>' : ""}
    <div class="cover-top">
      <div class="cover-logo-wrap"><div class="cover-logo-circle">${logoImg}</div><div><div class="cover-brand">${B.brand}</div><div class="cover-subbrand">INGÉNIERIE ORGANISATIONNELLE &amp; PRÉVENTION DES RPS</div></div></div>
      <div style="text-align:right;"><div style="font-size:8.5pt;font-weight:700;letter-spacing:0.16em;color:#FFF;">RESTITUTION CODIR &amp; CSE</div><div style="font-size:7pt;font-weight:600;letter-spacing:0.14em;color:#B88A65;margin-top:1mm;">INTÉGRABLE AU DUERP</div></div>
    </div>
    <div class="cover-body">
      <div>
        <div class="cover-kicker">DIAGNOSTIC COLLECTIF ANONYMISÉ · GOLLAC · KARASEK-JOHNSON · UWES · C.O.M.E.S.</div>
        <h1 class="cover-title">Rapport de Diagnostic<br/>Organisationnel &amp;<br/><span>Prévention des RPS.</span></h1>
        <div class="cover-rule"></div>
        <div class="cover-client-box">
          <div class="cover-client-label">ENTREPRISE / ORGANISATION ANALYSÉE</div>
          <div class="cover-client-name">${esc(A.meta.client)}</div>
          <div class="cover-meta-grid">
            <div class="cover-meta-item"><div class="lbl">Période d'enquête</div><div class="val">${esc(A.meta.period)}</div></div>
            <div class="cover-meta-item"><div class="lbl">Périmètre analysé</div><div class="val">${A.meta.n} répondants / ${A.meta.invites} invités</div></div>
            <div class="cover-meta-item"><div class="lbl">Taux de participation</div><div class="val">${A.meta.partRate.toFixed(1)} %</div></div>
          </div>
        </div>
        <div class="cover-conf-badge">🔒 Document confidentiel — Données collectives strictement anonymisées (RGPD · Seuil d'affichage n ≥ 5 par sous-groupe). Posture 100 % organisationnelle et non clinique.</div>
      </div>
      <div class="cover-footer">
        <div><div style="font-size:9.5pt;font-weight:800;color:#FFF;">${B.founder} — Fondateur</div><div style="margin-top:0.8mm;">${B.city} · SIREN ${B.siren}</div></div>
        <div style="text-align:right;"><div style="font-weight:700;color:#E2BA6E;">${B.phone} · ${B.email}</div><div style="margin-top:0.8mm;color:#FFF;font-weight:700;">https://${B.website}</div></div>
      </div>
    </div>
  </section>

  <section class="page">
    ${hdr("01 · Présentation, contexte & cadre méthodologique")}
    <div class="kicker">SOMMAIRE &amp; ARCHITECTURE DU RAPPORT</div>
    <h2 class="h2-title">Un diagnostic scientifique, factuel et directement opérationnel.</h2>
    <div class="card" style="margin-bottom:4.5mm;"><ul class="toc-list">
      <li><span>1. Page de garde &amp; périmètre d'enquête</span><span class="pno">p. 01</span></li><li><span>8. Axe 4 Gollac : Rapports sociaux &amp; veille signaux</span><span class="pno">p. 08</span></li>
      <li><span>2. Contexte, cadre légal &amp; méthodologie</span><span class="pno">p. 02</span></li><li><span>9. Axes 5 &amp; 6 Gollac : Valeurs &amp; insécurité</span><span class="pno">p. 09</span></li>
      <li><span>3. Vue d'ensemble CODIR (Tableau de bord)</span><span class="pno">p. 03</span></li><li><span>10. Engagement au travail (UWES) &amp; eNPS</span><span class="pno">p. 10</span></li>
      <li><span>4. Participation &amp; roue des 6 axes Gollac</span><span class="pno">p. 04</span></li><li><span>11. Analyse comparative par service (Heatmap)</span><span class="pno">p. 11</span></li>
      <li><span>5. Cartographie des tensions (Karasek-Johnson)</span><span class="pno">p. 05</span></li><li><span>12. Irritants terrain (Pareto) &amp; verbatims</span><span class="pno">p. 12</span></li>
      <li><span>6. Axe 1 Gollac : Intensité, temps &amp; interruptions</span><span class="pno">p. 06</span></li><li><span>13. Plan d'actions C.O.M.E.S. (Intégrable DUERP)</span><span class="pno">p. 13</span></li>
      <li><span>7. Axes 2 &amp; 3 : Émotions, autonomie &amp; écarts Mgr/Collab</span><span class="pno">p. 07</span></li><li><span>14. Feuille de route 90 jours, gouvernance &amp; OETH</span><span class="pno">p. 14</span></li>
    </ul></div>
    <div class="grid-2" style="margin-bottom:4.5mm;">
      <div class="card-white"><div class="kicker">POSTURE BRISER LES FRONTIÈRES</div><div style="font-weight:800;font-size:9.8pt;margin-bottom:1.8mm;">100 % organisationnelle &amp; non clinique</div><p style="font-size:8.1pt;color:#475569;">Briser les Frontières intervient exclusivement sur l'organisation réelle du travail (charge, interruptions, priorités, flux numériques, règles collectives et poste en télétravail). Ce rapport ne constitue jamais un diagnostic médical ou clinique individuel.</p></div>
      <div class="card-white"><div class="kicker">GARANTIES RGPD &amp; ANONYMAT</div><div style="font-weight:800;font-size:9.8pt;margin-bottom:1.8mm;">Seuil de confidentialité strict n ≥ 5</div><p style="font-size:8.1pt;color:#475569;">Aucune donnée nominative (nom, prénom, e-mail) n'est traitée. Tout sous-groupe de moins de 5 répondants est fusionné automatiquement afin d'empêcher toute ré-identification indirecte.</p></div>
    </div>
    <div class="callout-legal" style="margin-bottom:4.5mm;"><strong>Cadre légal (Code du travail) :</strong> <strong>art. L4121-1 à L4121-3</strong> (prévention des RPS &amp; traçabilité DUERP) et <strong>art. L1222-9</strong> (suivi de la charge de travail et régulation de la connexion en télétravail).</div>
    <div class="kicker" style="margin-bottom:2mm;">DÉPLOIEMENT EN 5 ÉTAPES DE LA DÉMARCHE</div>
    <div class="chart-box" style="margin-bottom:4mm;">${svgProcess5Steps()}</div>
    <div class="card" style="font-size:8pt;color:#475569;"><strong style="color:#0B192C;">Référentiels scientifiques :</strong> Modèle Gollac (2011, 6 axes), Karasek-Johnson (SUMER : Exigence &gt;21, Autonomie &lt;70, Soutien &lt;24), Engagement UWES + eNPS. Alerte DUERP automatique si &gt; 30 % négatif ou écart Managers/Collaborateurs &gt; 1,5 pt/10.</div>
    ${ftr(2)}
  </section>

  <section class="page">
    ${hdr("02 · Vue d'ensemble Direction / CODIR")}
    <div class="kicker">TABLEAU DE BORD EXÉCUTIF</div>
    <h2 class="h2-title">Synthèse instantanée de la santé organisationnelle.</h2>
    <div class="grid-5" style="margin-bottom:4.5mm;">
      <div class="kpi-card"><div class="kpi-val">${A.meta.partRate.toFixed(1)} %</div><div class="kpi-lbl">Participation</div><div class="kpi-sub">${A.meta.n} / ${A.meta.invites} invités</div></div>
      <div class="kpi-card ${A.globalHealth < 5.5 ? "alert" : A.globalHealth < 7 ? "warn" : "em"}"><div class="kpi-val">${A.globalHealth.toFixed(1)}<span style="font-size:10pt;">/10</span></div><div class="kpi-lbl">Score global</div><div class="kpi-sub">Gollac 70% + UWES 30%</div></div>
      <div class="kpi-card ${A.uwes.enpsScore < 0 ? "alert" : A.uwes.enpsScore < 20 ? "warn" : "em"}"><div class="kpi-val">${A.uwes.enpsScore > 0 ? "+" : ""}${A.uwes.enpsScore.toFixed(0)}</div><div class="kpi-lbl">Score eNPS</div><div class="kpi-sub">${A.uwes.promPct.toFixed(0)}% prom. / ${A.uwes.detrPct.toFixed(0)}% détr.</div></div>
      <div class="kpi-card ${A.karasek.profiles["Iso-Strain"].count > 0 ? "alert" : "em"}"><div class="kpi-val">${A.karasek.profiles["Iso-Strain"].count} <span style="font-size:10pt;">(${A.karasek.profiles["Iso-Strain"].pct.toFixed(0)}%)</span></div><div class="kpi-lbl">Iso-Strain</div><div class="kpi-sub">Tension + faible soutien</div></div>
      <div class="kpi-card ${A.karasek.profiles["Job-Strain"].count > 0 ? "warn" : "em"}"><div class="kpi-val">${A.karasek.profiles["Job-Strain"].count} <span style="font-size:10pt;">(${A.karasek.profiles["Job-Strain"].pct.toFixed(0)}%)</span></div><div class="kpi-lbl">Job-Strain</div><div class="kpi-sub">Forte exig. / faible auto.</div></div>
    </div>
    <div style="display:grid;grid-template-columns:1.22fr 0.98fr;gap:4.5mm;align-items:start;">
      <div class="chart-box"><div style="font-size:7.8pt;font-weight:800;color:#0B192C;text-align:left;margin-bottom:1.5mm;">DIAGNOSTIC RADIAL MULTI-THÈMES (19 SOUS-THÈMES GOLLAC · /10)</div>${svgSunburst(A)}</div>
      <div style="display:flex;flex-direction:column;gap:4mm;">
        <div class="chart-box"><div style="font-size:7.8pt;font-weight:800;color:#0B192C;text-align:left;margin-bottom:1mm;">RÉPARTITION GLOBALE DES RÉPONSES</div>${svgGlobalDist(A)}<div class="chart-caption">${A.globalDist.positifs_total.toFixed(1)} % favorables contre ${A.globalDist.insatisfaits.toFixed(1)} % négatives.</div></div>
        <div class="card-dark"><div style="font-size:7.3pt;font-weight:800;letter-spacing:0.12em;color:#E2BA6E;margin-bottom:2mm;">TOP 3 DES PRIORITÉS D'ACTION DUERP</div>${A.top3
          .map(
            (pr, idx) =>
              `<div style="padding:2mm 0;${idx < 2 ? "border-bottom:1px solid rgba(255,255,255,0.14);" : ""}"><div style="display:flex;justify-content:space-between;"><span style="font-size:8.4pt;font-weight:800;color:#FFF;">${idx + 1}. ${esc(pr.subtheme)}</span><span style="font-size:8pt;font-weight:800;color:#FCA5A5;">${pr.score_10.toFixed(1)}/10</span></div><div style="font-size:7.2pt;color:#CBD5E1;margin-top:0.5mm;">${esc(pr.axisName)} · ${pr.neg.toFixed(0)} % négatif</div></div>`
          )
          .join("")}</div>
      </div>
    </div>
    ${ftr(3)}
  </section>

  <section class="page">
    ${hdr("03 · Participation & architecture des 6 axes Gollac")}
    <div class="kicker">MODÈLE OFFICIEL DU RAPPORT GOLLAC (2011)</div>
    <h2 class="h2-title">Vue panoramique des 6 axes RPS &amp; représentativité du panel.</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;padding:3mm;">${svgGollacWheel(A)}</div>
    <div class="chart-box" style="margin-bottom:4mm;">${svgParticipation(A)}</div>
    <div class="callout-legal" style="font-size:7.9pt;"><strong>Anonymat RGPD (n ≥ 5) :</strong> taux de participation de <strong>${A.meta.partRate.toFixed(1)} %</strong> (${A.meta.n}/${A.meta.invites}). ${
      A.meta.mergedServices.length
        ? `${A.meta.mergedServices.length} service(s) &lt; 5 répondants ont été fusionnés automatiquement dans <em>« Autres / Effectif &lt; 5 (anonymisé RGPD) »</em>.`
        : "Tous les services atteignent n ≥ 5."
    }</div>
    ${ftr(4)}
  </section>

  <section class="page">
    ${hdr("04 · Cartographie des tensions — Modèle Karasek-Johnson")}
    <div class="kicker">RÉFÉRENTIEL NATIONAL SUMER (EXIGENCE · AUTONOMIE · SOUTIEN SOCIAL)</div>
    <h2 class="h2-title">Positionnement individuel anonymisé dans les 4 quadrants Karasek.</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;">${svgKarasek2D(A)}</div>
    <div class="grid-2" style="align-items:start;">
      <table class="data-table"><thead><tr><th>Profil Karasek-Johnson</th><th style="text-align:center;">Eff.</th><th style="text-align:center;">%</th><th>Vigilance</th></tr></thead><tbody>
        <tr><td><strong style="color:#B91C1C;">Iso-Strain</strong></td><td style="text-align:center;font-weight:800;">${A.karasek.profiles["Iso-Strain"].count}</td><td style="text-align:center;font-weight:800;color:#B91C1C;">${A.karasek.profiles["Iso-Strain"].pct.toFixed(1)}%</td><td><span class="pill pill-p1">Priorité P1</span></td></tr>
        <tr><td><strong style="color:#B45309;">Job-Strain</strong></td><td style="text-align:center;font-weight:800;">${A.karasek.profiles["Job-Strain"].count}</td><td style="text-align:center;font-weight:800;color:#B45309;">${A.karasek.profiles["Job-Strain"].pct.toFixed(1)}%</td><td><span class="pill pill-p2">Vigilance</span></td></tr>
        <tr><td><strong>Actif</strong></td><td style="text-align:center;">${A.karasek.profiles["Actif"].count}</td><td style="text-align:center;">${A.karasek.profiles["Actif"].pct.toFixed(1)}%</td><td>Récupération</td></tr>
        <tr><td><strong>Passif</strong></td><td style="text-align:center;">${A.karasek.profiles["Passif"].count}</td><td style="text-align:center;">${A.karasek.profiles["Passif"].pct.toFixed(1)}%</td><td>Désengagement</td></tr>
        <tr><td><strong style="color:#0F5C45;">Détendu</strong></td><td style="text-align:center;">${A.karasek.profiles["Détendu"].count}</td><td style="text-align:center;color:#0F5C45;font-weight:700;">${A.karasek.profiles["Détendu"].pct.toFixed(1)}%</td><td><span class="pill pill-p3">Équilibré</span></td></tr>
      </tbody></table>
      <div class="card"><div class="kicker">MOYENNES SUMER &amp; LECTURE</div><div style="font-size:8.1pt;margin-bottom:2.5mm;">• <strong>Exigence :</strong> ${A.karasek.mean_exigence}/36 (seuil 21) — ${A.karasek.alert_exigence_pct.toFixed(0)}% en alerte.<br/>• <strong>Autonomie :</strong> ${A.karasek.mean_autonomie}/96 (seuil 70) — ${A.karasek.alert_autonomie_pct.toFixed(0)}% sous le seuil.<br/>• <strong>Soutien :</strong> ${A.karasek.mean_soutien}/32 (seuil 24) — ${A.karasek.alert_soutien_pct.toFixed(0)}% sous le seuil.</div><p style="font-size:8pt;color:#475569;"><strong>${A.karasek.tension_total_count} répondant(s) (${A.karasek.tension_total_pct.toFixed(1)} %)</strong> sont en zone de tension (Job-Strain ou Iso-Strain).</p></div>
    </div>
    ${ftr(5)}
  </section>

  <section class="page">
    ${hdr("05 · Axe 1 Gollac — Intensité, temps de travail & interruptions")}
    <div class="kicker">AXE 1 GOLLAC · SCORE MOYEN : ${A.gollacAxes.G1.score_10.toFixed(1)} / 10 (${A.gollacAxes.G1.neg.toFixed(0)} % NÉGATIF)</div>
    <h2 class="h2-title">Charge opérationnelle, fragmentation attentionnelle et débordements horaires.</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;">${svgAxis1Diverging(A)}</div>
    <div class="grid-2">
      <table class="data-table"><thead><tr><th>Item détaillé (Axe 1)</th><th style="text-align:center;">/10</th><th style="text-align:center;">% Nég.</th></tr></thead><tbody>${A.gollacAxes.G1.questions
        .map(
          (it) =>
            `<tr><td>${esc(it.label)}</td><td style="text-align:center;font-weight:700;">${it.score_10.toFixed(1)}</td><td style="text-align:center;font-weight:700;${it.alertNeg ? "color:#B91C1C;" : ""}">${it.neg.toFixed(0)}%</td></tr>`
        )
        .join("")}</tbody></table>
      <div class="card"><div class="kicker">DÉBORDEMENTS &amp; HORS HORAIRES (QCM)</div>${
        A.overtimePareto.length
          ? A.overtimePareto
              .map(
                ([l, c, p]) =>
                  `<div style="margin-bottom:2mm;"><div style="display:flex;justify-content:space-between;font-size:7.8pt;font-weight:600;"><span>${esc(l)}</span><span style="color:#B91C1C;">${p.toFixed(0)}% (${c})</span></div><div style="height:5px;background:#E2E8F0;border-radius:3px;overflow:hidden;margin-top:0.8mm;"><div style="width:${Math.min(p, 100)}%;height:100%;background:#D94826;"></div></div></div>`
              )
              .join("")
          : '<p style="font-size:8pt;color:#475569;">Aucun débordement coché.</p>'
      }</div>
    </div>
    ${ftr(6)}
  </section>

  <section class="page">
    ${hdr("06 · Axes 2 & 3 Gollac — Exigences émotionnelles & Autonomie")}
    <div class="kicker">PERCEPTIONS CROISÉES MANAGERS VS COLLABORATEURS</div>
    <h2 class="h2-title">Exigences émotionnelles (${A.gollacAxes.G2.score_10.toFixed(1)}/10) &amp; Autonomie (${A.gollacAxes.G3.score_10.toFixed(1)}/10).</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;">${svgDumbbell(A)}</div>
    <table class="data-table"><thead><tr><th>Axe / Item</th><th style="text-align:center;">Global</th><th style="text-align:center;">% Nég.</th>${
      A.meta.canCompareMgr
        ? '<th style="text-align:center;">Mgr</th><th style="text-align:center;">Collab</th><th style="text-align:center;">Δ</th>'
        : ""
    }</tr></thead><tbody>${[...A.gollacAxes.G2.questions, ...A.gollacAxes.G3.questions]
      .map(
        (it) =>
          `<tr><td><strong>[${it.axis}]</strong> ${esc(it.label)}</td><td style="text-align:center;font-weight:700;">${it.score_10.toFixed(1)}</td><td style="text-align:center;${it.alertNeg ? "color:#B91C1C;font-weight:700;" : ""}">${it.neg.toFixed(0)}%</td>${
            A.meta.canCompareMgr && it.mgrScore !== null && it.colScore !== null
              ? `<td style="text-align:center;">${it.mgrScore.toFixed(1)}</td><td style="text-align:center;">${it.colScore.toFixed(1)}</td><td style="text-align:center;font-weight:800;${it.alertGap ? "color:#B91C1C;" : ""}">${it.gap.toFixed(1)}</td>`
              : ""
          }</tr>`
      )
      .join("")}</tbody></table>
    ${ftr(7)}
  </section>

  <section class="page">
    ${hdr("07 · Axe 4 Gollac — Rapports sociaux, soutien & reconnaissance")}
    <div class="kicker">AXE 4 GOLLAC · SCORE MOYEN : ${A.gollacAxes.G4.score_10.toFixed(1)} / 10 (${A.gollacAxes.G4.neg.toFixed(0)} % NÉGATIF)</div>
    <h2 class="h2-title">Qualité du collectif, soutien managérial, reconnaissance et climat social.</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;">${svgAxis4Bars(A)}</div>
    <table class="data-table" style="margin-bottom:5mm;"><thead><tr><th>Sous-thème &amp; Item</th><th style="text-align:center;">/10</th><th style="text-align:center;">% Nég.</th><th style="text-align:center;">% Pos.</th></tr></thead><tbody>${A.gollacAxes.G4.questions
      .map(
        (it) =>
          `<tr><td><strong>${esc(it.subtheme)}</strong> — ${esc(it.label)}</td><td style="text-align:center;font-weight:700;">${it.score_10.toFixed(1)}</td><td style="text-align:center;${it.alertNeg ? "color:#B91C1C;font-weight:700;" : ""}">${it.neg.toFixed(0)}%</td><td style="text-align:center;color:#0F5C45;font-weight:700;">${it.pos.toFixed(0)}%</td></tr>`
      )
      .join("")}</tbody></table>
    <div class="kicker" style="margin-bottom:1.8mm;">VEILLE SIGNAUX CRITIQUES (AGRESSIONS &amp; HARCÈLEMENT)</div>
    ${
      A.critical.hasAlert
        ? `<div class="callout-alert"><div style="font-weight:800;font-size:9pt;margin-bottom:1.5mm;">⚠ ALERTE JURIDIQUE — SIGNAL(AUX) SENSIBLE(S) REMONTÉ(S)</div><p style="margin-bottom:1.5mm;">Signaux déclarés : <strong>${A.critical.counts.SIG_AGRESS || 0}</strong> agression(s) verbale(s), <strong>${A.critical.counts.SIG_HARC_M || 0}</strong> harcèlement moral, <strong>${A.critical.counts.SIG_HARC_S || 0}</strong> harcèlement sexuel.</p><p><strong>Protocole impératif :</strong> ces faits sortent strictement du périmètre organisationnel C.O.M.E.S. et requièrent une saisine immédiate des acteurs compétents (Direction, CSE/CSSCT, Médecine du travail, Référent harcèlement — art. L1152-4 &amp; L1153-5).</p></div>`
        : `<div class="callout-safe"><strong>Aucun signal critique remonté :</strong> aucun répondant n'a déclaré de faits d'agression ou de harcèlement moral/sexuel au cours des 12 derniers mois.</div>`
    }
    ${ftr(8)}
  </section>

  <section class="page">
    ${hdr("08 · Axes 5 & 6 Gollac — Conflits de valeurs & Insécurité")}
    <div class="kicker">SENS DU TRAVAIL, QUALITÉ EMPÊCHÉE &amp; PROJECTION D'AVENIR</div>
    <h2 class="h2-title">Conflits de valeurs (${A.gollacAxes.G5.score_10.toFixed(1)}/10) &amp; Insécurité (${A.gollacAxes.G6.score_10.toFixed(1)}/10).</h2>
    <div class="chart-box" style="margin-bottom:4.5mm;">${svgAxes56Stacked(A)}</div>
    <table class="data-table" style="margin-bottom:4.5mm;"><thead><tr><th>Axe / Sous-thème</th><th>Énoncé évalué</th><th style="text-align:center;">/10</th><th style="text-align:center;">% Nég.</th><th style="text-align:center;">% Pos.</th></tr></thead><tbody>${[...A.gollacAxes.G5.questions, ...A.gollacAxes.G6.questions]
      .map(
        (it) =>
          `<tr><td><strong>${it.axis}</strong> · ${esc(it.subtheme)}</td><td>${esc(it.label)}</td><td style="text-align:center;font-weight:700;">${it.score_10.toFixed(1)}</td><td style="text-align:center;${it.alertNeg ? "color:#B91C1C;font-weight:700;" : ""}">${it.neg.toFixed(0)}%</td><td style="text-align:center;color:#0F5C45;font-weight:700;">${it.pos.toFixed(0)}%</td></tr>`
      )
      .join("")}</tbody></table>
    <div class="card" style="font-size:8pt;color:#475569;"><strong style="color:#0B192C;">Prévention du désengagement silencieux :</strong> lever les obstacles à la qualité empêchée et formaliser par écrit chaque changement d'organisation sécurisent l'engagement durable.</div>
    ${ftr(9)}
  </section>

  <section class="page">
    ${hdr("09 · Engagement au travail (UWES) & Indicateur eNPS")}
    <div class="kicker">ENGAGEMENT OPÉRATIONNEL &amp; ATTRACTIVITÉ EMPLOYEUR</div>
    <h2 class="h2-title">Les 3 piliers UWES (${A.uwes.global10.toFixed(1)}/10) &amp; recommandation eNPS (${A.uwes.enpsScore > 0 ? "+" : ""}${A.uwes.enpsScore.toFixed(0)}).</h2>
    <div class="grid-3" style="margin-bottom:4.5mm;">${(
      [
        ["SENS", "Utilité, fierté et enthousiasme"],
        ["ENERGIE", "Vitalité durable et sérénité"],
        ["CONCENTRATION", "Capacité à avancer sans interruptions"],
      ] as const
    )
      .map(([k, desc]) => {
        const u = A.uwes.axes[k],
          col = scoreColor(u.score_10);
        return `<div class="card"><div style="display:flex;justify-content:space-between;align-items:baseline;"><strong style="font-size:9.5pt;">${u.name}</strong><strong style="font-size:15pt;color:${col};">${u.score_10.toFixed(1)}<span style="font-size:8.5pt;color:#64748B;">/10</span></strong></div><div style="height:6px;background:#E2E8F0;border-radius:3px;overflow:hidden;margin:2mm 0;"><div style="width:${Math.round(u.score_10 * 10)}%;height:100%;background:${col};"></div></div><div style="font-size:7.4pt;color:#475569;">${desc}</div><div style="font-size:7.1pt;color:#64748B;margin-top:1mm;"><strong>${u.pos.toFixed(0)}%</strong> pos. · <strong>${u.neg.toFixed(0)}%</strong> nég.</div></div>`;
      })
      .join("")}</div>
    <div class="chart-box" style="margin-bottom:4.5mm;"><div style="font-size:7.8pt;font-weight:800;color:#0B192C;text-align:left;margin-bottom:1mm;">DISTRIBUTION eNPS (0 À 10)</div>${svgEnpsHist(A)}</div>
    <div class="kicker" style="margin-bottom:1.8mm;">MATRICE INVESTISSEMENT (UWES) × APPARTENANCE</div>
    <div class="grid-4">
      <div class="kpi-card em"><div class="kpi-val">${A.uwes.engMatrix["Ambassadeurs"].pct.toFixed(0)}%</div><div class="kpi-lbl">Ambassadeurs (${A.uwes.engMatrix["Ambassadeurs"].count})</div></div>
      <div class="kpi-card cp"><div class="kpi-val">${A.uwes.engMatrix["Loyaux désabusés"].pct.toFixed(0)}%</div><div class="kpi-lbl">Loyaux désabusés (${A.uwes.engMatrix["Loyaux désabusés"].count})</div></div>
      <div class="kpi-card warn"><div class="kpi-val">${A.uwes.engMatrix["Mercenaires"].pct.toFixed(0)}%</div><div class="kpi-lbl">Engagés métier (${A.uwes.engMatrix["Mercenaires"].count})</div></div>
      <div class="kpi-card alert"><div class="kpi-val">${A.uwes.engMatrix["Désengagés"].pct.toFixed(0)}%</div><div class="kpi-lbl">En retrait (${A.uwes.engMatrix["Désengagés"].count})</div></div>
    </div>
    ${ftr(10)}
  </section>

  <section class="page">
    ${hdr("10 · Analyse comparative par service (Heatmap RGPD)")}
    ${p11Html}
    ${ftr(11)}
  </section>

  <section class="page">
    ${hdr("11 · Irritants terrain (Pareto) & verbatims anonymisés")}
    <div class="kicker">CE QUE LES ÉQUIPES SIGNALENT CONCRÈTEMENT AU POSTE</div>
    <h2 class="h2-title">Hiérarchie des irritants opérationnels &amp; parole libre anonymisée.</h2>
    <div class="chart-box" style="margin-bottom:5mm;">${svgPareto(A)}</div>
    <div class="grid-2">
      <div><div class="kicker" style="margin-bottom:2mm;">VERBATIMS — POINTS D'APPUI (ANONYMISÉS)</div>${
        A.commentsPos.length
          ? A.commentsPos.map((c) => `<div class="quote-box">« ${esc(c)} »</div>`).join("")
          : '<p style="font-size:8pt;color:#64748B;">Aucun verbatim positif renseigné.</p>'
      }</div>
      <div><div class="kicker" style="margin-bottom:2mm;">VERBATIMS — AMÉLIORATIONS PRIORITAIRES (ANONYMISÉS)</div>${
        A.commentsNeg.length
          ? A.commentsNeg.map((c) => `<div class="quote-box neg">« ${esc(c)} »</div>`).join("")
          : '<p style="font-size:8pt;color:#64748B;">Aucun verbatim d&apos;amélioration renseigné.</p>'
      }</div>
    </div>
    ${ftr(12)}
  </section>

  <section class="page">
    ${hdr("12 · Plan d'actions Méthode C.O.M.E.S. — Intégrable DUERP")}
    <div class="kicker">INGÉNIERIE ORGANISATIONNELLE PROPRIÉTAIRE C.O.M.E.S.</div>
    <h2 class="h2-title">Matrice d'actions priorisées générée à partir des résultats réels.</h2>
    <table class="data-table" style="margin-bottom:4.5mm;">
      <thead><tr><th style="width:22%;">Irritant chiffré constaté</th><th style="width:12%;text-align:center;">Pilier</th><th style="width:34%;">Action organisationnelle concrète</th><th style="width:13%;text-align:center;">Priorité</th><th style="width:19%;">Indicateur J+90</th></tr></thead>
      <tbody>${A.comesPlan
        .map(
          (act) =>
            `<tr><td><strong>${esc(act.irritant)}</strong><br/><span style="font-size:7pt;color:#64748B;">${esc(act.axisName)}</span></td><td style="text-align:center;"><span class="pill pill-navy">${act.pillar} · ${act.pillarName}</span></td><td>${esc(act.action)}</td><td style="text-align:center;"><span class="pill ${act.priority.includes("P1") ? "pill-p1" : act.priority.includes("P2") ? "pill-p2" : "pill-p3"}">${act.priority}</span></td><td style="font-size:7.4pt;color:#0F5C45;font-weight:600;">${esc(act.kpi)}</td></tr>`
        )
        .join("")}</tbody>
    </table>
    <div class="card-dark" style="margin-top:auto;"><div style="font-size:7.4pt;font-weight:800;letter-spacing:0.12em;color:#E2BA6E;margin-bottom:1.8mm;">MÉTHODE PROPRIÉTAIRE C.O.M.E.S.</div><div class="grid-5" style="font-size:7.3pt;color:#E2E8F0;"><div><strong style="color:#FFF;">C · Clarifier</strong><br/>Priorités &amp; règles</div><div><strong style="color:#FFF;">O · Organiser</strong><br/>Flux &amp; télétravail</div><div><strong style="color:#FFF;">M · Maîtriser</strong><br/>Hygiène numérique</div><div><strong style="color:#FFF;">É · Énergiser</strong><br/>Rythmes &amp; poste</div><div><strong style="color:#FFF;">S · Stabiliser</strong><br/>Score 24</div></div></div>
    ${ftr(13)}
  </section>

  <section class="page">
    ${hdr("13 · Feuille de route 90 jours, gouvernance & cadre légal")}
    <div class="kicker">PASSAGE À L'ACTION &amp; PILOTAGE MESURABLE</div>
    <h2 class="h2-title">Feuille de route de déploiement sur 90 jours et traçabilité DUERP.</h2>
    <div class="chart-box" style="margin-bottom:5mm;padding:4mm;">${svgRoadmap90()}</div>
    <div class="grid-2" style="margin-bottom:5mm;">
      <div class="card"><div class="kicker">GOUVERNANCE &amp; TRAÇABILITÉ DUERP</div><p style="font-size:8pt;color:#475569;line-height:1.48;">• <strong>Partage CODIR &amp; CSE / CSSCT :</strong> validation des priorités P1.<br/>• <strong>Annexe DUERP (art. L4121-1) :</strong> pièce probante de prévention primaire des RPS.<br/>• <strong>Télétravail (art. L1222-9) :</strong> intervention possible au domicile des salariés volontaires.</p></div>
      <div class="card"><div class="kicker">CADRE FINANCIER DAF — ÉLIGIBILITÉ OETH</div><p style="font-size:7.9pt;color:#0B192C;line-height:1.48;">${esc(B.oeth_statement)}</p></div>
    </div>
    <div class="callout-legal" style="margin-bottom:5mm;font-size:7.9pt;"><strong>Conformité RGPD &amp; déontologie :</strong> les données anonymisées restent la propriété exclusive de <strong>${esc(A.meta.client)}</strong>. Démarche 100 % organisationnelle, non clinique.</div>
    <div class="card-dark" style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:6mm;">
      <div><div style="font-size:7.2pt;font-weight:800;letter-spacing:0.14em;color:#E2BA6E;margin-bottom:1.2mm;">VOTRE INTERLOCUTEUR DIRECT</div><div style="font-size:12pt;font-weight:800;color:#FFF;">${B.founder} — ${B.brand}</div><div style="font-size:8pt;color:#CBD5E1;margin-top:1mm;">${B.city} · SIREN ${B.siren}</div></div>
      <div style="text-align:right;border-left:1px solid rgba(255,255,255,0.2);padding-left:5mm;flex-shrink:0;"><div style="font-size:10.5pt;font-weight:800;color:#FFF;">${B.phone}</div><div style="font-size:8pt;color:#E2BA6E;margin-top:0.8mm;">${B.email}</div><div style="font-size:8pt;color:#6EE7B7;font-weight:700;margin-top:0.8mm;">https://${B.website}</div></div>
    </div>
    ${ftr(14)}
  </section>
  `;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<title>Rapport Diagnostic RPS (14 pages) — ${esc(A.meta.client)}</title>
<style>
${RPS_REPORT_CSS}
@media screen {
  html, body { width: 100% !important; background: #E9E7E0 !important; margin: 0; padding: 14px 0 40px; }
  .preview-stack { display: flex; flex-direction: column; align-items: center; gap: 18px; }
  .preview-stack .page { box-shadow: 0 10px 28px rgba(11, 25, 44, 0.22); }
}
@media print {
  html, body { width: 210mm !important; background: #FFFFFF !important; margin: 0 !important; padding: 0 !important; }
  .preview-stack { display: block !important; gap: 0 !important; }
  .preview-stack .page { box-shadow: none !important; margin: 0 !important; }
}
</style>
</head>
<body>
  <div class="preview-stack">${pagesHtml}</div>
</body>
</html>`;
}
