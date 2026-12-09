import {
  PAPRIPACT_GLOSSARY,
  PAPRIPACT_HELP_DICTIONARY,
  PAPRIPACT_STEP_BY_STEP_GUIDE,
} from "./papripactHelpDictionary";

export type BlfHelpSection =
  | "entreprise"
  | "module1_score24"
  | "module2_note_duerp"
  | "module3_comes"
  | "module4_ateliers"
  | "module5_individuel"
  | "module6_bilan"
  | "boutons_exports";

export interface BlfHelpItem {
  key: string;
  section: BlfHelpSection;
  title: string;
  purpose: string;
  impact: string;
  example: string;
  insertValue?: string;
  legalRef?: string;
}

export const BLF_HELP_SECTION_LABELS: Record<BlfHelpSection, string> = {
  entreprise: "Fiche Client Unique (Partagée 6 modules)",
  module1_score24: "Module 1 · Diagnostic Flash (Grille Score 24)",
  module2_note_duerp: "Module 2 · Note d'intégration DUERP / PAPRIPACT",
  module3_comes: "Module 3 · Feuille de Route C.O.M.E.S. (90 j)",
  module4_ateliers: "Module 4 · Comptes-Rendus d'Ateliers Collectifs",
  module5_individuel: "Module 5 · Synthèse Individuelle (Verrou RGPD)",
  module6_bilan: "Module 6 · Bilan de Clôture & Impact (+6 mois)",
  boutons_exports: "Boutons d'action & Exports (PDF/XLSX/CSV/XML)",
};

