export type PapripactDossierStatut =
  | "Brouillon"
  | "En cours"
  | "Soumis au CSE"
  | "Validé"
  | "Archivé";

export type CategorieRisque =
  | "RPS / Organisationnel"
  | "TMS / Ergonomie"
  | "Risques Physiques / Techniques"
  | "Management / Formation"
  | "Autre";

export type FacteurGollac =
  | "Intensité et temps de travail"
  | "Exigences émotionnelles"
  | "Manque d'autonomie"
  | "Rapports sociaux dégradés"
  | "Conflits de valeurs"
  | "Insécurité de la situation de travail"
  | "Non applicable";

export type PilierComes =
  | "C - Clarifier"
  | "O - Organiser"
  | "M - Maîtriser"
  | "É - Énergiser"
  | "S - Stabiliser"
  | "Hors C.O.M.E.S.";

export type CotationDuerp = "Critique" | "Élevée" | "Modérée" | "Faible";

export type StatutAction = "À faire" | "En cours" | "Fait" | "Reporté";

export type OrigineDemande =
  | "Employeur"
  | "CSE"
  | "SPSTI / Médecin du travail"
  | "Inspection du travail"
  | "Diagnostic BLF";

export type AvisCse =
  | "En attente"
  | "Favorable"
  | "Favorable avec réserves"
  | "Défavorable";

export type DecisionInexecution =
  | "Reportée en N+1"
  | "Remplacée"
  | "Abandonnée avec motif";

export type StatutDiffusion = "À faire" | "Fait";

export interface PapripactAction {
  id: string;
  ordre: number;
  code_action: string;
  categorie_risque: CategorieRisque;
  facteur_gollac: FacteurGollac[];
  pilier_comes: PilierComes;
  unite_travail: string;
  risque_identifie: string;
  cotation_duerp: CotationDuerp;
  facteur_penibilite_l4161: boolean;
  mesure_prevention: string;
  conditions_execution: string;
  ressources_mobilisees: string;
  heures_internes: number;
  cout_estime_ht: number;
  cout_realise_ht: number;
  indicateurs_resultat: string;
  pilote_action: string;
  date_debut: string;
  date_echeance: string;
  statut_action: StatutAction;
  origine_demande: OrigineDemande;
}

export interface PapripactInexecution {
  id: string;
  ref_action: string;
  origine: "Employeur" | "CSE" | "SPSTI" | "Inspection du travail";
  intitule_mesure: string;
  motif_non_execution: string;
  decision: DecisionInexecution;
  nouvelle_echeance: string;
}

export interface PapripactCse {
  date_transmission_cse: string;
  date_reunion_cse: string;
  reference_pv_cse: string;
  avis_cse: AvisCse;
  ordre_priorite_cse: string;
  mesures_supplementaires_cse: string;
  diff_cse_statut: StatutDiffusion;
  diff_cse_date: string;
  diff_spsti_statut: StatutDiffusion;
  diff_spsti_date: string;
  diff_inspection_statut: StatutDiffusion;
  diff_inspection_emplacement: string;
  archivage_40ans_statut: StatutDiffusion;
  archivage_40ans_ref: string;
  signature_lieu: string;
  signature_date: string;
}

export interface PapripactDossier {
  id: string;
  reference_dossier: string;
  statut_dossier: PapripactDossierStatut;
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
  subventions_carsat_fipu: number;
  notes_internes: string; // STRICTEMENT EXCLU DU PDF CLIENT
  est_extrait_blf: boolean;
  actions: PapripactAction[];
  cse: PapripactCse;
  inexecutions: PapripactInexecution[];
  created_at: string;
  updated_at: string;
  version: number;
}

export const DOSSIER_STATUTS: PapripactDossierStatut[] = [
  "Brouillon",
  "En cours",
  "Soumis au CSE",
  "Validé",
  "Archivé",
];

export const CATEGORIES_RISQUE: CategorieRisque[] = [
  "RPS / Organisationnel",
  "TMS / Ergonomie",
  "Risques Physiques / Techniques",
  "Management / Formation",
  "Autre",
];

export const FACTEURS_GOLLAC: FacteurGollac[] = [
  "Intensité et temps de travail",
  "Exigences émotionnelles",
  "Manque d'autonomie",
  "Rapports sociaux dégradés",
  "Conflits de valeurs",
  "Insécurité de la situation de travail",
  "Non applicable",
];

