/**
 * Données sourcées de l'Observatoire Cognitif & Santé au Travail — Briser les Frontières.
 * Toutes les données de constat sont strictement issues de sources publiques vérifiées (2024–2026).
 * Les données de pondération Grille Score 24 (FIG. 05) et d'objectifs cibles (FIG. 06 onglet 2)
 * sont explicitement identifiées comme modèles méthodologiques de pilotage (hors statistiques clients).
 */

export interface HeroKpi {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  source: string;
  tone: "navy" | "brick" | "copper" | "emerald";
}

export const OBSERVATOIRE_KPIS: HeroKpi[] = [
  {
    id: "absenteisme",
    value: "4,3 %",
    label: "Taux d'absentéisme privé en France",
    sublabel: "+25,5 % depuis 2019",
    source: "Malakoff Humanis 2026",
    tone: "navy",
  },
  {
    id: "arrets-psy",
    value: "37,8 %",
    label: "Part des troubles psychologiques dans les arrêts > 30 jours",
    sublabel: "1re cause devant les TMS",
    source: "Malakoff Humanis 2026",
    tone: "brick",
  },
  {
    id: "detresse",
    value: "50 %",
    label: "Salariés français en détresse psychologique déclarée",
    sublabel: "Dont 16 % en détresse élevée",
    source: "Empreinte Humaine / Ipsos BVA (mai 2026)",
    tone: "copper",
  },
  {
    id: "attention",
    value: "47 s",
    label: "Durée moyenne d'attention continue sur un écran",
    sublabel: "Médiane 40 s · 23 min 15 s de reconcentration",
    source: "Pr Gloria Mark, UC Irvine",
    tone: "emerald",
  },
];

// ── FIG. 01 : Matrice Waffle 10×10 ───────────────────────────────────────────
export interface WaffleScenario {
  id: string;
  shortLabel: string;
  percent: number;
  title: string;
  description: string;
  source: string;
  color: string;
}

export const FIG01_WAFFLE_DATA: WaffleScenario[] = [
  {
    id: "salaries",
    shortLabel: "Salariés arrêtés (32 %)",
    percent: 32,
    title: "Salariés du secteur privé ayant eu au moins un arrêt",
    description:
      "32 % des salariés du secteur privé en France ont eu au moins un arrêt de travail prescrit en 2025.",
    source: "Baromètre Absentéisme Malakoff Humanis 2026",
    color: "#0B192C",
  },
  {
    id: "managers",
    shortLabel: "Managers arrêtés (53 %)",
    percent: 53,
    title: "Managers déclarant au moins un arrêt de travail",
    description:
      "53 % des managers déclarent au moins un arrêt en 2025 — une surexposition nette liée à la pression hybride et aux arbitrages continus.",
    source: "Baromètre Absentéisme Malakoff Humanis 2026",
    color: "#B88A65",
  },
  {
    id: "cadres",
    shortLabel: "Cadres interrompus (73 %)",
    percent: 73,
    title: "Cadres interrompus par des tâches imprévues",
    description:
      "73 % des cadres déclarent devoir interrompre fréquemment une tâche en cours pour répondre à des sollicitations imprévues.",
    source: "DARES — Enquête Conditions de travail",
    color: "#0F5C45",
  },
  {
    id: "tabou",
    shortLabel: "Tabou psy France (65 %)",
    percent: 65,
    title: "Salariés ayant déjà caché ou minimisé leur état psychologique",
    description:
      "65 % des salariés français déclarent avoir déjà caché ou minimisé leur état psychologique dans le cadre professionnel.",
    source: "Empreinte Humaine / Ipsos BVA, Baromètre T17 (déc. 2026)",
    color: "#D94826",
  },
];

// ── FIG. 02 : Répartition état psychologique (mai 2026) ──────────────────────
export interface MentalStateBar {
  id: string;
  label: string;
  percent: number;
  detail: string;
  color: string;
  textColor: string;
}

export const FIG02_MENTAL_BARS: MentalStateBar[] = [
  {
    id: "sans-detresse",
    label: "Sans détresse psychologique déclarée",
    percent: 50,
    detail: "Équilibre psychologique préservé au moment de l'enquête",
    color: "#0B192C",
    textColor: "#FFFFFF",
  },
  {
    id: "moderee",
    label: "Détresse psychologique modérée",
    percent: 34,
    detail: "Signaux d'usure attentionnelle, tension et fatigue récurrente",
    color: "#B88A65",
    textColor: "#FFFFFF",
  },
  {
    id: "elevee",
    label: "Détresse psychologique élevée",
    percent: 16,
    detail: "Risque aigu de décompensation ou d'arrêt de longue durée",
    color: "#D94826",
    textColor: "#FFFFFF",
  },
];

export const FIG02_META = {
  source: "Empreinte Humaine & Ipsos BVA, mai 2026 (n = 2 000 salariés, France)",
  complement:
    "En février-mars 2025, 31 % des salariés présentaient un risque de burn-out, dont 10 % un risque sévère (Empreinte Humaine / OpinionWay).",
};

