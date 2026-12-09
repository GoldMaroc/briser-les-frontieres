import {
  CLAUSE_PERIMETRE_BLF,
  cleanSiret,
  isValidSiret,
  slugifyFilename,
  type PapripactAction,
  type PapripactDossier,
  type PilierComes,
  type FacteurGollac,
} from "./papripactTypes";

export type RapportLifecycle = "Brouillon" | "Prêt à remettre" | "Validé / Remis" | "Archivé";
export type TypeMesureScore24 = "Initial" | "Intermediaire" | "Final_6_mois";
export type ChantierStatut = "À lancer" | "En cours" | "Validé" | "Bloqué";
export type AtelierActionStatut = "À faire" | "En cours" | "Fait";

export const RAPPORT_LIFECYCLES: RapportLifecycle[] = [
  "Brouillon",
  "Prêt à remettre",
  "Validé / Remis",
  "Archivé",
];

export const CHANTIER_STATUTS: ChantierStatut[] = [
  "À lancer",
  "En cours",
  "Validé",
  "Bloqué",
];

export const VOLET_HORS_CHAMP_OPTIONS = [
  "Aucun besoin d'orientation externe exprimé au terme des séances.",
  "Conformément au périmètre non médical de BLF, les coordonnées d'un psychologue externe et du SPSTI ont été communiquées au salarié à sa demande, sans autre précision.",
] as const;

export type VoletHorsChampOption = (typeof VOLET_HORS_CHAMP_OPTIONS)[number];

export const CLAUSE_CONFIDENTIALITE_ATELIER =
  "Ce compte-rendu consigne exclusivement les décisions organisationnelles collectives. Aucun propos nominatif ni situation personnelle n'y figure.";

export const SCORE24_AXES_META = [
  { key: "axe_1_intensite_temps", constatKey: "constat_axe_1", label: "Intensité & temps de travail", gollac: "Intensité et temps de travail" as FacteurGollac },
  { key: "axe_2_exigences_emotionnelles", constatKey: "constat_axe_2", label: "Exigences émotionnelles", gollac: "Exigences émotionnelles" as FacteurGollac },
  { key: "axe_3_autonomie_marges", constatKey: "constat_axe_3", label: "Autonomie & marges de manœuvre", gollac: "Manque d'autonomie" as FacteurGollac },
  { key: "axe_4_rapports_sociaux", constatKey: "constat_axe_4", label: "Rapports sociaux & management", gollac: "Rapports sociaux dégradés" as FacteurGollac },
  { key: "axe_5_conflits_valeurs", constatKey: "constat_axe_5", label: "Conflits de valeurs / Clarté des rôles", gollac: "Conflits de valeurs" as FacteurGollac },
  { key: "axe_6_securite_stabilite", constatKey: "constat_axe_6", label: "Sécurité & stabilité des règles", gollac: "Insécurité de la situation de travail" as FacteurGollac },
] as const;

export interface BlfEntreprise {
  id: string;
  papripact_dossier_id: string; // Liaison directe 1-to-1 avec papripact_dossiers
  raison_sociale: string;
  siret: string;
  etablissement_site: string;
  effectif_moyen_annuel: number;
  exercice_annee: number;
  duerp_version: string;
  duerp_date_maj: string;
  employeur_nom: string;
  employeur_fonction: string;
  pilote_nom: string;
  pilote_fonction: string;
  intervenants_associes: string;
  created_at: string;
  updated_at: string;
}

// MODULE 1 — Diagnostic Flash Grille Score 24
export interface DiagnosticPreconisation {
  id: string;
  priorite: "P1 - Immédiate" | "P2 - Court terme" | "P3 - Consolidation";
  axe_gollac_cible: FacteurGollac;
  pilier_comes_associe: PilierComes;
  preconisation_texte: string;
}

export interface BlfDiagnosticScore24 {
  id: string;
  reference: string; // BLF-DIAG-2027-001
  statut: RapportLifecycle;
  type_mesure: TypeMesureScore24;
  unite_travail_auditee: string;
  effectif_unite: number;
  dates_intervention: string;
  nb_repondants_questionnaire: number;
  nb_entretiens_realises: number;
  nb_arrets_courts_ref: number;
  nb_arrets_longs_ref: number;
  axe_1_intensite_temps: number;
  constat_axe_1: string;
  axe_2_exigences_emotionnelles: number;
  constat_axe_2: string;
  axe_3_autonomie_marges: number;
  constat_axe_3: string;
  axe_4_rapports_sociaux: number;
  constat_axe_4: string;
  axe_5_conflits_valeurs: number;
  constat_axe_5: string;
  axe_6_securite_stabilite: number;
  constat_axe_6: string;
  preconisations: DiagnosticPreconisation[];
  synthese_executive: string;
  notes_internes: string; // STRICTEMENT EXCLU DE TOUS LES EXPORTS CLIENT
  created_at: string;
  updated_at: string;
}

// MODULE 2 — Note d'intégration DUERP / PAPRIPACT (Volet RPS)
export interface BlfNoteDuerpPapripact {
  reference: string; // BLF-NOTE-2027-001
  statut: RapportLifecycle;
  selected_action_ids: string[]; // IDs d'actions du PAPRIPACT sélectionnées (vide = auto RPS)
  points_vigilance_cse: string;
  recommandations_integration_duerp: string;
  notes_internes: string; // EXCLU
  updated_at: string;
}

// MODULE 3 — Feuille de Route Opérationnelle C.O.M.E.S. (90 jours)
export interface BlfFeuilleRouteChantier {
  id: string;
  pilier_comes: PilierComes;
  intitule_chantier: string;
  livrable_produit: string;
  pilote_client: string;
  semaine_echeance: string; // ex. "S4 — Février"
  semaine_num: number; // 1 à 12 pour la frise chronologique
  critere_validation: string;
  statut: ChantierStatut;
  lien_action_papripact_id: string;
}

export interface BlfCopilJalon {
  jalon: "J+30" | "J+60" | "J+90";
  date_prevue: string;
  participants: string;
  objectif: string;
}

export interface BlfFeuilleRouteComes {
  id: string;
  reference: string; // BLF-COMES-2027-001
  statut: RapportLifecycle;
  date_debut: string;
  date_fin: string;
  score24_initial: number;
  score24_cible: number;
  objectif_absenteisme: string;
  copils: BlfCopilJalon[];
  chantiers: BlfFeuilleRouteChantier[];
  notes_internes: string; // EXCLU
  created_at: string;
  updated_at: string;
}

// MODULE 4 — Compte-Rendu d'Atelier Collectif
export interface BlfAtelierIrritant {
  id: string;
  titre_irritant: string;
  constat_factuel: string;
}

export interface BlfAtelierRegle {
  id: string;
  date_effet: string;
  regle_actee: string;
  perimetre_application: string;
}