export const PILIERS_COMES: PilierComes[] = [
  "C - Clarifier",
  "O - Organiser",
  "M - Maîtriser",
  "É - Énergiser",
  "S - Stabiliser",
  "Hors C.O.M.E.S.",
];

export const COTATIONS_DUERP: CotationDuerp[] = [
  "Critique",
  "Élevée",
  "Modérée",
  "Faible",
];

export const STATUTS_ACTION: StatutAction[] = [
  "À faire",
  "En cours",
  "Fait",
  "Reporté",
];

export const ORIGINES_DEMANDE: OrigineDemande[] = [
  "Employeur",
  "CSE",
  "SPSTI / Médecin du travail",
  "Inspection du travail",
  "Diagnostic BLF",
];

export const AVIS_CSE_LIST: AvisCse[] = [
  "En attente",
  "Favorable",
  "Favorable avec réserves",
  "Défavorable",
];

export const DECISIONS_INEXECUTION: DecisionInexecution[] = [
  "Reportée en N+1",
  "Remplacée",
  "Abandonnée avec motif",
];

export const CLAUSE_PERIMETRE_BLF =
  "Délimitation juridique : Briser les Frontières (BLF — Mounir BYAR, code APE 70.22Z, SIREN 513 852 020) intervient exclusivement en conseil organisationnel, structuration opérationnelle (méthode C.O.M.E.S. & Grille Score 24) et appui méthodologique à la prévention des risques psychosociaux (RPS). BLF n'est ni Intervenant en Prévention des Risques Professionnels (IPRP) enregistré auprès de la DREETS, ni médecin du travail, ni psychologue. Conformément à l'article L. 4121-1 du Code du travail, l'employeur conserve seul l'entière responsabilité légale de l'évaluation des risques (DUERP), du PAPRIPACT, de la consultation du CSE (art. L. 2312-27) et de la mise en œuvre effective des mesures de prévention.";

export interface PapripactKpis {
  totalActions: number;
  doneCount: number;
  inProgressCount: number;
  todoCount: number;
  postponedCount: number;
  completionRate: number;
  budgetEstimeTotal: number;
  budgetRealiseTotal: number;
  ecartBudgetaire: number; // Prévu - Réalisé
  subventions: number;
  resteAChargeNet: number;
  totalHeuresInternes: number;
  byCategory: {
    category: CategorieRisque;
    count: number;
    estime: number;
    realise: number;
  }[];
  legalCompletenessPct: number;
  missingLegalChecks: string[];
}

export function cleanSiret(val: string): string {
  return (val || "").replace(/\s+/g, "").replace(/[^0-9]/g, "");
}

export function isValidSiret(val: string): boolean {
  return /^\d{14}$/.test(cleanSiret(val));
}

export function slugifyFilename(input: string): string {
  return (input || "Entreprise")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40) || "Entreprise";
}

export function buildExportFilename(
  dossier: PapripactDossier,
  ext: "pdf" | "xlsx" | "csv" | "xml"
): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `PAPRIPACT_${slugifyFilename(dossier.raison_sociale)}_${dossier.exercice_annee}_${ymd}.${ext}`;
}