export const BLF_HELP_DICTIONARY: Record<string, BlfHelpItem> = {
  // === FICHE CLIENT UNIQUE ===
  ent_raison_sociale: {
    key: "ent_raison_sociale",
    section: "entreprise",
    title: "Raison sociale (Fiche Client Unique)",
    purpose: "Nom légal officiel de l'entreprise cliente. Saisi une seule fois : met à jour automatiquement les 6 rapports et le dossier PAPRIPACT relié.",
    impact: "En-têtes et pieds de page de tous les PDF, onglets Excel, fichiers XML et nommage normalisé BLF_[Type]_[Entreprise]...",
    example: "SAS Champagne Logistique & Distribution",
    insertValue: "SAS Champagne Logistique & Distribution",
  },
  ent_siret: {
    key: "ent_siret",
    section: "entreprise",
    title: "SIRET établissement (14 chiffres)",
    purpose: "Identifiant unique INSEE de l'établissement. Saisi une seule fois, propagé immédiatement sur tous les rapports et dans le PAPRIPACT.",
    impact: "Pied de page de tous les PDF et nœud <entreprise> du XML d'archivage 40 ans.",
    example: "842 719 350 00018",
    insertValue: "84271935000018",
    legalRef: "Art. L. 4121-3-1",
  },
  ent_site: {
    key: "ent_site",
    section: "entreprise",
    title: "Établissement / Site",
    purpose: "Adresse physique du site audité et accompagné (un dossier par établissement).",
    impact: "Page de garde du Dossier Complet PDF et en-tête de chaque livrable.",
    example: "ZAC Croix-Blandin, 22 Rue des Blancs Monts, 51100 Reims",
    insertValue: "ZAC Croix-Blandin, 22 Rue des Blancs Monts, 51100 Reims",
  },
  ent_effectif: {
    key: "ent_effectif",
    section: "entreprise",
    title: "Effectif moyen annuel",
    purpose: "Détermine le régime légal (PAPRIPACT obligatoire dès 50 salariés, art. L. 4121-3-1 ; liste d'actions DUERP sous 50 salariés) et l'éligibilité OETH (≥ 20 salariés).",
    impact: "Badge réglementaire automatique sur le Hub Client et les PDF.",
    example: "68 salariés",
    insertValue: "68",
    legalRef: "Art. L. 4121-3-1",
  },
  ent_duerp: {
    key: "ent_duerp",
    section: "entreprise",
    title: "DUERP source (Version & Date MAJ)",
    purpose: "Assure la traçabilité légale entre le Document Unique de l'entreprise et les livrables BLF (Note DUERP/PAPRIPACT, Bilan d'Impact).",
    impact: "Repris automatiquement dans le Module 2, le PAPRIPACT et l'archive XML 40 ans.",
    example: "Version 3.4 — MAJ 12/01/2027",
    insertValue: "Version 3.4",
    legalRef: "Art. R. 4121-4",
  },
  ent_dirigeant: {
    key: "ent_dirigeant",
    section: "entreprise",
    title: "Dirigeant / Employeur (Responsable légal)",
    purpose: "Représentant légal de l'entreprise portant seul la responsabilité du DUERP et du PAPRIPACT (art. L. 4121-1).",
    impact: "Bloc de signature officiel sur la Note PAPRIPACT et le Bilan de Clôture PDF.",
    example: "Philippe Delacroix — Président Directeur Général",
    insertValue: "Philippe Delacroix",
    legalRef: "Art. L. 4121-1",
  },
  ent_pilote: {
    key: "ent_pilote",
    section: "entreprise",
    title: "DRH / Pilote prévention",
    purpose: "Référent interne (DRH, QSE ou salarié compétent art. L. 4644-1) qui coordonne la mission avec BLF. Modifier ce champ met à jour tous les rapports.",
    impact: "En-tête des 6 modules, COPIL Feuille de Route et pré-remplissage des actions transférées.",
    example: "Sophie Laurent — Directrice des Ressources Humaines",
    insertValue: "Sophie Laurent",
    legalRef: "Art. L. 4644-1",
  },

  // === MODULE 1 — DIAGNOSTIC FLASH SCORE 24 ===
  m1_type_mesure: {
    key: "m1_type_mesure",
    section: "module1_score24",
    title: "Type de mesure (Initial / Intermédiaire / Final +6 mois)",
    purpose: "Distingue la mesure de départ (T0) de la re-mesure à +6 mois afin que le Module 6 (Bilan d'Impact) calcule automatiquement le gain Delta Score 24.",
    impact: "Sélecteur automatique dans le Bilan de Clôture +6 mois et comparaison Avant/Après.",
    example: "Initial (10/24 en janvier) puis Final_6_mois (18/24 en juillet = +8 pts).",
  },
  m1_unite_travail: {
    key: "m1_unite_travail",
    section: "module1_score24",
    title: "Unité de travail auditée",
    purpose: "Périmètre homogène de postes audité (repris du DUERP) pour garantir une restitution anonymisée (seuil RGPD n ≥ 5).",
    impact: "En-tête du Diagnostic PDF et champ « Unité de travail » lors du transfert 1-clic vers PAPRIPACT.",
    example: "Exploitation, ADV & Encadrement de proximité",
    insertValue: "Exploitation, ADV & Encadrement de proximité",
  },
  m1_participation: {
    key: "m1_participation",
    section: "module1_score24",
    title: "Effectif unité, répondants & taux de participation (%)",
    purpose: "Le taux de participation (Répondants / Effectif × 100) mesure la représentativité statistique du diagnostic présenté au CODIR et au CSE.",
    impact: "KPI méthodologique affiché en page 1 du PDF Diagnostic et dans le classeur Excel.",
    example: "21 répondants sur 24 salariés = 88 % de participation + 8 entretiens terrain.",
  },
  m1_arrets_ref: {
    key: "m1_arrets_ref",
    section: "module1_score24",
    title: "Arrêts courts (< 15 j) & longs (> 30 j) de référence",
    purpose: "Ligne de base absentéisme avant intervention permettant de prouver objectivement la réduction des arrêts dans le Bilan d'Impact +6 mois.",
    impact: "Repère T0 dans le Diagnostic et base de comparaison dans le Module 6.",
    example: "12 arrêts courts (< 15 j) et 3 arrêts longs (> 30 j) sur les 6 mois précédents.",
  },
  m1_score24_echelle: {
    key: "m1_score24_echelle",
    section: "module1_score24",
    title: "Grille Score 24 — Échelle de cotation (0 à 4 par axe Gollac)",
    purpose:
      "Chaque axe aligné sur le Rapport Gollac est noté de 0 à 4 : 0 = absence totale de maîtrise / risque avéré ; 1 = critique (exposition forte, action immédiate) ; 2 = fragile (frictions récurrentes, règles floues) ; 3 = stabilisé (pratiques en place à consolider) ; 4 = maîtrisé et pérenne. Total /24 : 0–8 Zone critique · 9–13 Zone d'alerte · 14–18 Zone de consolidation · 19–24 Zone maîtrisée.",
    impact: "Calcule en direct le Score total (/24), le % de maîtrise, la Zone globale, le graphique à barres/radar et le Delta +6 mois.",
    example: "Axe 1 (Intensité & temps de travail) = 1/4 (Critique) : 42 interruptions/jour sur les chefs d'équipe.",
    insertValue: "Pic de sollicitations non filtrées entre 8h30 et 11h30 ; interruptions fréquentes sur l'encadrement de proximité.",
    legalRef: "Rapport Gollac (INRS/DARES) & Grille Score 24 BLF",
  },
  m1_preconisations: {
    key: "m1_preconisations",
    section: "module1_score24",
    title: "Préconisations prioritaires (Horizon 90 jours)",
    purpose: "Traduit les constats Score 24 en recommandations concrètes reliées à un axe Gollac et à un pilier C.O.M.E.S.",
    impact: "Converties en 1 clic en chantiers C.O.M.E.S. (Module 3) et en actions budgétées PAPRIPACT (Module 2) sans aucune ressaisie.",
    example: "P1 · O - Organiser : Instaurer un créneau protégé 9h00–10h30 et une règle de triage des urgences.",
    insertValue: "Instaurer un créneau quotidien protégé (9h00–10h30) et une règle formalisée de triage des urgences.",
  },
  m1_btn_transfer: {
    key: "m1_btn_transfer",
    section: "boutons_exports",
    title: "Bouton « Transférer vers C.O.M.E.S. & PAPRIPACT »",
    purpose: "Passerelle 1-clic anti-ressaisie : convertit automatiquement les préconisations du Diagnostic Score 24 en chantiers 90 jours dans la Feuille de Route C.O.M.E.S. (Module 3) ET en actions RPS budgétées dans le dossier PAPRIPACT relié (Module 2).",
    impact: "Met à jour en une action le Module 3, le Module 2 et le PAPRIPACT sans doublon.",
    example: "Transférer les 3 préconisations du diagnostic initial 10/24 vers la feuille de route T1–T2 2027.",
  },
  m1_synthese: {
    key: "m1_synthese",
    section: "module1_score24",
    title: "Synthèse exécutive Direction",
    purpose: "Résumé décisionnel en 4–6 lignes destiné au PDG/DRH et au CSE (chiffre Score 24, zone globale, 2 leviers prioritaires).",
    impact: "Affiché en encadré principal sur la page 1 du PDF Diagnostic.",
    example: "Avec un Score 24 initial de 10/24 (Zone d'alerte), l'audit révèle une usure concentrée sur les interruptions et le flou ADV/Exploitation.",
    insertValue: "Avec un Score 24 initial de 10/24 (Zone d'alerte organisationnelle), l'audit met en évidence deux leviers prioritaires à fort impact rapide via la méthode C.O.M.E.S.",
  },

  // === MODULE 2 — NOTE D'INTÉGRATION DUERP / PAPRIPACT ===
  m2_selection: {
    key: "m2_selection",
    section: "module2_note_duerp",
    title: "Sélection intelligente des actions PAPRIPACT (Volet RPS)",
    purpose: "Extrait automatiquement les actions RPS / Organisationnelles depuis le module PAPRIPACT du client (aucune ressaisie). Cochez/décochez librement les lignes à inclure dans la note remise au DRH.",
    impact: "Recalcule le nombre d'actions RPS, le total heures internes, le budget HT volet BLF et la répartition par pilier C.O.M.E.S.",
    example: "ACT-01 (1 400 € HT) + ACT-02 (1 000 € HT) = 2 actions RPS, 24 h internes, 2 400 € HT.",
  },
  m2_vigilance_cse: {
    key: "m2_vigilance_cse",
    section: "module2_note_duerp",
    title: "Points de vigilance CSE & Délimitation",
    purpose: "Rappelle à l'employeur l'obligation de consultation annuelle du CSE (PV requis pour marchés publics et subventions, art. L. 2312-27) et la couverture exclusive du volet organisationnel/RPS.",
    impact: "Encadré réglementaire sur la Note PDF (A4 Paysage).",
    example: "PV-CSE-2027-01 à conserver avec le PAPRIPACT global ; volet strictement hors risques techniques/physiques.",
    legalRef: "Art. L. 2312-27",
  },
  m2_btn_copy_table: {
    key: "m2_btn_copy_table",
    section: "boutons_exports",
    title: "Bouton « Copier le tableau prêt pour Excel / Word »",
    purpose: "Copie dans le presse-papiers le tableau propre (HTML + TSV tabulé) des actions RPS sélectionnées pour que le DRH puisse le coller directement dans son propre DUERP Excel ou Word.",
    impact: "Gain de temps immédiat pour le client sans retraitement.",
    example: "Coller directement dans l'onglet « Plan d'actions RPS » du DUERP client.",
  },

  // === MODULE 3 — FEUILLE DE ROUTE C.O.M.E.S. (90 JOURS) ===
  m3_cible: {
    key: "m3_cible",
    section: "module3_comes",
    title: "Score 24 initial → cible & Objectif absentéisme",
    purpose: "Fixe un contrat d'objectifs mesurable sur 90 jours (pré-rempli depuis le Diagnostic Initial) qui servira de référence dans le Bilan d'Impact +6 mois.",
    impact: "Bandeau KPI de la Feuille de Route PDF et critère « Cible atteinte » dans le Module 6.",
    example: "Score 24 : 10/24 → 16/24 · Objectif : −20 % d'arrêts courts (< 15 j).",
    insertValue: "−20 % d'arrêts courts (< 15 j) à +6 mois",
  },
  m3_copils: {
    key: "m3_copils",
    section: "module3_comes",
    title: "Jalons COPIL Flash 30 min (J+30 / J+60 / J+90)",
    purpose: "Rythme la gouvernance direction/RH en 3 points d'arbitrage courts pour sécuriser l'exécution des chantiers sans lourdeur.",
    impact: "Tableau de gouvernance sur la Feuille de Route PDF (A4 Paysage).",
    example: "J+30 (03/03/2027) : PDG, DRH, BLF — Validation RACI & créneaux protégés.",
  },
  m3_chantiers: {
    key: "m3_chantiers",
    section: "module3_comes",
    title: "Chantiers C.O.M.E.S. & Frise S1 à S12",
    purpose: "Décline les 5 piliers C.O.M.E.S. en livrables datés (semaines S1 à S12), pilotés par un responsable client et validés par un critère objectif.",
    impact: "Génère automatiquement la frise chronologique (Timeline 90 jours) dans l'admin et le PDF A4 Paysage, + taux d'avancement (% validés).",
    example: "O - Organiser · S5 : Plages protégées 9h00–10h30 (Critère : respect >= 80 % sur 4 semaines).",
  },

  // === MODULE 4 — COMPTE-RENDU D'ATELIER COLLECTIF ===
  m4_atelier_info: {
    key: "m4_atelier_info",
    section: "module4_ateliers",
    title: "Identification atelier & Confidentialité collective",
    purpose: "Consigne les paramètres factuels de l'atelier (date, horaires, piliers C.O.M.E.S., présence par fonctions sans noms nominatifs si souhaité).",
    impact: "En-tête du CR PDF (A4 Portrait) accompagné de la mention obligatoire de confidentialité collective.",
    example: "Atelier n° 1 — Régulation des urgences · 6/6 présents (1 DRH, 1 Resp. Expl., 1 Resp. ADV, 3 Chefs d'équipe).",
    insertValue: "1 DRH, 1 Responsable Exploitation, 1 Responsable ADV, 3 Chefs d'équipe",
  },
  m4_irritants: {
    key: "m4_irritants",
    section: "module4_ateliers",
    title: "Irritants organisationnels identifiés et tranchés",
    purpose: "Liste uniquement les frictions factuelles d'organisation (jamais de mise en cause nominative) pour objectiver les décisions prises.",
    impact: "Section 1 du Compte-Rendu PDF remis aux participants et à la direction.",
    example: "Modifications de commandes par téléphone en plein chargement (7 reprises/matinée).",
    insertValue: "Modifications de commandes transmises par téléphone en plein chargement",
  },
  m4_regles: {
    key: "m4_regles",
    section: "module4_ateliers",
    title: "Règles du jeu actées collectivement",
    purpose: "Formalise les accords concrets avec date d'effet et périmètre d'application (engagement collectif mesurable).",
    impact: "Section 2 du CR PDF et référence pour les audits de maintien.",
    example: "Effet 22/02/2027 : Gel des modifications après 16h00 la veille (ADV & Quais).",
    insertValue: "Gel des modifications de chargement après 16h00 la veille (sauf validation unique Resp. Exploitation).",
  },
  m4_actions_inter: {
    key: "m4_actions_inter",
    section: "module4_ateliers",
    title: "Plan d'actions inter-ateliers",
    purpose: "Assigne les micro-actions à réaliser avant le prochain atelier (qui fait quoi pour quand).",
    impact: "Section 3 du CR PDF et export CSV/XLSX.",
    example: "Afficher la matrice d'escalade 1 page dans les bureaux ADV et Quais (Resp. ADV — 24/02/2027).",
  },

  // === MODULE 5 — SYNTHÈSE ACCOMPAGNEMENT INDIVIDUEL (VERROU RGPD) ===
  m5_zone_privee: {
    key: "m5_zone_privee",
    section: "module5_individuel",
    title: "Zone A — Notes privées consultant (STRICTEMENT EXCLUE)",
    purpose:
      "Espace de travail strictement confidentiel du consultant. Risque juridique & RGPD majeur : aucune donnée personnelle, familiale ou de santé ne doit jamais être transmise à l'employeur (secret professionnel, RGPD art. 9 données de santé, déontologie BLF non médicale).",
    impact: "Verrou technique absolu : ce champ n'est JAMAIS inclus dans aucun des 4 exports (PDF, XLSX, CSV, XML) ni dans le Dossier Compilé.",
    example: "Notes internes de préparation de séance (uniquement visibles par vous dans l'Admin 2FA).",
    legalRef: "RGPD Art. 9 & Déontologie BLF",
  },
  m5_zone_validee: {
    key: "m5_zone_validee",
    section: "module5_individuel",
    title: "Zone B — Restitution validée exportable RH",
    purpose: "Consigne exclusivement des éléments 100 % organisationnels et opérationnels (leviers de priorisation/flux mis en place + aménagements de poste recommandés à l'employeur).",
    impact: "Seule zone publiée dans le PDF Restitution RH et dans l'archive XML (uniquement après validation salarié).",
    example: "Routine matinale en 3 blocs ; sanctuarisation du créneau de planification 9h00–10h30.",
    insertValue: "Mise en place d'une routine matinale de priorisation en 3 blocs et trame de point hebdomadaire N+1.",
  },
  m5_volet_hors_champ: {
    key: "m5_volet_hors_champ",
    section: "module5_individuel",
    title: "Volet hors champ organisationnel (2 formulations neutres imposées)",
    purpose: "Supprime tout risque de mention médicale ou clinique en imposant une liste fermée à 2 formulations juridiquement neutres.",
    impact: "Imprimé tel quel dans le PDF Restitution RH ; garantit la ligne de démarcation non médicale de BLF.",
    example: "Option A : « Aucun besoin d'orientation externe exprimé au terme des séances. »",
  },
  m5_verrou_validation: {
    key: "m5_verrou_validation",
    section: "module5_individuel",
    title: "Verrou obligatoire « Validé par le salarié »",
    purpose:
      "Garantie éthique et RGPD incontournable : tant que le salarié n'a pas relu et approuvé sa synthèse (case cochée + date), le bouton « Exporter PDF Restitution RH » est verrouillé (et l'API renvoie HTTP 403). Seul un PDF « Brouillon relecture salarié » avec filigrane NE PAS TRANSMETTRE est accessible.",
    impact: "Débloque l'export PDF Restitution RH et l'inclusion dans le Dossier Compilé / XML.",
    example: "Validé le 18/04/2027 par Camille Moreau avant remise RH le 20/04/2027.",
    legalRef: "Transparence RGPD & Consentement",
  },

  // === MODULE 6 — BILAN DE CLÔTURE & MESURE D'IMPACT (+6 MOIS) ===
  m6_delta_score24: {
    key: "m6_delta_score24",
    section: "module6_bilan",
    title: "Delta Score 24 Avant / Après (+6 mois)",
    purpose:
      "Agrège automatiquement le Diagnostic Initial (T0) et le Diagnostic Final (T+6 mois) pour démontrer objectivement la réduction des facteurs RPS devant le CODIR et le CSE (obligation d'indicateurs de résultat de l'art. L. 4121-3-1).",
    impact: "Génère le tableau comparatif 6 axes, le graphique Avant/Après et le calcul du gain global dans le PDF et le Classeur Excel consolidé.",
    example: "10/24 → 18/24 (+8 pts, objectif 16/24 dépassé).",
    legalRef: "Art. L. 4121-3-1 (indicateurs de résultat)",
  },
  m6_indicateurs_rh: {
    key: "m6_indicateurs_rh",
    section: "module6_bilan",
    title: "Indicateurs RH Avant / Après & PAPRIPACT",
    purpose: "Croise les données réelles d'exécution/budget du PAPRIPACT avec l'évolution mesurée de l'absentéisme (arrêts courts/longs) et de la tenue des rituels C.O.M.E.S.",
    impact: "Constitue la preuve chiffrée de ROI présentable en plénière CSE.",
    example: "Arrêts courts : 12 → 8 (−33,3 %) · Budget PAPRIPACT respecté : 2 400 € / 2 400 € HT (100 % réalisé).",
  },
  m6_recommandations_n1: {
    key: "m6_recommandations_n1",
    section: "module6_bilan",
    title: "Points de vigilance dérive & Recommandations N+1",
    purpose: "Identifie les risques de retour en arrière (nouveaux recrutements, pics saisonniers) et propose les suites logiques (extension à une autre unité, audit maintien avant CSE N+1).",
    impact: "Section de clôture du Bilan PDF et levier naturel de continuité commerciale annuelle.",
    example: "Étendre C.O.M.E.S. à l'unité Quais au T1 2028 + audit flash de maintien avant CSE.",
    insertValue: "1) Étendre C.O.M.E.S. à une seconde unité de travail au T1 N+1. 2) Programmer un audit flash de maintien (1/2 journée) avant la consultation annuelle CSE.",
  },

  // === BOUTONS & EXPORTS GLOBAUX ===
  btn_demo_suite: {
    key: "btn_demo_suite",
    section: "boutons_exports",
    title: "Bouton « Charger le dossier de démonstration complet (6 rapports) »",
    purpose: "Crée en 1 clic l'entreprise fil rouge « SAS Champagne Logistique & Distribution (68 sal., Reims) » complète avec ses 6 rapports interconnectés + son dossier PAPRIPACT relié.",
    impact: "Permet de tester immédiatement tous les calculs, graphiques, verrous et exports PDF/XLSX/CSV/XML.",
    example: "Diagnostic 10/24 → 18/24 (+8 pts), 2 actions PAPRIPACT (2 400 € HT), −33,3 % arrêts courts.",
  },
  btn_compiled_pdf: {
    key: "btn_compiled_pdf",
    section: "boutons_exports",
    title: "Bouton « Dossier Complet PDF (Compilé) »",
    purpose: "Permet de cocher les rapports souhaités (Diagnostic, Note PAPRIPACT, Feuille de Route, Ateliers, Synthèses validées, Bilan d'Impact) pour générer un PDF unique relié avec page de garde et sommaire automatique.",
    impact: "Remise direction / CSE clé en main en 1 seul fichier PDF institutionnel (zéro note privée).",
    example: "Compiler Diagnostic + Note PAPRIPACT + Feuille de Route + Bilan d'Impact pour le CODIR.",
  },
  btn_consolidated_xlsx: {
    key: "btn_consolidated_xlsx",
    section: "boutons_exports",
    title: "Bouton « Classeur Mission (.xlsx) »",
    purpose: "Exporte un classeur Excel consolidé multi-onglets (Synthese_Client, Diagnostic_Score24, Feuille_Route_COMES, Ateliers, Bilan_Impact) avec vraies formules dynamiques entre onglets. Exclut strictement les notes privées.",
    impact: "Télécharge BLF_Classeur_Mission_[Entreprise]_[Annee]_[Date].xlsx.",
    example: "Fichier de pilotage complet partageable au DRH.",
  },
  btn_mission_xml: {
    key: "btn_mission_xml",
    section: "boutons_exports",
    title: "Bouton « Archive XML Mission (40 ans) »",
    purpose: "Génère le fichier XML structuré <blf_dossier_mission version=\"1.0\"> conforme à l'archivage pérenne 40 ans et à l'interopérabilité SIRH (inclut uniquement les synthèses individuelles validées, sans zone privée).",
    impact: "Télécharge BLF_Dossier_Mission_[Entreprise]_[Annee]_[Date].xml.",
    example: "Archivage coffre-fort numérique DUERP/PAPRIPACT.",
  },
  btn_export_module: {
    key: "btn_export_module",
    section: "boutons_exports",
    title: "Boutons d'export du rapport actif (PDF / XLSX / CSV / XML)",
    purpose: "Exporte uniquement le rapport de l'onglet en cours dans son format de page optimal (Portrait pour Diagnostic/Atelier/Individuel/Bilan ; Paysage pour Note PAPRIPACT/Feuille de Route).",
    impact: "Téléchargement immédiat au nommage normalisé BLF_[TypeRapport]_[Entreprise]_[Annee]_[Date].[ext].",
    example: "Exporter le PDF A4 Portrait du Diagnostic Score 24 ou le CSV des chantiers C.O.M.E.S.",
  },
};