export interface BlfAtelierAction {
  id: string;
  action: string;
  responsable: string;
  echeance: string;
  statut: AtelierActionStatut;
}

export interface BlfCompteRenduAtelier {
  id: string;
  reference: string; // BLF-ATEL-2027-001
  statut: RapportLifecycle;
  numero_atelier: string;
  titre_atelier: string;
  piliers_comes_travailles: PilierComes[];
  date_atelier: string;
  horaire_debut: string;
  horaire_fin: string;
  animateur: string;
  nb_participants_attendus: number;
  nb_participants_presents: number;
  fonctions_representees: string;
  irritants: BlfAtelierIrritant[];
  regles_actees: BlfAtelierRegle[];
  actions_inter_ateliers: BlfAtelierAction[];
  date_prochain_atelier: string;
  notes_internes: string; // EXCLU
  created_at: string;
  updated_at: string;
}

// MODULE 5 — Synthèse d'Accompagnement Individuel Salarié (SOUS VERROU RGPD/DÉONTOLOGIQUE)
export interface BlfSeanceIndividuelle {
  id: string;
  date: string;
  duree_min: number;
  present: boolean;
}

export interface BlfAccompagnementIndividuel {
  id: string;
  reference: string; // BLF-INDIV-2027-001
  statut: RapportLifecycle;
  salarie_nom_prenom: string;
  poste_fonction: string;
  cadre_intervention: string;
  liste_seances: BlfSeanceIndividuelle[];
  // ZONE A — STRICTEMENT PRIVÉE (JAMAIS EXPORTÉE DANS AUCUN FORMAT)
  notes_seances_privees: string;
  // ZONE B — RESTITUTION VALIDÉE EXPORTABLE RH
  leviers_mis_en_place_salarie: string[];
  ajustements_poste_recommandes_employeur: string[];
  volet_hors_champ_organisationnel: VoletHorsChampOption;
  // VERROU DE VALIDATION OBLIGATOIRE
  valide_par_salarie: boolean;
  date_validation_salarie: string;
  date_remise_rh: string;
  created_at: string;
  updated_at: string;
}

// MODULE 6 — Bilan de Clôture & Mesure d'Impact (+6 mois)
export interface BlfIndicateurPerso {
  id: string;
  libelle: string;
  avant: string;
  apres: string;
  commentaire: string;
}

export interface BlfBilanImpact {
  id: string;
  reference: string; // BLF-BILAN-2027-001
  statut: RapportLifecycle;
  diagnostic_initial_id: string;
  diagnostic_final_id: string;
  arrets_courts_avant: number;
  arrets_courts_apres: number;
  arrets_longs_avant: number;
  arrets_longs_apres: number;
  taux_tenue_rituels_pct: number;
  indicateurs_personnalises: BlfIndicateurPerso[];
  points_vigilance_derive: string;
  recommandations_n_plus_1: string;
  synthese_cloture: string;
  notes_internes: string; // EXCLU
  created_at: string;
  updated_at: string;
}

// DOSSIER MISSION COMPLET (HUB CLIENT)
export interface BlfMissionDossier {
  id: string;
  entreprise: BlfEntreprise;
  diagnostics: BlfDiagnosticScore24[];
  note_duerp: BlfNoteDuerpPapripact;
  feuille_route: BlfFeuilleRouteComes;
  ateliers: BlfCompteRenduAtelier[];
  accompagnements: BlfAccompagnementIndividuel[];
  bilan_impact: BlfBilanImpact;
  version: number;
  created_at: string;
  updated_at: string;
}

// ==============================================================================
// CALCULS AUTOMATIQUES TEMPS RÉEL (SCORE 24, PARTICIPATION, DELTA, ASSIDUITÉ)
// ==============================================================================
export function score24AxisLevel(score: number): {
  label: "Critique" | "Fragile" | "Stabilisé" | "Maîtrisé";
  color: string;
  bg: string;
  fg: string;
} {
  const s = Math.max(0, Math.min(4, Math.round(Number(score) || 0)));
  if (s <= 1) return { label: "Critique", color: "#DC2626", bg: "#FEE2E2", fg: "#991B1B" };
  if (s === 2) return { label: "Fragile", color: "#EA580C", bg: "#FFEDD5", fg: "#9A3412" };
  if (s === 3) return { label: "Stabilisé", color: "#0284C7", bg: "#E0F2FE", fg: "#075985" };
  return { label: "Maîtrisé", color: "#15803D", bg: "#DCFCE7", fg: "#166534" };
}

export function score24GlobalZone(total: number): {
  label: string;
  bg: string;
  fg: string;
} {
  if (total <= 8) return { label: "Zone critique", bg: "#FEE2E2", fg: "#991B1B" };
  if (total <= 13) return { label: "Zone d'alerte organisationnelle", bg: "#FFEDD5", fg: "#9A3412" };
  if (total <= 18) return { label: "Zone de consolidation", bg: "#E0F2FE", fg: "#075985" };
  return { label: "Zone maîtrisée", bg: "#DCFCE7", fg: "#166534" };
}

export function computeDiagnosticMetrics(d: BlfDiagnosticScore24) {
  const scores = [
    Number(d.axe_1_intensite_temps) || 0,
    Number(d.axe_2_exigences_emotionnelles) || 0,
    Number(d.axe_3_autonomie_marges) || 0,
    Number(d.axe_4_rapports_sociaux) || 0,
    Number(d.axe_5_conflits_valeurs) || 0,
    Number(d.axe_6_securite_stabilite) || 0,
  ].map((v) => Math.max(0, Math.min(4, v)));

  const scoreTotal = scores.reduce((a, b) => a + b, 0);
  const pourcentageMaitrise = Math.round((scoreTotal / 24) * 100);
  const tauxParticipation =
    Number(d.effectif_unite) > 0
      ? Math.min(100, Math.round(((Number(d.nb_repondants_questionnaire) || 0) / Number(d.effectif_unite)) * 100))
      : 0;
  const zone = score24GlobalZone(scoreTotal);
  const axes = SCORE24_AXES_META.map((m, i) => ({
    ...m,
    score: scores[i],
    constat: String(d[m.constatKey] || ""),
    level: score24AxisLevel(scores[i]),
  }));
  return { scoreTotal, pourcentageMaitrise, tauxParticipation, zone, axes };
}

export function computeFeuilleRouteMetrics(fr: BlfFeuilleRouteComes) {
  const total = fr.chantiers.length;
  const valides = fr.chantiers.filter((c) => c.statut === "Validé").length;
  const enCours = fr.chantiers.filter((c) => c.statut === "En cours").length;
  const bloques = fr.chantiers.filter((c) => c.statut === "Bloqué").length;
  const avancementPct = total > 0 ? Math.round((valides / total) * 100) : 0;
  return { total, valides, enCours, bloques, avancementPct };
}