export function computePapripactKpis(dossier: PapripactDossier): PapripactKpis {
  const actions = dossier.actions || [];
  const totalActions = actions.length;
  const doneCount = actions.filter((a) => a.statut_action === "Fait").length;
  const inProgressCount = actions.filter((a) => a.statut_action === "En cours").length;
  const todoCount = actions.filter((a) => a.statut_action === "À faire").length;
  const postponedCount = actions.filter((a) => a.statut_action === "Reporté").length;
  const completionRate =
    totalActions > 0 ? Math.round((doneCount / totalActions) * 100) : 0;

  const budgetEstimeTotal = actions.reduce(
    (sum, a) => sum + (Number(a.cout_estime_ht) || 0),
    0
  );
  const budgetRealiseTotal = actions.reduce(
    (sum, a) => sum + (Number(a.cout_realise_ht) || 0),
    0
  );
  const ecartBudgetaire = budgetEstimeTotal - budgetRealiseTotal;
  const subventions = Number(dossier.subventions_carsat_fipu) || 0;
  const resteAChargeNet = Math.max(0, budgetEstimeTotal - subventions);
  const totalHeuresInternes = Math.round(
    actions.reduce((sum, a) => sum + (Number(a.heures_internes) || 0), 0) * 10
  ) / 10;

  const byCategory = CATEGORIES_RISQUE.map((cat) => {
    const subset = actions.filter((a) => a.categorie_risque === cat);
    return {
      category: cat,
      count: subset.length,
      estime: subset.reduce((s, a) => s + (Number(a.cout_estime_ht) || 0), 0),
      realise: subset.reduce((s, a) => s + (Number(a.cout_realise_ht) || 0), 0),
    };
  });

  // Contrôle de complétude légale (Art. L. 4121-3-1 & Art. L. 2312-27)
  const checks: { ok: boolean; label: string }[] = [
    { ok: Boolean(dossier.raison_sociale?.trim()), label: "Raison sociale de l'entreprise" },
    { ok: isValidSiret(dossier.siret), label: "SIRET valide (14 chiffres)" },
    { ok: Boolean(dossier.etablissement_site?.trim()), label: "Adresse de l'établissement / site" },
    { ok: Number(dossier.effectif_moyen_annuel) > 0, label: "Effectif moyen annuel renseigné" },
    { ok: Boolean(dossier.duerp_version?.trim() && dossier.duerp_date_maj?.trim()), label: "Version et date de mise à jour du DUERP source" },
    { ok: Boolean(dossier.employeur_nom?.trim()), label: "Nom du représentant légal (Employeur)" },
    { ok: Boolean(dossier.pilote_nom?.trim()), label: "Référent prévention / Pilote désigné" },
    { ok: totalActions > 0, label: "Au moins une mesure de prévention dans le programme" },
    {
      ok:
        totalActions > 0 &&
        actions.every(
          (a) =>
            a.mesure_prevention?.trim() &&
            a.conditions_execution?.trim() &&
            a.ressources_mobilisees?.trim() &&
            a.indicateurs_resultat?.trim() &&
            a.date_echeance?.trim()
        ),
      label: "Toutes les actions ont conditions d'exécution, ressources, indicateurs et échéance (art. L. 4121-3-1)",
    },
    {
      ok:
        postponedCount === 0 ||
        actions
          .filter((a) => a.statut_action === "Reporté")
          .every((a) =>
            (dossier.inexecutions || []).some(
              (inex) => inex.ref_action === a.code_action && inex.motif_non_execution?.trim()
            )
          ),
      label: "Toute action au statut « Reporté » possède un motif justifié dans l'annexe des inexécutions (art. L. 2312-27)",
    },
    {
      ok: Boolean(dossier.cse?.date_reunion_cse?.trim() || dossier.cse?.date_transmission_cse?.trim()),
      label: "Date de transmission ou de réunion CSE renseignée",
    },
    {
      ok: Boolean(dossier.cse?.reference_pv_cse?.trim()),
      label: "Référence du PV de consultation CSE (art. L. 2312-27)",
    },
  ];

  const passed = checks.filter((c) => c.ok).length;
  const legalCompletenessPct = Math.round((passed / checks.length) * 100);
  const missingLegalChecks = checks.filter((c) => !c.ok).map((c) => c.label);

  return {
    totalActions,
    doneCount,
    inProgressCount,
    todoCount,
    postponedCount,
    completionRate,
    budgetEstimeTotal,
    budgetRealiseTotal,
    ecartBudgetaire,
    subventions,
    resteAChargeNet,
    totalHeuresInternes,
    byCategory,
    legalCompletenessPct,
    missingLegalChecks,
  };
}

export function createEmptyCse(): PapripactCse {
  return {
    date_transmission_cse: "",
    date_reunion_cse: "",
    reference_pv_cse: "",
    avis_cse: "En attente",
    ordre_priorite_cse: "",
    mesures_supplementaires_cse: "",
    diff_cse_statut: "À faire",
    diff_cse_date: "",
    diff_spsti_statut: "À faire",
    diff_spsti_date: "",
    diff_inspection_statut: "À faire",
    diff_inspection_emplacement: "Bureau Direction / Intranet RH",
    archivage_40ans_statut: "À faire",
    archivage_40ans_ref: "",
    signature_lieu: "Reims",
    signature_date: "",
  };
}