export const BLF_UNIFIED_GLOSSARY = [
  ...PAPRIPACT_GLOSSARY,
  {
    term: "Échelle Grille Score 24 (0 à 4 par axe Gollac)",
    definition:
      "0 = Risque avéré / absence de maîtrise · 1 = Critique · 2 = Fragile · 3 = Stabilisé · 4 = Maîtrisé. Somme sur 24 : 0–8 Zone critique · 9–13 Zone d'alerte organisationnelle · 14–18 Zone de consolidation · 19–24 Zone maîtrisée.",
  },
  {
    term: "Verrou déontologique Module 5 (Accompagnement individuel)",
    definition:
      "Séparation technique absolue entre les notes privées du consultant (jamais exportées) et la synthèse organisationnelle exportable RH, qui requiert la validation préalable datée du salarié avant tout export PDF RH.",
  },
];

export const BLF_MISSION_STEP_BY_STEP = [
  {
    step: 1,
    title: "Renseigner la Fiche Client Unique (une seule fois)",
    detail: "Saisissez Raison sociale, SIRET, Site, Effectif, DUERP source, Dirigeant et DRH/Pilote. Toute modification se propage automatiquement sur les 6 modules et sur le PAPRIPACT relié.",
  },
  {
    step: 2,
    title: "Réaliser le Diagnostic Flash — Grille Score 24 (Module 1)",
    detail: "Cotez les 6 axes Gollac de 0 à 4 avec constats anonymisés, saisissez vos préconisations 90 jours puis cliquez sur « Transférer vers C.O.M.E.S. & PAPRIPACT » pour zéro ressaisie.",
  },
  {
    step: 3,
    title: "Extraire la Note DUERP/PAPRIPACT & piloter la Feuille de Route 90 j (Modules 2 & 3)",
    detail: "Ajustez la sélection d'actions RPS dans la Note (copiable 1-clic dans Excel/Word) et suivez vos chantiers S1–S12 et COPIL J+30/J+60/J+90 sur la frise chronologique.",
  },
  {
    step: 4,
    title: "Consigner les Ateliers Collectifs & Accompagnements Individuels (Modules 4 & 5)",
    detail: "Rédigez vos CR décisionnels sans propos nominatifs. En suivi individuel, gardez vos notes en Zone A privée et cochez « Validé par le salarié » après relecture pour débloquer le PDF RH.",
  },
  {
    step: 5,
    title: "Prouver le ROI (+6 mois) & Compiler le Dossier Complet (Module 6)",
    detail: "Saisissez le Diagnostic Final (+6 mois) : le Bilan d'Impact calcule automatiquement le Delta Score 24, croise les budgets PAPRIPACT et exporte le Dossier Complet PDF relié + Classeur Excel + XML 40 ans.",
  },
];

export { PAPRIPACT_HELP_DICTIONARY, PAPRIPACT_STEP_BY_STEP_GUIDE };