// ── FIG. 03 : Trajectoire attention + frise 6 jalons ─────────────────────────
export interface AttentionPoint {
  period: string;
  seconds: number;
  label: string;
  note: string;
}

export const FIG03_ATTENTION_CURVE: AttentionPoint[] = [
  { period: "2004", seconds: 150, label: "150 s (2 min 30)", note: "Premières mesures terrain sur écrans (UC Irvine)" },
  { period: "2012", seconds: 75, label: "75 s (1 min 15)", note: "Généralisation messageries & notifications" },
  { period: "2023–2026", seconds: 47, label: "47 s (médiane 40 s)", note: "Fragmentation continue des tâches numériques" },
];

export interface TimelineMilestone {
  id: string;
  year: string;
  author: string;
  title: string;
  summary: string;
  implication: string;
}

export const FIG03_MILESTONES: TimelineMilestone[] = [
  {
    id: "zeigarnik",
    year: "1927",
    author: "Bluma Zeigarnik",
    title: "Effet Zeigarnik — Les boucles ouvertes",
    summary:
      "Les tâches inachevées ou interrompues restent actives en mémoire de travail et alimentent les ruminations mentales (en 2026, 18 % des salariés français se réveillent la nuit en pensant au travail).",
    implication: "Levier terrain : clôturer, arbitrer et externaliser les priorités hors de la mémoire de travail.",
  },
  {
    id: "sweller",
    year: "1988",
    author: "John Sweller",
    title: "Théorie de la charge cognitive",
    summary:
      "La charge extrinsèque parasite (outils flous, interruptions, procédures redondantes) sature la bande passante de la mémoire de travail au détriment de l'analyse et de la décision.",
    implication: "Levier terrain : éliminer les frictions matérielles et numériques avant d'ajouter de nouvelles procédures.",
  },
  {
    id: "kaplan",
    year: "1989",
    author: "R. & S. Kaplan",
    title: "Attention Restoration Theory (ART)",
    summary:
      "L'attention dirigée mobilisée dans le travail complexe est une ressource biologique épuisable qui nécessite de véritables coupures non numériques pour se régénérer.",
    implication: "Levier terrain : rééquilibrer les rythmes opérationnels et sanctuariser des temps de récupération réelle.",
  },
  {
    id: "leroy",
    year: "2009",
    author: "Sophie Leroy",
    title: "Résidu attentionnel (Attention Residue)",
    summary:
      "Passer d'une tâche A à une tâche B laisse une part significative de l'attention bloquée sur la tâche précédente, réduisant la qualité décisionnelle sur la nouvelle tâche.",
    implication: "Levier terrain : regrouper les sollicitations (messageries, validations) au lieu du multitâche permanent.",
  },
  {
    id: "ameli",
    year: "2020–2024",
    author: "Assurance Maladie",
    title: "Affections psychiques liées au travail (+115 %)",
    summary:
      "Les affections psychiques reconnues en lien avec le travail passent de 840 à 1 805 cas annuels entre 2020 et 2024 (+115 % en 4 ans ; 73 % de troubles dépressifs).",
    implication: "Enjeu employeur : la prévention primaire organisationnelle devient un axe central du DUERP.",
  },
  {
    id: "oeth-2025",
    year: "2025–2026",
    author: "Cadre OETH & Absentéisme",
    title: "Fin de l'écrêtement OETH & 1re cause d'arrêts longs",
    summary:
      "Suppression définitive de l'écrêtement OETH au 1er janvier 2025 (SMIC horaire brut 12,51 € au 1er déc. 2026) ; les troubles psychologiques deviennent la 1re cause des arrêts > 30 jours (37,8 %).",
    implication: "Levier DAF / DRH : coupler prévention opérationnelle DUERP et éligibilité OETH 30 % HT (art. D5212-22).",
  },
];

// ── FIG. 04 : Europe & Barres empilées 100 % ─────────────────────────────────
export interface EuropeCountryRow {
  country: string;
  meansToWorkWell: number;
  disappointedByWork: number;
  highlight?: boolean;
}

export const FIG04_STACKED_ABSENCE = {
  longStaysShareCount: 9.4,
  longStaysShareDays: 63.8,
  psyShareOver30d: 37.8,
  otherShareOver30d: 62.2,
  source: "Baromètre Absentéisme Malakoff Humanis 2026",
};

export const FIG04_EUROPE_DATA: EuropeCountryRow[] = [
  { country: "France", meansToWorkWell: 68, disappointedByWork: 40, highlight: true },
  { country: "Allemagne", meansToWorkWell: 83, disappointedByWork: 34 },
  { country: "Danemark", meansToWorkWell: 81, disappointedByWork: 31 },
  { country: "Espagne", meansToWorkWell: 73, disappointedByWork: 38 },
  { country: "Royaume-Uni", meansToWorkWell: 76, disappointedByWork: 42 },
];

export const FIG04_EUROPE_SOURCE =
  "Baromètre T17 Empreinte Humaine / Ipsos BVA, décembre 2026 (n = 6 000 salariés, 5 pays européens)";

// ── FIG. 05 : Heatmap Méthode C.O.M.E.S. / Grille Score 24 ──────────────────
export type ComesColKey = "C" | "O" | "M" | "E" | "S";