export function computeAssiduiteIndividuelle(acc: BlfAccompagnementIndividuel): number {
  const list = acc.liste_seances || [];
  if (list.length === 0) return 0;
  const presents = list.filter((s) => s.present).length;
  return Math.round((presents / list.length) * 100);
}

export function computePctEvolution(avant: number, apres: number): number | null {
  const a = Number(avant) || 0;
  const b = Number(apres) || 0;
  if (a === 0) return b === 0 ? 0 : null;
  return Math.round(((b - a) / a) * 1000) / 10;
}

export function computeBilanImpactMetrics(
  mission: BlfMissionDossier,
  linkedPapripact?: PapripactDossier | null
) {
  const b = mission.bilan_impact;
  const diagInit =
    mission.diagnostics.find((d) => d.id === b.diagnostic_initial_id) ||
    mission.diagnostics.find((d) => d.type_mesure === "Initial") ||
    mission.diagnostics[0] ||
    null;
  const diagFinal =
    mission.diagnostics.find((d) => d.id === b.diagnostic_final_id) ||
    mission.diagnostics.find((d) => d.type_mesure === "Final_6_mois") ||
    null;

  const initM = diagInit ? computeDiagnosticMetrics(diagInit) : null;
  const finalM = diagFinal ? computeDiagnosticMetrics(diagFinal) : null;

  const axesDelta = SCORE24_AXES_META.map((m, idx) => {
    const sInit = initM ? initM.axes[idx].score : 0;
    const sFin = finalM ? finalM.axes[idx].score : 0;
    return {
      label: m.label,
      initial: sInit,
      final: sFin,
      delta: sFin - sInit,
      finalLevel: score24AxisLevel(sFin),
    };
  });

  const scoreInitial = initM ? initM.scoreTotal : 0;
  const scoreFinal = finalM ? finalM.scoreTotal : 0;
  const deltaTotal = finalM && initM ? scoreFinal - scoreInitial : 0;
  const scoreCible = Number(mission.feuille_route?.score24_cible) || 0;
  const cibleAtteinte = finalM !== null && scoreCible > 0 && scoreFinal >= scoreCible;

  // Actions PAPRIPACT (volet BLF/RPS ou toutes)
  const allPapActions = linkedPapripact?.actions || [];
  const blfActions = allPapActions.filter(
    (a) =>
      a.categorie_risque === "RPS / Organisationnel" ||
      a.origine_demande === "Diagnostic BLF" ||
      (mission.note_duerp?.selected_action_ids || []).includes(a.id)
  );
  const scopeActions = blfActions.length > 0 ? blfActions : allPapActions;
  const actionsPrevuesBlf = scopeActions.length;
  const actionsRealiseesBlf = scopeActions.filter((a) => a.statut_action === "Fait").length;
  const tauxExecutionPapPct =
    actionsPrevuesBlf > 0 ? Math.round((actionsRealiseesBlf / actionsPrevuesBlf) * 100) : 0;
  const budgetPrevuHt = scopeActions.reduce((s, a) => s + (Number(a.cout_estime_ht) || 0), 0);
  const budgetRealiseHt = scopeActions.reduce((s, a) => s + (Number(a.cout_realise_ht) || 0), 0);
  const ecartBudgetaireHt = budgetPrevuHt - budgetRealiseHt;

  const evolArretsCourtsPct = computePctEvolution(b.arrets_courts_avant, b.arrets_courts_apres);
  const evolArretsLongsPct = computePctEvolution(b.arrets_longs_avant, b.arrets_longs_apres);

  return {
    diagInit,
    diagFinal,
    axesDelta,
    scoreInitial,
    scoreFinal,
    deltaTotal,
    scoreCible,
    cibleAtteinte,
    actionsPrevuesBlf,
    actionsRealiseesBlf,
    tauxExecutionPapPct,
    budgetPrevuHt,
    budgetRealiseHt,
    ecartBudgetaireHt,
    evolArretsCourtsPct,
    evolArretsLongsPct,
  };
}

export function buildMissionExportFilename(
  typeRapport: string,
  raisonSociale: string,
  annee: number,
  ext: "pdf" | "xlsx" | "csv" | "xml"
): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `BLF_${slugifyFilename(typeRapport)}_${slugifyFilename(raisonSociale)}_${annee}_${ymd}.${ext}`;
}

export function getSelectedNotePapripactActions(
  mission: BlfMissionDossier,
  papripact?: PapripactDossier | null
): PapripactAction[] {
  const all = papripact?.actions || [];
  const selected = mission.note_duerp?.selected_action_ids || [];
  if (selected.length > 0) {
    return all.filter((a) => selected.includes(a.id));
  }
  return all.filter(
    (a) => a.categorie_risque === "RPS / Organisationnel" || a.origine_demande === "Diagnostic BLF"
  );
}

// ==============================================================================
// CRÉATION VIERGE & DOSSIER DE DÉMONSTRATION COMPLET (6 RAPPORTS)
// ==============================================================================
export function createEmptyDiagnostic(
  year: number,
  seq = 1,
  type: TypeMesureScore24 = "Initial"
): BlfDiagnosticScore24 {
  const now = new Date().toISOString();
  return {
    id: `diag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    reference: `BLF-DIAG-${year}-${String(seq).padStart(3, "0")}`,
    statut: "Brouillon",
    type_mesure: type,
    unite_travail_auditee: "",
    effectif_unite: 15,
    dates_intervention: "",
    nb_repondants_questionnaire: 0,
    nb_entretiens_realises: 0,
    nb_arrets_courts_ref: 0,
    nb_arrets_longs_ref: 0,
    axe_1_intensite_temps: 2,
    constat_axe_1: "",
    axe_2_exigences_emotionnelles: 2,
    constat_axe_2: "",
    axe_3_autonomie_marges: 2,
    constat_axe_3: "",
    axe_4_rapports_sociaux: 2,
    constat_axe_4: "",
    axe_5_conflits_valeurs: 2,
    constat_axe_5: "",
    axe_6_securite_stabilite: 2,
    constat_axe_6: "",
    preconisations: [],
    synthese_executive: "",
    notes_internes: "",
    created_at: now,
    updated_at: now,
  };
}

export function createEmptyAtelier(year: number, seq = 1): BlfCompteRenduAtelier {
  const now = new Date().toISOString();
  return {
    id: `atel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    reference: `BLF-ATEL-${year}-${String(seq).padStart(3, "0")}`,
    statut: "Brouillon",
    numero_atelier: `Atelier n° ${seq}`,
    titre_atelier: "",
    piliers_comes_travailles: ["O - Organiser"],
    date_atelier: now.split("T")[0],
    horaire_debut: "09:00",
    horaire_fin: "11:00",
    animateur: "Mounir Byar — Briser les Frontières (BLF)",
    nb_participants_attendus: 8,
    nb_participants_presents: 8,
    fonctions_representees: "",
    irritants: [],
    regles_actees: [],
    actions_inter_ateliers: [],
    date_prochain_atelier: "",
    notes_internes: "",
    created_at: now,
    updated_at: now,
  };
}