export function createEmptyAction(index: number): PapripactAction {
  const num = String(index + 1).padStart(2, "0");
  return {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    ordre: index + 1,
    code_action: `ACT-${num}`,
    categorie_risque: "RPS / Organisationnel",
    facteur_gollac: ["Intensité et temps de travail"],
    pilier_comes: "O - Organiser",
    unite_travail: "",
    risque_identifie: "",
    cotation_duerp: "Élevée",
    facteur_penibilite_l4161: false,
    mesure_prevention: "",
    conditions_execution: "",
    ressources_mobilisees: "",
    heures_internes: 0,
    cout_estime_ht: 0,
    cout_realise_ht: 0,
    indicateurs_resultat: "",
    pilote_action: "",
    date_debut: "",
    date_echeance: "",
    statut_action: "À faire",
    origine_demande: "Diagnostic BLF",
  };
}

export function createEmptyDossier(seqNum = 1, prefill?: Partial<PapripactDossier>): PapripactDossier {
  const year = prefill?.exercice_annee || new Date().getFullYear() + 1;
  const now = new Date().toISOString();
  return {
    id: `pap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    reference_dossier: `PAP-${year}-${String(seqNum).padStart(3, "0")}`,
    statut_dossier: "Brouillon",
    raison_sociale: prefill?.raison_sociale || "",
    siret: prefill?.siret || "",
    etablissement_site: prefill?.etablissement_site || "",
    effectif_moyen_annuel: prefill?.effectif_moyen_annuel ?? 50,
    exercice_annee: year,
    duerp_version: prefill?.duerp_version || "Version 1.0",
    duerp_date_maj: prefill?.duerp_date_maj || now.split("T")[0],
    employeur_nom: prefill?.employeur_nom || "",
    employeur_fonction: prefill?.employeur_fonction || "Président / Directeur Général",
    pilote_nom: prefill?.pilote_nom || "",
    pilote_fonction: prefill?.pilote_fonction || "Responsable RH / QSE",
    intervenants_associes:
      prefill?.intervenants_associes ||
      "SPSTI (Médecin du travail), Briser les Frontières (Conseil organisationnel RPS)",
    subventions_carsat_fipu: prefill?.subventions_carsat_fipu ?? 0,
    notes_internes: prefill?.notes_internes || "",
    est_extrait_blf: prefill?.est_extrait_blf ?? true,
    actions: prefill?.actions || [],
    cse: prefill?.cse || createEmptyCse(),
    inexecutions: prefill?.inexecutions || [],
    created_at: now,
    updated_at: now,
    version: 1,
  };
}

export function buildDemoPapripactDossier(seqNum = 1): PapripactDossier {
  const now = new Date().toISOString();
  return {
    id: `pap-demo-${Date.now()}`,
    reference_dossier: `PAP-2027-${String(seqNum).padStart(3, "0")}`,
    statut_dossier: "En cours",
    raison_sociale: "SAS Atelier Champagne Logistique",
    siret: "81234567800024",
    etablissement_site: "Parc d'Activités Farman, 14 Rue des Compagnons, 51100 Reims",
    effectif_moyen_annuel: 65,
    exercice_annee: 2027,
    duerp_version: "Version 4.2",
    duerp_date_maj: "2027-01-15",
    employeur_nom: "Jean-Marc Lefèvre",
    employeur_fonction: "Directeur Général",
    pilote_nom: "Claire Martin",
    pilote_fonction: "Responsable RH & Référente Prévention (art. L. 4644-1)",
    intervenants_associes:
      "PST 51 (Médecin du travail), CARSAT Nord-Est, Briser les Frontières (Mounir BYAR — Conseil organisationnel RPS)",
    subventions_carsat_fipu: 2500,
    notes_internes:
      "[NOTE INTERNE ADMIN — EXCLUE DU PDF CLIENT] Dossier de démonstration. Piste de déploiement C.O.M.E.S. sur l'équipe exploitation au T2 2027. Éligible OETH −30 % HT.",
    est_extrait_blf: true,
    actions: [
      {
        id: "demo-act-1",
        ordre: 1,
        code_action: "ACT-01",
        categorie_risque: "RPS / Organisationnel",
        facteur_gollac: ["Intensité et temps de travail", "Manque d'autonomie"],
        pilier_comes: "O - Organiser",
        unite_travail: "Encadrement & Administratif",
        risque_identifie:
          "Surcharge mentale, interruptions permanentes (e-mails/appels) et priorités contradictoires en période de pic d'activité.",
        cotation_duerp: "Critique",
        facteur_penibilite_l4161: false,
        mesure_prevention:
          "Diagnostic organisationnel RPS (Grille Score 24 + référentiels Gollac/Karasek) et mise en place de plages de travail protégées (méthode C.O.M.E.S.).",
        conditions_execution:
          "1 demi-journée d'observation terrain + restitution CODIR sous 48 h + 2 ateliers collectifs de 2 h + revue trimestrielle.",
        ressources_mobilisees:
          "DRH (4 h), 6 Managers de proximité (12 h), Consultant Briser les Frontières (2 jours).",
        heures_internes: 16,
        cout_estime_ht: 1500,
        cout_realise_ht: 1500,
        indicateurs_resultat:
          "Progression d'au moins +18 pts sur la Grille Score 24 à J+90 ; réduction de 25 % des interruptions subies mesurées.",
        pilote_action: "Claire Martin (RRH)",
        date_debut: "T1 2027",
        date_echeance: "T2 2027",
        statut_action: "Fait",
        origine_demande: "Diagnostic BLF",
      },
      {
        id: "demo-act-2",
        ordre: 2,
        code_action: "ACT-02",
        categorie_risque: "Management / Formation",
        facteur_gollac: ["Exigences émotionnelles", "Rapports sociaux dégradés"],
        pilier_comes: "C - Clarifier",
        unite_travail: "Exploitation & Relation Clients",
        risque_identifie:
          "Tensions récurrentes liées au flou des responsabilités lors des urgences livraisons et droit à la déconnexion peu respecté.",
        cotation_duerp: "Élevée",
        facteur_penibilite_l4161: false,
        mesure_prevention:
          "Formalisation d'une charte opérationnelle d'escalade et des règles d'hygiène numérique / télétravail (art. L. 1222-9) + sensibilisation des chefs d'équipe.",
        conditions_execution:
          "2 ateliers co-construits avec les chefs d'équipe et représentants du personnel + diffusion de la charte signée à l'ensemble des salariés.",
        ressources_mobilisees:
          "Responsable Exploitation (6 h), 4 Chefs d'équipe (8 h), Élus CSE (4 h), Appui méthodologique BLF (1 jour).",
        heures_internes: 18,
        cout_estime_ht: 1200,
        cout_realise_ht: 600,
        indicateurs_resultat:
          "100 % des managers formés ; taux d'envoi d'emails hors horaires réduit à < 5 % ; baisse de 20 % des arrêts courts (< 15 j).",
        pilote_action: "Claire Martin (RRH)",
        date_debut: "T2 2027",
        date_echeance: "T3 2027",
        statut_action: "En cours",
        origine_demande: "CSE",
      },
      {
        id: "demo-act-3",
        ordre: 3,
        code_action: "ACT-03",
        categorie_risque: "TMS / Ergonomie",
        facteur_gollac: ["Non applicable"],
        pilier_comes: "Hors C.O.M.E.S.",
        unite_travail: "Quais & Préparation de Commandes",
        risque_identifie:
          "Manutentions manuelles répétitives de charges lourdes et bruit ambiant élevé dans la zone d'expédition.",
        cotation_duerp: "Élevée",
        facteur_penibilite_l4161: true,
        mesure_prevention:
          "Acquisition de 2 transpalettes électriques haute levée et pose de cloisons acoustiques modulaires en zone de préparation.",
        conditions_execution:
          "Audit fournisseur + validation ergonomique avec le SPSTI (PST 51) + installation hors horaires de pointe + formation prise en main.",
        ressources_mobilisees:
          "Responsable QSE (10 h), Équipe maintenance (8 h), Prestataire acoustique externe (dossier subvention CARSAT FIPU).",
        heures_internes: 18,
        cout_estime_ht: 5800,
        cout_realise_ht: 0,
        indicateurs_resultat:
          "Réduction du niveau sonore de −8 dB ; zéro AT lié à la manutention sur l'unité Quais sur 12 mois glissants.",
        pilote_action: "Thomas Girard (Resp. QSE)",
        date_debut: "T3 2027",
        date_echeance: "T4 2027",
        statut_action: "Reporté",
        origine_demande: "SPSTI / Médecin du travail",
      },
    ],
    cse: {
      date_transmission_cse: "2027-02-04",
      date_reunion_cse: "2027-02-18",
      reference_pv_cse: "PV-CSE-2027-02 du 18/02/2027",
      avis_cse: "Favorable avec réserves",
      ordre_priorite_cse:
        "Le CSE a demandé de prioriser l'action ACT-01 dès le 1er trimestre compte tenu de la hausse des arrêts courts en fin d'exercice précédent.",
      mesures_supplementaires_cse:
        "Demande d'un point d'étape anonymisé à mi-année (juillet 2027) devant la CSSCT.",
      diff_cse_statut: "Fait",
      diff_cse_date: "2027-02-19",
      diff_spsti_statut: "Fait",
      diff_spsti_date: "2027-02-22",
      diff_inspection_statut: "Fait",
      diff_inspection_emplacement: "Classeur Sécurité Direction & Drive RH (/DUERP-PAPRIPACT/2027)",
      archivage_40ans_statut: "Fait",
      archivage_40ans_ref: "ARCH-DUERP-PAP-2027-V4.2 (Coffret numérique certifié 40 ans)",
      signature_lieu: "Reims",
      signature_date: "2027-02-24",
    },
    inexecutions: [
      {
        id: "demo-inex-1",
        ref_action: "ACT-03",
        origine: "SPSTI",
        intitule_mesure:
          "Pose de cloisons acoustiques modulaires et livraison transpalettes haute levée",
        motif_non_execution:
          "Retard de livraison fournisseur sur les cloisons acoustiques (devis validé en octobre après accord subvention CARSAT FIPU).",
        decision: "Reportée en N+1",
        nouvelle_echeance: "T1 2028",
      },
    ],
    created_at: now,
    updated_at: now,
    version: 1,
  };
}

export function duplicateDossierToNextYear(
  source: PapripactDossier,
  seqNum: number
): PapripactDossier {
  const nextYear = Number(source.exercice_annee) + 1;
  const now = new Date().toISOString();

  // Reporter automatiquement les actions non terminées (statut !== "Fait")
  const carriedActions: PapripactAction[] = (source.actions || [])
    .filter((a) => a.statut_action !== "Fait")
    .map((a, idx) => ({
      ...a,
      id: `act-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      ordre: idx + 1,
      code_action: `ACT-${String(idx + 1).padStart(2, "0")}`,
      statut_action: a.statut_action === "Reporté" ? "À faire" : a.statut_action,
      cout_realise_ht: 0,
      date_debut: `T1 ${nextYear}`,
      date_echeance: `T2 ${nextYear}`,
    }));

  // Alimenter automatiquement l'annexe des inexécutions N-1 pour transparence CSE
  const carriedInexecutions: PapripactInexecution[] = (source.actions || [])
    .filter((a) => a.statut_action !== "Fait")
    .map((a, idx) => {
      const existingReason = (source.inexecutions || []).find(
        (i) => i.ref_action === a.code_action
      )?.motif_non_execution;
      const mappedOrigin: PapripactInexecution["origine"] =
        a.origine_demande === "CSE"
          ? "CSE"
          : a.origine_demande === "Inspection du travail"
          ? "Inspection du travail"
          : a.origine_demande === "SPSTI / Médecin du travail"
          ? "SPSTI"
          : "Employeur";
      return {
        id: `inex-${Date.now()}-${idx}`,
        ref_action: a.code_action,
        origine: mappedOrigin,
        intitule_mesure: a.mesure_prevention || a.risque_identifie || `Action ${a.code_action}`,
        motif_non_execution:
          existingReason ||
          `Action non finalisée sur l'exercice ${source.exercice_annee} (reportée sur ${nextYear} — préciser le motif exact pour le CSE).`,
        decision: "Reportée en N+1",
        nouvelle_echeance: `T2 ${nextYear}`,
      };
    });

  return {
    ...source,
    id: `pap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    reference_dossier: `PAP-${nextYear}-${String(seqNum).padStart(3, "0")}`,
    statut_dossier: "Brouillon",
    exercice_annee: nextYear,
    actions: carriedActions,
    cse: {
      ...createEmptyCse(),
      signature_lieu: source.cse?.signature_lieu || "Reims",
    },
    inexecutions: carriedInexecutions,
    created_at: now,
    updated_at: now,
    version: 1,
  };
}