export interface ComesColumn {
  key: ComesColKey;
  code: string;
  label: string;
}

export const FIG05_COLUMNS: ComesColumn[] = [
  { key: "C", code: "C", label: "C · Clarifier" },
  { key: "O", code: "O", label: "O · Organiser" },
  { key: "M", code: "M", label: "M · Maîtriser" },
  { key: "E", code: "É", label: "É · Énergiser" },
  { key: "S", code: "S", label: "S · Stabiliser" },
];

export interface HeatmapRow {
  id: string;
  friction: string;
  scores: Record<ComesColKey, number>;
}

export const FIG05_HEATMAP_ROWS: HeatmapRow[] = [
  {
    id: "interruptions",
    friction: "Interruptions & tâches imprévues",
    scores: { C: 85, O: 70, M: 95, E: 40, S: 75 },
  },
  {
    id: "boucles",
    friction: "Boucles ouvertes & priorités floues",
    scores: { C: 95, O: 85, M: 60, E: 35, S: 70 },
  },
  {
    id: "messageries",
    friction: "Messageries, notifications & réunions",
    scores: { C: 65, O: 80, M: 95, E: 55, S: 80 },
  },
  {
    id: "teletravail",
    friction: "Télétravail hybride & porosité pro/perso",
    scores: { C: 60, O: 90, M: 75, E: 85, S: 75 },
  },
  {
    id: "fatigue-cadres",
    friction: "Fatigue décisionnelle des cadres",
    scores: { C: 80, O: 65, M: 85, E: 90, S: 70 },
  },
  {
    id: "duerp",
    friction: "Traçabilité DUERP & autonomie d'équipe",
    scores: { C: 75, O: 70, M: 55, E: 40, S: 95 },
  },
];

// ── FIG. 06 : Dumbbell Avant / Après (2 onglets) ─────────────────────────────
export interface DumbbellItem {
  id: string;
  label: string;
  start: number;
  end: number;
  unit: "%" | "pts";
  deltaLabel: string;
  direction: "worse" | "better" | "target";
  source: string;
}

export const FIG06_PUBLIC_TRENDS: DumbbellItem[] = [
  {
    id: "detresse-22-26",
    label: "Détresse psychologique salariés (2022 → 2026)",
    start: 41,
    end: 50,
    unit: "%",
    deltaLabel: "+9 pp",
    direction: "worse",
    source: "Empreinte Humaine",
  },
  {
    id: "emotions-16-24",
    label: "Cacher ses émotions au travail (2016 → 2024)",
    start: 25,
    end: 27,
    unit: "%",
    deltaLabel: "+2 pp",
    direction: "worse",
    source: "DARES",
  },
  {
    id: "arrets-psy-20-25",
    label: "Troubles psy dans arrêts > 30 j (2020 → 2025)",
    start: 30.2,
    end: 37.8,
    unit: "%",
    deltaLabel: "+7,6 pp (+25 % rel.)",
    direction: "worse",
    source: "Malakoff Humanis",
  },
  {
    id: "autonomie-16-24",
    label: "Manque d'autonomie ≥ 2 facteurs (2016 → 2024)",
    start: 44,
    end: 41,
    unit: "%",
    deltaLabel: "−3 pp",
    direction: "better",
    source: "DARES",
  },
  {
    id: "aide-hier-16-24",
    label: "Absence d'aide hiérarchique (2016 → 2024)",
    start: 28,
    end: 26,
    unit: "%",
    deltaLabel: "−2 pp",
    direction: "better",
    source: "DARES",
  },
];

export const FIG06_COMES_TARGETS: DumbbellItem[] = [
  {
    id: "comes-c",
    label: "Clarté des priorités & clôture des boucles (C)",
    start: 35,
    end: 80,
    unit: "pts",
    deltaLabel: "+45 pts",
    direction: "target",
    source: "Modèle de pilotage Grille Score 24 (cible J0 → J+90)",
  },
  {
    id: "comes-o",
    label: "Structuration des flux & plages de concentration (O)",
    start: 30,
    end: 78,
    unit: "pts",
    deltaLabel: "+48 pts",
    direction: "target",
    source: "Modèle de pilotage Grille Score 24 (cible J0 → J+90)",
  },
  {
    id: "comes-m",
    label: "Hygiène numérique, réunions & urgences (M)",
    start: 28,
    end: 75,
    unit: "pts",
    deltaLabel: "+47 pts",
    direction: "target",
    source: "Modèle de pilotage Grille Score 24 (cible J0 → J+90)",
  },
  {
    id: "comes-e",
    label: "Récupération & régulation de la fatigue (É)",
    start: 40,
    end: 78,
    unit: "pts",
    deltaLabel: "+38 pts",
    direction: "target",
    source: "Modèle de pilotage Grille Score 24 (cible J0 → J+90)",
  },
  {
    id: "comes-s",
    label: "Autonomie collective & suivi DUERP (S)",
    start: 25,
    end: 82,
    unit: "pts",
    deltaLabel: "+57 pts",
    direction: "target",
    source: "Modèle de pilotage Grille Score 24 (cible J0 → J+90)",
  },
];