export function createEmptyAccompagnement(year: number, seq = 1): BlfAccompagnementIndividuel {
  const now = new Date().toISOString();
  return {
    id: `ind-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    reference: `BLF-INDIV-${year}-${String(seq).padStart(3, "0")}`,
    statut: "Brouillon",
    salarie_nom_prenom: "",
    poste_fonction: "",
    cadre_intervention: "Sécurisation de la charge de travail / Reprise après arrêt long — Méthode C.O.M.E.S.",
    liste_seances: [{ id: `s-${Date.now()}`, date: now.split("T")[0], duree_min: 60, present: true }],
    notes_seances_privees: "",
    leviers_mis_en_place_salarie: [],
    ajustements_poste_recommandes_employeur: [],
    volet_hors_champ_organisationnel: VOLET_HORS_CHAMP_OPTIONS[0],
    valide_par_salarie: false,
    date_validation_salarie: "",
    date_remise_rh: "",
    created_at: now,
    updated_at: now,
  };
}

export function createEmptyMission(seq = 1, prefill?: Partial<BlfEntreprise>): BlfMissionDossier {
  const now = new Date().toISOString();
  const year = prefill?.exercice_annee || new Date().getFullYear() + 1;
  const entId = `ent-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const d0 = createEmptyDiagnostic(year, 1, "Initial");
  const startDate = now.split("T")[0];
  const endDate = new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0];

  return {
    id: `mis-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    entreprise: {
      id: entId,
      papripact_dossier_id: prefill?.papripact_dossier_id || "",
      raison_sociale: prefill?.raison_sociale || "Nouvelle Entreprise Cliente",
      siret: prefill?.siret || "",
      etablissement_site: prefill?.etablissement_site || "",
      effectif_moyen_annuel: prefill?.effectif_moyen_annuel ?? 50,
      exercice_annee: year,
      duerp_version: prefill?.duerp_version || "Version 1.0",
      duerp_date_maj: prefill?.duerp_date_maj || startDate,
      employeur_nom: prefill?.employeur_nom || "",
      employeur_fonction: prefill?.employeur_fonction || "Directeur Général",
      pilote_nom: prefill?.pilote_nom || "",
      pilote_fonction: prefill?.pilote_fonction || "Responsable RH",
      intervenants_associes:
        prefill?.intervenants_associes ||
        "SPSTI (Médecin du travail), Briser les Frontières (Conseil organisationnel RPS)",
      created_at: now,
      updated_at: now,
    },
    diagnostics: [d0],
    note_duerp: {
      reference: `BLF-NOTE-${year}-${String(seq).padStart(3, "0")}`,
      statut: "Brouillon",
      selected_action_ids: [],
      points_vigilance_cse:
        "Conformément à l'art. L. 2312-27 du Code du travail, ce volet organisationnel & RPS doit être intégré par l'employeur dans son PAPRIPACT global et soumis à consultation annuelle du CSE (PV CSE requis pour marchés publics et subventions). Périmètre strictement hors risques techniques, chimiques ou physiques.",
      recommandations_integration_duerp:
        "Annexer ce tableau directement aux unités de travail concernées du DUERP, conserver la traçabilité des versions sur 40 ans (art. R. 4121-4) et programmer un point d'avancement trimestriel.",
      notes_internes: "",
      updated_at: now,
    },
    feuille_route: {
      id: `fr-${Date.now()}`,
      reference: `BLF-COMES-${year}-${String(seq).padStart(3, "0")}`,
      statut: "Brouillon",
      date_debut: startDate,
      date_fin: endDate,
      score24_initial: 12,
      score24_cible: 18,
      objectif_absenteisme: "−20 % d'arrêts courts (< 15 j) à +6 mois",
      copils: [
        { jalon: "J+30", date_prevue: "", participants: "DG, RRH, Consultant BLF", objectif: "Validation des premières règles du jeu & levée des blocages" },
        { jalon: "J+60", date_prevue: "", participants: "RRH, Managers, Consultant BLF", objectif: "Ajustement des flux & contrôle des livrables intermédiaires" },
        { jalon: "J+90", date_prevue: "", participants: "CODIR, Référent CSE, Consultant BLF", objectif: "Clôture phase 90 jours & préparation re-mesure Score 24" },
      ],
      chantiers: [],
      notes_internes: "",
      created_at: now,
      updated_at: now,
    },
    ateliers: [],
    accompagnements: [],
    bilan_impact: {
      id: `bil-${Date.now()}`,
      reference: `BLF-BILAN-${year}-${String(seq).padStart(3, "0")}`,
      statut: "Brouillon",
      diagnostic_initial_id: d0.id,
      diagnostic_final_id: "",
      arrets_courts_avant: 0,
      arrets_courts_apres: 0,
      arrets_longs_avant: 0,
      arrets_longs_apres: 0,
      taux_tenue_rituels_pct: 0,
      indicateurs_personnalises: [],
      points_vigilance_derive: "",
      recommandations_n_plus_1: "",
      synthese_cloture: "",
      notes_internes: "",
      created_at: now,
      updated_at: now,
    },
    version: 1,
    created_at: now,
    updated_at: now,
  };
}

/**
 * Dossier de démonstration complet (fil rouge SAS Champagne Logistique & Distribution — 68 sal., Reims)
 * Pré-remplit les 6 modules + crée le dossier PAPRIPACT relié (2 actions RPS, 2 400 € HT).
 */
export function buildFullDemoMissionAndPapripact(seq = 1): {
  mission: BlfMissionDossier;
  papripact: PapripactDossier;
} {
  const now = new Date().toISOString();
  const papId = `pap-cl-${Date.now()}`;
  const act1Id = `act-cl-1-${Date.now()}`;
  const act2Id = `act-cl-2-${Date.now()}`;
  const diagInitId = `diag-init-${Date.now()}`;
  const diagFinalId = `diag-final-${Date.now()}`;

  const papripact: PapripactDossier = {
    id: papId,
    reference_dossier: `PAP-2027-${String(seq).padStart(3, "0")}`,
    statut_dossier: "Validé",
    raison_sociale: "SAS Champagne Logistique & Distribution",
    siret: "84271935000018",
    etablissement_site: "ZAC Croix-Blandin, 22 Rue des Blancs Monts, 51100 Reims",
    effectif_moyen_annuel: 68,
    exercice_annee: 2027,
    duerp_version: "Version 3.4",
    duerp_date_maj: "2027-01-12",
    employeur_nom: "Philippe Delacroix",
    employeur_fonction: "Président Directeur Général",
    pilote_nom: "Sophie Laurent",
    pilote_fonction: "Directrice des Ressources Humaines",
    intervenants_associes: "PST 51 (Médecin du travail), CARSAT Nord-Est, Briser les Frontières (Mounir BYAR — Conseil organisationnel RPS)",
    subventions_carsat_fipu: 0,
    notes_internes: "[NOTE PRIVÉE ADMIN] Client pilote Grand Reims — extension unité Quais prévue au T4.",
    est_extrait_blf: true,
    actions: [
      {
        id: act1Id,
        ordre: 1,
        code_action: "ACT-01",
        categorie_risque: "RPS / Organisationnel",
        facteur_gollac: ["Intensité et temps de travail", "Manque d'autonomie"],
        pilier_comes: "O - Organiser",
        unite_travail: "Exploitation & Encadrement de proximité",
        risque_identifie: "Saturation attentionnelle, sollicitations urgentes non filtrées et chevauchement de priorités lors des pics d'expédition.",
        cotation_duerp: "Critique",
        facteur_penibilite_l4161: false,
        mesure_prevention: "Diagnostic Grille Score 24 et déploiement de plages de traitement protégées + règle de triage des urgences (Méthode C.O.M.E.S.).",
        conditions_execution: "Diagnostic terrain 1 jour + 2 ateliers régulation managériale (2 h) + revue COPIL J+30/J+60/J+90.",
        ressources_mobilisees: "DRH (4 h), 5 Chefs d'équipe (10 h), Consultant BLF (1,5 jour).",
        heures_internes: 14,
        cout_estime_ht: 1400,
        cout_realise_ht: 1400,
        indicateurs_resultat: "Gain >= +6 pts sur la Grille Score 24 à +6 mois ; baisse >= 20 % des arrêts courts (< 15 j).",
        pilote_action: "Sophie Laurent (DRH)",
        date_debut: "T1 2027",
        date_echeance: "T2 2027",
        statut_action: "Fait",
        origine_demande: "Diagnostic BLF",
      },
      {
        id: act2Id,
        ordre: 2,
        code_action: "ACT-02",
        categorie_risque: "RPS / Organisationnel",
        facteur_gollac: ["Conflits de valeurs", "Rapports sociaux dégradés"],
        pilier_comes: "C - Clarifier",
        unite_travail: "Service Client & Planification",
        risque_identifie: "Flou des périmètres entre ADV et Exploitation générant tensions inter-services et débordements horaires.",
        cotation_duerp: "Élevée",
        facteur_penibilite_l4161: false,
        mesure_prevention: "Clarification RACI des escalades clients + charte d'hygiène numérique et rituels hebdomadaires de 15 minutes.",
        conditions_execution: "1 atelier co-construction inter-services + diffusion de la matrice d'escalade + suivi indicateurs à +6 mois.",
        ressources_mobilisees: "Resp. Exploitation (4 h), Resp. ADV (4 h), DRH (2 h), Consultant BLF (1 jour).",
        heures_internes: 10,
        cout_estime_ht: 1000,
        cout_realise_ht: 1000,
        indicateurs_resultat: "100 % des équipes dotées de la matrice d'escalade ; tenue des points hebdo >= 85 %.",
        pilote_action: "Sophie Laurent (DRH)",
        date_debut: "T1 2027",
        date_echeance: "T2 2027",
        statut_action: "Fait",
        origine_demande: "Diagnostic BLF",
      },
    ],
    cse: {
      date_transmission_cse: "2027-01-25",
      date_reunion_cse: "2027-02-08",
      reference_pv_cse: "PV-CSE-2027-01 du 08/02/2027",
      avis_cse: "Favorable",
      ordre_priorite_cse: "Priorité confirmée sur les actions ACT-01 et ACT-02 dès le T1 2027.",
      mesures_supplementaires_cse: "Restitution du bilan d'impact +6 mois prévue en plénière CSE de septembre 2027.",
      diff_cse_statut: "Fait",
      diff_cse_date: "2027-02-09",
      diff_spsti_statut: "Fait",
      diff_spsti_date: "2027-02-11",
      diff_inspection_statut: "Fait",
      diff_inspection_emplacement: "Classeur Direction & Intranet RH (/Conformite/DUERP-2027)",
      archivage_40ans_statut: "Fait",
      archivage_40ans_ref: "ARCH-CLD-2027-V3.4 (Conservation 40 ans)",
      signature_lieu: "Reims",
      signature_date: "2027-02-12",
    },
    inexecutions: [],
    created_at: now,
    updated_at: now,
    version: 1,
  };

  const mission: BlfMissionDossier = {
    id: `mis-demo-${Date.now()}`,
    entreprise: {
      id: `ent-demo-${Date.now()}`,
      papripact_dossier_id: papId,
      raison_sociale: papripact.raison_sociale,
      siret: papripact.siret,
      etablissement_site: papripact.etablissement_site,
      effectif_moyen_annuel: papripact.effectif_moyen_annuel,
      exercice_annee: 2027,
      duerp_version: papripact.duerp_version,
      duerp_date_maj: papripact.duerp_date_maj,
      employeur_nom: papripact.employeur_nom,
      employeur_fonction: papripact.employeur_fonction,
      pilote_nom: papripact.pilote_nom,
      pilote_fonction: papripact.pilote_fonction,
      intervenants_associes: papripact.intervenants_associes,
      created_at: now,
      updated_at: now,
    },
    diagnostics: [
      {
        id: diagInitId,
        reference: `BLF-DIAG-2027-001`,
        statut: "Validé / Remis",
        type_mesure: "Initial",
        unite_travail_auditee: "Exploitation, ADV & Encadrement de proximité",
        effectif_unite: 24,
        dates_intervention: "18 & 19 janvier 2027",
        nb_repondants_questionnaire: 21,
        nb_entretiens_realises: 8,
        nb_arrets_courts_ref: 12,
        nb_arrets_longs_ref: 3,
        axe_1_intensite_temps: 1,
        constat_axe_1: "Pic de sollicitations non filtrées entre 8h30 et 11h30 ; 42 interruptions moyennes/jour sur les chefs d'équipe.",
        axe_2_exigences_emotionnelles: 2,
        constat_axe_2: "Gestion tendue des réclamations transporteurs en fin de semaine sans protocole d'escalade formalisé.",
        axe_3_autonomie_marges: 1,
        constat_axe_3: "Modification de planning au fil de l'eau empêchant la planification des tâches de fond.",
        axe_4_rapports_sociaux: 2,
        constat_axe_4: "Bonne solidarité interne au sein des équipes mais frictions récurrentes entre ADV et Exploitation.",
        axe_5_conflits_valeurs: 2,
        constat_axe_5: "Sentiment de qualité empêchée lors des clôtures mensuelles sous pression.",
        axe_6_securite_stabilite: 2,
        constat_axe_6: "Règles d'astreinte et de déconnexion peu explicites, créant des réponses tardives par e-mail.",
        preconisations: [
          {
            id: "prec-1",
            priorite: "P1 - Immédiate",
            axe_gollac_cible: "Intensité et temps de travail",
            pilier_comes_associe: "O - Organiser",
            preconisation_texte: "Instaurer un créneau quotidien protégé sans sollicitation interne (9h00–10h30) et une règle de triage des urgences.",
          },
          {
            id: "prec-2",
            priorite: "P1 - Immédiate",
            axe_gollac_cible: "Conflits de valeurs",
            pilier_comes_associe: "C - Clarifier",
            preconisation_texte: "Formaliser une matrice RACI d'escalade ADV / Exploitation validée par la direction.",
          },
          {
            id: "prec-3",
            priorite: "P2 - Court terme",
            axe_gollac_cible: "Insécurité de la situation de travail",
            pilier_comes_associe: "M - Maîtriser",
            preconisation_texte: "Déployer une charte d'hygiène numérique (zéro email non urgent après 18h30).",
          },
        ],
        synthese_executive:
          "Avec un Score 24 initial de 10/24 (Zone d'alerte organisationnelle) et un taux de participation solide de 88 %, l'audit révèle une usure concentrée sur l'intensité des interruptions et le flou d'interface ADV/Exploitation. Un plan 90 jours ciblé C.O.M.E.S. permet d'agir à la source sans alourdir la structure.",
        notes_internes: "[NOTE PRIVÉE ADMIN DIAGNOSTIC INITIAL] Direction très réceptive ; forte attente sur résultats mesurables avant CSE de septembre.",
        created_at: now,
        updated_at: now,
      },
      {
        id: diagFinalId,
        reference: `BLF-DIAG-2027-002`,
        statut: "Validé / Remis",
        type_mesure: "Final_6_mois",
        unite_travail_auditee: "Exploitation, ADV & Encadrement de proximité",
        effectif_unite: 24,
        dates_intervention: "20 juillet 2027 (Re-mesure +6 mois)",
        nb_repondants_questionnaire: 22,
        nb_entretiens_realises: 6,
        nb_arrets_courts_ref: 8,
        nb_arrets_longs_ref: 1,
        axe_1_intensite_temps: 3,
        constat_axe_1: "Créneau protégé respecté à 86 % ; baisse nette des interruptions subies sur l'encadrement.",
        axe_2_exigences_emotionnelles: 3,
        constat_axe_2: "Protocole d'escalade transporteurs appliqué ; diminution des situations de tension aiguë.",
        axe_3_autonomie_marges: 3,
        constat_axe_3: "Gel des plannings à J-1 16h00 redonnant de la visibilité aux chefs d'équipe.",
        axe_4_rapports_sociaux: 3,
        constat_axe_4: "Rituel hebdo ADV/Exploitation (15 min) installé et jugé utile par 91 % des répondants.",
        axe_5_conflits_valeurs: 3,
        constat_axe_5: "Périmètres clarifiés ; clôtures mensuelles mieux anticipées.",
        axe_6_securite_stabilite: 3,
        constat_axe_6: "Charte d'hygiène numérique adoptée ; chute des emails envoyés hors horaires.",
        preconisations: [
          {
            id: "prec-f1",
            priorite: "P3 - Consolidation",
            axe_gollac_cible: "Intensité et temps de travail",
            pilier_comes_associe: "S - Stabiliser",
            preconisation_texte: "Intégrer les règles C.O.M.E.S. dans le livret d'onboarding des nouveaux embauchés.",
          },
        ],
        synthese_executive:
          "À +6 mois, le Score 24 progresse de 10/24 à 18/24 (+8 pts), atteignant la borne haute de la zone de consolidation et dépassant la cible initiale de 16/24.",
        notes_internes: "[NOTE PRIVÉE ADMIN DIAGNOSTIC FINAL] Excellente preuve de ROI pour extension unité Quais en 2028.",
        created_at: now,
        updated_at: now,
      },
    ],
    note_duerp: {
      reference: `BLF-NOTE-2027-001`,
      statut: "Validé / Remis",
      selected_action_ids: [act1Id, act2Id],
      points_vigilance_cse:
        "Conformément à l'art. L. 2312-27 du Code du travail, le PV de consultation CSE (PV-CSE-2027-01) doit être conservé avec le PAPRIPACT global pour répondre aux marchés publics et demandes de subventions. Cette note couvre exclusivement le volet organisationnel & RPS (hors risques physiques/techniques).",
      recommandations_integration_duerp:
        "Intégrer les lignes ACT-01 et ACT-02 dans le DUERP Version 3.4 sous les unités Exploitation et Service Client, puis archiver l'ensemble 40 ans (art. R. 4121-4).",
      notes_internes: "[NOTE PRIVÉE NOTE DUERP] Envoyée à Sophie Laurent le 02/02/2027.",
      updated_at: now,
    },
    feuille_route: {
      id: `fr-demo-${Date.now()}`,
      reference: `BLF-COMES-2027-001`,
      statut: "Validé / Remis",
      date_debut: "2027-02-01",
      date_fin: "2027-05-02",
      score24_initial: 10,
      score24_cible: 16,
      objectif_absenteisme: "−20 % d'arrêts courts (< 15 j) à +6 mois",
      copils: [
        { jalon: "J+30", date_prevue: "2027-03-03", participants: "P. Delacroix (PDG), S. Laurent (DRH), M. Byar (BLF)", objectif: "Validation RACI & lancement créneaux protégés" },
        { jalon: "J+60", date_prevue: "2027-04-02", participants: "S. Laurent (DRH), Chefs d'équipe, M. Byar (BLF)", objectif: "Revue de tenue des rituels & ajustement charge" },
        { jalon: "J+90", date_prevue: "2027-05-03", participants: "CODIR, Secrétaire CSE, M. Byar (BLF)", objectif: "Bilan phase 90 jours & jalon re-mesure +6 mois" },
      ],
      chantiers: [
        {
          id: "ch-1",
          pilier_comes: "C - Clarifier",
          intitule_chantier: "Matrice RACI d'escalade ADV / Exploitation",
          livrable_produit: "Fiche RACI 1 page signée et affichée",
          pilote_client: "Sophie Laurent (DRH)",
          semaine_echeance: "S3 — Février",
          semaine_num: 3,
          critere_validation: "100 % des litiges orientés vers le bon référent dès le 1er contact",
          statut: "Validé",
          lien_action_papripact_id: act2Id,
        },
        {
          id: "ch-2",
          pilier_comes: "O - Organiser",
          intitule_chantier: "Plages de travail protégées & gel planning J-1",
          livrable_produit: "Protocole planning + signalétique créneau 9h00–10h30",
          pilote_client: "Resp. Exploitation",
          semaine_echeance: "S5 — Mars",
          semaine_num: 5,
          critere_validation: "Respect du créneau protégé >= 80 % sur 4 semaines",
          statut: "Validé",
          lien_action_papripact_id: act1Id,
        },
        {
          id: "ch-3",
          pilier_comes: "M - Maîtriser",
          intitule_chantier: "Charte d'hygiène numérique & déconnexion",
          livrable_produit: "Charte 6 règles opérationnelles diffusée à tous",
          pilote_client: "Sophie Laurent (DRH)",
          semaine_echeance: "S7 — Mars",
          semaine_num: 7,
          critere_validation: "Taux d'e-mails hors horaires < 5 %",
          statut: "Validé",
          lien_action_papripact_id: act2Id,
        },
        {
          id: "ch-4",
          pilier_comes: "É - Énergiser",
          intitule_chantier: "Régulation des pics de fin de semaine",
          livrable_produit: "Lissage des créneaux transporteurs & pauses sécurisées",
          pilote_client: "Chefs d'équipe",
          semaine_echeance: "S9 — Avril",
          semaine_num: 9,
          critere_validation: "Zéro dépassement d'amplitude non planifié sur 1 mois",
          statut: "Validé",
          lien_action_papripact_id: act1Id,
        },
        {
          id: "ch-5",
          pilier_comes: "S - Stabiliser",
          intitule_chantier: "Rituel hebdo inter-services (15 min) & préparation re-mesure",
          livrable_produit: "Trame de point 15 min + tableau de bord mensuel",
          pilote_client: "Sophie Laurent (DRH)",
          semaine_echeance: "S12 — Mai",
          semaine_num: 12,
          critere_validation: "Tenue effective >= 85 % des rituels sur le trimestre",
          statut: "Validé",
          lien_action_papripact_id: act1Id,
        },
      ],
      notes_internes: "[NOTE PRIVÉE FEUILLE ROUTE] Tous les chantiers bouclés dans les temps.",
      created_at: now,
      updated_at: now,
    },
    ateliers: [
      {
        id: `atel-demo-${Date.now()}`,
        reference: `BLF-ATEL-2027-001`,
        statut: "Validé / Remis",
        numero_atelier: "Atelier n° 1",
        titre_atelier: "Régulation des urgences & règles du jeu ADV / Exploitation",
        piliers_comes_travailles: ["C - Clarifier", "O - Organiser"],
        date_atelier: "2027-02-16",
        horaire_debut: "09:00",
        horaire_fin: "11:00",
        animateur: "Mounir Byar — Briser les Frontières (BLF)",
        nb_participants_attendus: 6,
        nb_participants_presents: 6,
        fonctions_representees: "1 DRH, 1 Responsable Exploitation, 1 Responsable ADV, 3 Chefs d'équipe",
        irritants: [
          {
            id: "irr-1",
            titre_irritant: "Modifications de commandes transmises par téléphone en plein chargement",
            constat_factuel: "En moyenne 7 modifications/matinée sans validation centrale, générant reprises et retards.",
          },
          {
            id: "irr-2",
            titre_irritant: "Multiples canaux d'alerte (SMS, mail, appel, passage bureau)",
            constat_factuel: "Perte de traçabilité et double traitement des demandes urgentes.",
          },
        ],
        regles_actees: [
          {
            id: "reg-1",
            date_effet: "2027-02-22",
            regle_actee: "Gel des modifications de chargement après 16h00 la veille (sauf validation unique Responsable Exploitation).",
            perimetre_application: "Ensemble des équipes ADV & Quais",
          },
          {
            id: "reg-2",
            date_effet: "2027-02-22",
            regle_actee: "Canal unique pour les urgences : fiche ticket ERP prioritaire ; plages protégées 9h00–10h30 sans appel interne.",
            perimetre_application: "Encadrement de proximité & Administratif",
          },
        ],
        actions_inter_ateliers: [
          {
            id: "aa-1",
            action: "Afficher la matrice d'escalade 1 page dans les bureaux ADV et Quais",
            responsable: "Resp. ADV",
            echeance: "2027-02-24",
            statut: "Fait",
          },
          {
            id: "aa-2",
            action: "Mesurer pendant 2 semaines le respect du gel 16h00",
            responsable: "Resp. Exploitation",
            echeance: "2027-03-08",
            statut: "Fait",
          },
        ],
        date_prochain_atelier: "2027-03-16",
        notes_internes: "[NOTE PRIVÉE ATELIER] Bonne dynamique collective ; les 3 chefs d'équipe adhèrent.",
        created_at: now,
        updated_at: now,
      },
    ],
    accompagnements: [
      {
        id: `ind-demo-${Date.now()}`,
        reference: `BLF-INDIV-2027-001`,
        statut: "Validé / Remis",
        salarie_nom_prenom: "Camille Moreau",
        poste_fonction: "Responsable Planification & Ordonnancement",
        cadre_intervention: "Sécurisation de la charge de travail / Reprise après arrêt long — Méthode C.O.M.E.S.",
        liste_seances: [
          { id: "s1", date: "2027-03-04", duree_min: 60, present: true },
          { id: "s2", date: "2027-03-18", duree_min: 60, present: true },
          { id: "s3", date: "2027-04-01", duree_min: 60, present: true },
          { id: "s4", date: "2027-04-15", duree_min: 60, present: true },
        ],
        notes_seances_privees:
          "CONFIDENTIEL_STRICT_NE_JAMAIS_EXPORTER : notes personnelles de préparation consultant sur l'appréhension de la reprise et le stress familial évoqué en séance 1.",
        leviers_mis_en_place_salarie: [
          "Mise en place d'une routine matinale de priorisation en 3 blocs (traitement des urgences vs planification de fond).",
          "Utilisation d'une trame structurée de point hebdomadaire avec le N+1 pour arbitrer les surcharges dès le mardi.",
          "Application stricte des règles de déconnexion en fin de journée (sas de clôture de 10 min à 17h30).",
        ],
        ajustements_poste_recommandes_employeur: [
          "Maintenir la délégation temporaire de la saisie des litiges mineurs vers l'assistante ADV pendant 2 mois.",
          "Sanctuariser le créneau de planification de 9h00 à 10h30 sans réunion récurrente.",
        ],
        volet_hors_champ_organisationnel: VOLET_HORS_CHAMP_OPTIONS[0],
        valide_par_salarie: true,
        date_validation_salarie: "2027-04-18",
        date_remise_rh: "2027-04-20",
        created_at: now,
        updated_at: now,
      },
    ],
    bilan_impact: {
      id: `bil-demo-${Date.now()}`,
      reference: `BLF-BILAN-2027-001`,
      statut: "Validé / Remis",
      diagnostic_initial_id: diagInitId,
      diagnostic_final_id: diagFinalId,
      arrets_courts_avant: 12,
      arrets_courts_apres: 8, // -33.3 %
      arrets_longs_avant: 3,
      arrets_longs_apres: 1, // -66.7 %
      taux_tenue_rituels_pct: 88,
      indicateurs_personnalises: [
        {
          id: "ip-1",
          libelle: "Interruptions subies / jour (encadrement)",
          avant: "42 / jour",
          apres: "19 / jour",
          commentaire: "−55 % grâce au créneau protégé 9h00–10h30 et au canal unique ERP",
        },
        {
          id: "ip-2",
          libelle: "Part d'e-mails envoyés après 18h30",
          avant: "19 %",
          apres: "3 %",
          commentaire: "Charte d'hygiène numérique respectée sur l'ensemble du périmètre",
        },
      ],
      points_vigilance_derive:
        "Arrivée prévue de 4 nouveaux collaborateurs au 4e trimestre : risque de perte des règles d'escalade et de retour aux sollicitations informelles sans intégration explicite dans le parcours d'accueil.",
      recommandations_n_plus_1:
        "1) Étendre la démarche C.O.M.E.S. à l'unité Quais & Logistique au T1 2028. 2) Programmer un audit flash de maintien (1/2 journée) avant la consultation annuelle CSE 2028.",
      synthese_cloture:
        "Mission clôturée avec 100 % des actions PAPRIPACT RPS réalisées dans le budget prévu (2 400 € HT), un gain mesuré de +8 points sur la Grille Score 24 (10/24 → 18/24, supérieur à la cible 16/24) et une baisse de 33,3 % des arrêts courts sur l'unité auditée.",
      notes_internes: "[NOTE PRIVÉE BILAN] Proposition commerciale extension Quais 2028 à envoyer en octobre.",
      created_at: now,
      updated_at: now,
    },
    version: 1,
    created_at: now,
    updated_at: now,
  };

  return { mission, papripact };
}

/**
 * Passerelle 1-clic : Transfère les préconisations du Diagnostic Score 24
 * vers la Feuille de Route C.O.M.E.S. (Module 3) ET le PAPRIPACT (Module 2 / PAPRIPACT).
 */
export function transferPreconisationsToComesAndPapripact(
  mission: BlfMissionDossier,
  diagnostic: BlfDiagnosticScore24,
  papripact: PapripactDossier
): {
  mission: BlfMissionDossier;
  papripact: PapripactDossier;
  createdChantiers: number;
  createdPapripactActions: number;
} {
  const existingChantiers = [...mission.feuille_route.chantiers];
  const existingPapActions = [...papripact.actions];
  let createdChantiers = 0;
  let createdPapripactActions = 0;

  const diagMetrics = computeDiagnosticMetrics(diagnostic);

  for (const [idx, prec] of (diagnostic.preconisations || []).entries()) {
    const labelClean = prec.preconisation_texte.trim();
    if (!labelClean) continue;

    // 1. Créer ou retrouver l'action PAPRIPACT correspondante (anti-doublon)
    let papAction = existingPapActions.find(
      (a) => a.mesure_prevention.trim().toLowerCase() === labelClean.toLowerCase()
    );
    if (!papAction) {
      const nextNum = existingPapActions.length + 1;
      papAction = {
        id: `act-tr-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        ordre: nextNum,
        code_action: `ACT-${String(nextNum).padStart(2, "0")}`,
        categorie_risque: "RPS / Organisationnel",
        facteur_gollac: [prec.axe_gollac_cible],
        pilier_comes: prec.pilier_comes_associe,
        unite_travail: diagnostic.unite_travail_auditee || "Équipe auditée",
        risque_identifie: `Risque organisationnel identifié lors du diagnostic ${diagnostic.reference} (${prec.axe_gollac_cible}).`,
        cotation_duerp:
          prec.priorite === "P1 - Immédiate"
            ? "Critique"
            : prec.priorite === "P2 - Court terme"
            ? "Élevée"
            : "Modérée",
        facteur_penibilite_l4161: false,
        mesure_prevention: labelClean,
        conditions_execution: `Déploiement opérationnel issu du diagnostic ${diagnostic.reference} (horizon 90 jours — méthode C.O.M.E.S.).`,
        ressources_mobilisees: `${mission.entreprise.pilote_nom || "Pilote RH"} + encadrement concerné + appui BLF`,
        heures_internes: 8,
        cout_estime_ht: 900,
        cout_realise_ht: 0,
        indicateurs_resultat: `Progression Score 24 sur l'axe « ${prec.axe_gollac_cible} » à +6 mois.`,
        pilote_action: mission.entreprise.pilote_nom || "Référent Prévention",
        date_debut: `T1 ${mission.entreprise.exercice_annee}`,
        date_echeance: `T2 ${mission.entreprise.exercice_annee}`,
        statut_action: "À faire",
        origine_demande: "Diagnostic BLF",
      };
      existingPapActions.push(papAction);
      createdPapripactActions++;
    }

    // 2. Créer le chantier Feuille de Route C.O.M.E.S. correspondant (anti-doublon)
    const alreadyChantier = existingChantiers.some(
      (ch) => ch.intitule_chantier.trim().toLowerCase() === labelClean.toLowerCase()
    );
    if (!alreadyChantier) {
      const semNum = Math.min(12, Math.max(2, (existingChantiers.length + 1) * 2));
      existingChantiers.push({
        id: `ch-tr-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        pilier_comes: prec.pilier_comes_associe,
        intitule_chantier: labelClean,
        livrable_produit: `Protocole opérationnel & règle actée (${prec.pilier_comes_associe})`,
        pilote_client: mission.entreprise.pilote_nom || "Pilote Client",
        semaine_echeance: `S${semNum}`,
        semaine_num: semNum,
        critere_validation: `Indicateur validé en COPIL + progrès axe ${prec.axe_gollac_cible}`,
        statut: "À lancer",
        lien_action_papripact_id: papAction.id,
      });
      createdChantiers++;
    }
  }

  const selectedIds = Array.from(
    new Set([
      ...(mission.note_duerp.selected_action_ids || []),
      ...existingPapActions
        .filter((a) => a.categorie_risque === "RPS / Organisationnel")
        .map((a) => a.id),
    ])
  );

  return {
    mission: {
      ...mission,
      note_duerp: {
        ...mission.note_duerp,
        selected_action_ids: selectedIds,
        updated_at: new Date().toISOString(),
      },
      feuille_route: {
        ...mission.feuille_route,
        score24_initial: diagMetrics.scoreTotal,
        chantiers: existingChantiers,
        updated_at: new Date().toISOString(),
      },
    },
    papripact: {
      ...papripact,
      actions: existingPapActions,
    },
    createdChantiers,
    createdPapripactActions,
  };
}

export { CLAUSE_PERIMETRE_BLF, cleanSiret, isValidSiret, slugifyFilename };
