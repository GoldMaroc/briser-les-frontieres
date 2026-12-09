export type HelpCategory = "identification" | "actions" | "cse" | "buttons";

export interface PapripactHelpItem {
  key: string;
  category: HelpCategory;
  title: string;
  purpose: string;
  impact: string;
  example: string;
  /** Valeur brute insérable dans le champ texte si l'utilisateur clique sur « Insérer cet exemple » */
  insertValue?: string;
  legalRef?: string;
}

export const PAPRIPACT_HELP_DICTIONARY: Record<string, PapripactHelpItem> = {
  // ============================================================================
  // BLOC A — IDENTIFICATION & GOUVERNANCE
  // ============================================================================
  reference_dossier: {
    key: "reference_dossier",
    category: "identification",
    title: "Référence dossier",
    purpose:
      "Identifiant unique interne et d'archivage du PAPRIPACT (généré automatiquement, ex. PAP-2027-001). Facilite la traçabilité pluriannuelle sur 40 ans aux côtés du DUERP.",
    impact: "Affichée dans l'en-tête du PDF client, les 4 exports (XLSX/CSV/XML) et le suivi d'archives.",
    example: "PAP-2027-001",
    insertValue: "PAP-2027-001",
    legalRef: "Art. R. 4121-4 (conservation 40 ans)",
  },
  statut_dossier: {
    key: "statut_dossier",
    category: "identification",
    title: "Statut du dossier",
    purpose:
      "Indique le niveau d'avancement administratif du programme : Brouillon, En cours, Soumis au CSE, Validé ou Archivé.",
    impact: "Affiché sur la couverture PDF, dans la liste multi-dossiers et dans le XML d'archivage.",
    example: "Soumis au CSE (avant validation officielle) puis Validé après PV CSE.",
  },
  raison_sociale: {
    key: "raison_sociale",
    category: "identification",
    title: "Raison sociale",
    purpose:
      "Nom légal officiel de l'entreprise tel qu'il figure sur l'extrait Kbis et l'avis de situation SIRENE. Champ obligatoire.",
    impact: "Nomme les fichiers exportés (PAPRIPACT_RaisonSociale_2027...) et figure en pied de page de chaque page PDF.",
    example: "SAS Atelier Champagne Logistique",
    insertValue: "SAS Atelier Champagne Logistique",
  },
  siret: {
    key: "siret",
    category: "identification",
    title: "SIRET (14 chiffres)",
    purpose:
      "Identifiant unique de l'établissement (9 chiffres SIREN + 5 chiffres NIC). La loi impose un PAPRIPACT distinct par établissement.",
    impact: "Validé sur 14 chiffres, contrôlé dans le score de complétude légale et imprimé dans le pied de page PDF et le XML.",
    example: "812 345 678 00024",
    insertValue: "81234567800024",
    legalRef: "Art. L. 4121-3-1",
  },
  etablissement_site: {
    key: "etablissement_site",
    category: "identification",
    title: "Établissement / Site concerné",
    purpose:
      "Adresse physique complète et nom du site couvert par ce programme de prévention (un PAPRIPACT par établissement).",
    impact: "Tableau d'identification page 1 du PDF, onglet 1 Excel et nœud <etablissement> du XML.",
    example: "Parc d'Activités Farman, 14 Rue des Compagnons, 51100 Reims",
    insertValue: "Parc d'Activités Farman, 14 Rue des Compagnons, 51100 Reims",
  },
  effectif_moyen_annuel: {
    key: "effectif_moyen_annuel",
    category: "identification",
    title: "Effectif moyen annuel",
    purpose:
      "Nombre moyen de salariés sur l'établissement. Détermine automatiquement le régime légal applicable : PAPRIPACT formel obligatoire dès 50 salariés ; liste d'actions de prévention consignée dans le DUERP sous 50 salariés.",
    impact: "Déclenche le badge juridique automatique et figure sur le PDF et dans les métadonnées Excel/XML.",
    example: "65 salariés (déclenche le régime PAPRIPACT obligatoire art. L. 4121-3-1).",
    insertValue: "65",
    legalRef: "Art. L. 4121-3-1 (seuil 50 salariés)",
  },
  exercice_annee: {
    key: "exercice_annee",
    category: "identification",
    title: "Exercice (Année)",
    purpose:
      "Année civile couverte par le programme annuel de prévention (ex. 2027). Permet de gérer l'historique pluriannuel et la duplication N → N+1.",
    impact: "Titre principal du PDF, nom des fichiers exportés et référence d'archivage.",
    example: "2027",
    insertValue: "2027",
  },
  duerp_version: {
    key: "duerp_version",
    category: "identification",
    title: "Version du DUERP source",
    purpose:
      "Assure la traçabilité juridique obligatoire entre l'évaluation des risques (DUERP) et le plan d'actions annuel (PAPRIPACT).",
    impact: "Vérifié dans le taux de complétude légale et affiché en page 1 du PDF et dans le XML.",
    example: "Version 4.2",
    insertValue: "Version 4.2",
    legalRef: "Art. L. 4121-3-1",
  },
  duerp_date_maj: {
    key: "duerp_date_maj",
    category: "identification",
    title: "Date de mise à jour du DUERP",
    purpose:
      "Date exacte de la dernière actualisation du Document Unique d'Évaluation des Risques Professionnels sur laquelle s'appuie ce PAPRIPACT.",
    impact: "Contrôlée dans la complétude légale, affichée sur le PDF et dans l'onglet 1 Excel.",
    example: "15/01/2027",
    insertValue: "2027-01-15",
    legalRef: "Art. R. 4121-2",
  },
  employeur_nom: {
    key: "employeur_nom",
    category: "identification",
    title: "Nom du représentant légal (Employeur)",
    purpose:
      "Identifie la personne physique portant la responsabilité légale de la sécurité et de la santé au travail (art. L. 4121-1).",
    impact: "Imprimé dans l'en-tête d'identification et dans le bloc officiel de signature du PDF et d'Excel.",
    example: "Jean-Marc Lefèvre",
    insertValue: "Jean-Marc Lefèvre",
    legalRef: "Art. L. 4121-1",
  },
  employeur_fonction: {
    key: "employeur_fonction",
    category: "identification",
    title: "Fonction du représentant légal",
    purpose: "Qualité statutaire du signataire officiel (Président, Directeur Général, Gérant, Directeur d'établissement).",
    impact: "Affichée sous le nom du signataire dans le PDF et l'onglet 3 Excel.",
    example: "Directeur Général",
    insertValue: "Directeur Général",
  },
  pilote_nom: {
    key: "pilote_nom",
    category: "identification",
    title: "Pilote / Référent prévention",
    purpose:
      "Salarié compétent désigné par l'employeur (art. L. 4644-1), DRH ou Responsable QSE chargé d'animer et de suivre l'exécution du PAPRIPACT.",
    impact: "Tableau d'identification PDF, onglet 1 Excel et contrôle de complétude légale.",
    example: "Claire Martin",
    insertValue: "Claire Martin",
    legalRef: "Art. L. 4644-1",
  },
  pilote_fonction: {
    key: "pilote_fonction",
    category: "identification",
    title: "Fonction du pilote prévention",
    purpose: "Rôle opérationnel du référent en charge du suivi trimestriel des mesures.",
    impact: "Tableau de gouvernance PDF, XLSX et XML.",
    example: "Responsable RH & Référente Prévention (art. L. 4644-1)",
    insertValue: "Responsable RH & Référente Prévention",
  },
  intervenants_associes: {
    key: "intervenants_associes",
    category: "identification",
    title: "Intervenants associés",
    purpose:
      "Liste les acteurs internes et externes consultés ou mobilisés : SPSTI (Médecin du travail), CARSAT, Briser les Frontières (appui organisationnel RPS), IPRP partenaire, CSE/CSSCT.",
    impact: "Prouve la pluridisciplinarité de la démarche devant le CSE et l'Inspection du travail (PDF/XLSX/XML).",
    example: "PST 51 (Médecin du travail), CARSAT Nord-Est, Briser les Frontières (Conseil organisationnel RPS)",
    insertValue: "SPSTI (Médecin du travail), CARSAT Nord-Est, Briser les Frontières (Conseil organisationnel RPS)",
    legalRef: "Art. L. 4121-3",
  },
  subventions_carsat_fipu: {
    key: "subventions_carsat_fipu",
    category: "identification",
    title: "Subventions CARSAT / FIPU (€ HT)",
    purpose:
      "Montant total des aides financières sollicitées ou obtenues (Subvention Prévention TPE/PME, FIPU, aides branche) déduit du budget prévisionnel brut.",
    impact: "Calcule automatiquement le KPI « Reste à charge net estimé » dans l'admin, le PDF et la formule Excel.",
    example: "2 500 € HT",
    insertValue: "2500",
  },
  est_extrait_blf: {
    key: "est_extrait_blf",
    category: "identification",
    title: "Mode « Extrait Volet Organisationnel & RPS (BLF) »",
    purpose:
      "Activé par défaut : affiche en en-tête du PDF client la mention « Extrait — Volet Organisationnel & RPS à intégrer au PAPRIPACT global par l'employeur ». À désactiver uniquement si l'entreprise consolide l'intégralité de son PAPRIPACT (technique, chimique, RPS, TMS) dans ce dossier.",
    impact: "Modifie le sous-titre officiel en haut de la page 1 du PDF et la balise XML correspondante.",
    example: "Activé (Oui) lors d'une mission de conseil RPS Briser les Frontières.",
  },
  notes_internes: {
    key: "notes_internes",
    category: "identification",
    title: "Notes internes Admin (Privées — EXCLUES du PDF)",
    purpose:
      "Zone de mémo commercial et opérationnel réservée à Briser les Frontières (opportunités C.O.M.E.S., contexte dirigeant, éligibilité OETH −30 % HT).",
    impact: "Sauvegardée en base sécurisée 2FA mais STRICTEMENT EXCLUE du PDF livrable remis à l'entreprise et au CSE.",
    example: "Relancer DRH en juin pour déploiement C.O.M.E.S. équipe exploitation. Éligible OETH −30 % HT.",
    insertValue: "Piste de suivi J+90 à proposer au CODIR. Éligible OETH −30 % HT (art. D. 5212-22).",
  },

  // ============================================================================
  // BLOC B — PROGRAMME ANNUEL DES MESURES (19 CHAMPS)
  // ============================================================================
  code_action: {
    key: "code_action",
    category: "actions",
    title: "Code Action",
    purpose: "Référence courte séquentielle (ACT-01, ACT-02...) permettant de lier chaque mesure au tableau CSE et à l'annexe des inexécutions.",
    impact: "Colonne 1 du tableau PDF, clé d'identifiant dans le XML et lien automatique avec l'annexe des reports.",
    example: "ACT-01",
    insertValue: "ACT-01",
  },
  categorie_risque: {
    key: "categorie_risque",
    category: "actions",
    title: "Catégorie de risque",
    purpose: "Classe l'action par grande famille de risques afin d'analyser la ventilation budgétaire et de présenter une vue synthétique au CODIR/CSE.",
    impact: "Alimente le graphique « Budget Prévu vs Réalisé par catégorie », le PDF et les formules SUMIF d'Excel.",
    example: "RPS / Organisationnel",
  },
  facteur_gollac: {
    key: "facteur_gollac",
    category: "actions",
    title: "Facteur(s) Gollac (RPS)",
    purpose:
      "Rattache l'action aux 6 familles officielles de facteurs de risques psychosociaux reconnues par l'INRS, la DARES et le ministère du Travail (rapport Gollac). Multi-choix autorisé.",
    impact: "Crédibilise l'analyse RPS devant le CSE, le médecin du travail et l'Inspection du travail.",
    example: "Intensité et temps de travail ; Manque d'autonomie",
  },
  pilier_comes: {
    key: "pilier_comes",
    category: "actions",
    title: "Pilier Méthode C.O.M.E.S.",
    purpose: "Relie la mesure à l'un des 5 piliers opérationnels de la méthode Briser les Frontières (Clarifier, Organiser, Maîtriser, Énergiser, Stabiliser).",
    impact: "Affiché dans le tableau des actions (PDF/XLSX/XML) et détaillé dans l'onglet 4 Guide Méthodologique d'Excel.",
    example: "O - Organiser",
  },
  unite_travail: {
    key: "unite_travail",
    category: "actions",
    title: "Unité de travail (DUERP)",
    purpose: "Groupe homogène de salariés exposés aux mêmes conditions de travail, repris à l'identique du DUERP de l'entreprise.",
    impact: "Démontre la cohérence directe entre le DUERP et le PAPRIPACT (obligatoire en cas de contrôle).",
    example: "Encadrement & Administratif",
    insertValue: "Encadrement & Administratif",
    legalRef: "Art. R. 4121-1",
  },
  risque_identifie: {
    key: "risque_identifie",
    category: "actions",
    title: "Risque identifié (DUERP)",
    purpose: "Description factuelle et précise du danger ou de la friction organisationnelle évaluée dans le DUERP.",
    impact: "Justifie la pertinence de la mesure de prévention face au risque source (PDF/XLSX/CSV/XML).",
    example: "Surcharge mentale, interruptions permanentes et priorités contradictoires en période de pic.",
    insertValue: "Surcharge mentale, interruptions permanentes (e-mails/appels) et priorités contradictoires en période de pic.",
  },
  cotation_duerp: {
    key: "cotation_duerp",
    category: "actions",
    title: "Cotation DUERP",
    purpose: "Niveau de criticité issu du DUERP (Critique, Élevée, Modérée, Faible) permettant de justifier l'ordre de priorité devant le CSE.",
    impact: "Code couleur visuel dans l'interface, badges PDF et mise en forme conditionnelle Excel.",
    example: "Élevée (ou Critique pour les risques urgents).",
  },
  facteur_penibilite_l4161: {
    key: "facteur_penibilite_l4161",
    category: "actions",
    title: "Facteur de pénibilité (Art. L. 4161-1)",
    purpose:
      "Indique si l'action vise à prévenir un ou plusieurs des 10 facteurs de risques professionnels au titre de la pénibilité (manutention manuelle, postures pénibles, vibrations, bruit, travail de nuit/posté, températures extrêmes...).",
    impact: "Mention expressément exigée par l'art. L. 4121-3-1 dans le PAPRIPACT. Affichée dans les 4 exports.",
    example: "Non (risque purement organisationnel) ou Oui (manutention de charges / bruit).",
    legalRef: "Art. L. 4121-3-1 & L. 4161-1",
  },
  mesure_prevention: {
    key: "mesure_prevention",
    category: "actions",
    title: "Mesure de prévention détaillée",
    purpose:
      "Action concrète, opérationnelle et priorisée à la source (principes généraux de prévention art. L. 4121-2) pour éliminer ou réduire le risque identifié.",
    impact: "Cœur du programme annuel présenté au CSE ; champ vérifié dans la complétude légale.",
    example: "Diagnostic organisationnel RPS (Grille Score 24) et mise en place de plages protégées (méthode C.O.M.E.S.).",
    insertValue: "Diagnostic organisationnel RPS (Grille Score 24) et ateliers opérationnels C.O.M.E.S.",
    legalRef: "Art. L. 4121-2 & L. 4121-3-1",
  },
  conditions_execution: {
    key: "conditions_execution",
    category: "actions",
    title: "Conditions d'exécution",
    purpose:
      "Précise concrètement comment l'action sera déployée : étapes, participants, périmètre, fréquence et livrables attendus. Mention obligatoire dans le PAPRIPACT.",
    impact: "Vérifiée par la jauge de complétude légale ; publiée dans les 4 exports.",
    example: "1 entretien diagnostic + 2 ateliers managers de 2 h + feuille de route trimestrielle.",
    insertValue: "1 demi-journée diagnostic terrain + restitution CODIR 48 h + 2 ateliers managers de 2 h + revue trimestrielle.",
    legalRef: "Art. L. 4121-3-1",
  },
  ressources_mobilisees: {
    key: "ressources_mobilisees",
    category: "actions",
    title: "Ressources mobilisées",
    purpose:
      "Détaille les moyens humains internes, matériels et prestataires externes alloués à la mesure. Mention obligatoire.",
    impact: "Prouve le sérieux de l'engagement employeur devant le CSE et l'Inspection du travail.",
    example: "DRH (4 h), Managers (6 h), Consultant Briser les Frontières (2 jours).",
    insertValue: "DRH (4 h), Managers de proximité (6 h), Consultant Briser les Frontières (2 jours).",
    legalRef: "Art. L. 4121-3-1",
  },
  heures_internes: {
    key: "heures_internes",
    category: "actions",
    title: "Heures internes mobilisées",
    purpose: "Estimation du temps cumulé des salariés internes (direction, RH, managers, élus) consacré à cette mesure (en heures décimales).",
    impact: "Additionné dans le KPI « Total heures internes », la ligne TOTAL du PDF et la formule SUM d'Excel.",
    example: "16 h",
    insertValue: "16",
  },
  cout_estime_ht: {
    key: "cout_estime_ht",
    category: "actions",
    title: "Coût estimé (€ HT)",
    purpose:
      "Estimation budgétaire prévisionnelle obligatoire par l'art. L. 4121-3-1 (prestations externes, achats d'équipements, aménagements, formations).",
    impact: "Calcule le Budget Prévisionnel Total, l'écart budgétaire, le reste à charge net et le graphique financier.",
    example: "1 500 € HT",
    insertValue: "1500",
    legalRef: "Art. L. 4121-3-1 (estimation du coût)",
  },
  cout_realise_ht: {
    key: "cout_realise_ht",
    category: "actions",
    title: "Coût réalisé (€ HT)",
    purpose: "Dépense effectivement engagée à date, permettant de présenter le bilan financier réel au CSE en fin d'exercice.",
    impact: "Alimente le KPI « Budget réalisé », l'écart budgétaire (Prévu − Réalisé) et le graphique comparatif.",
    example: "1 500 € HT",
    insertValue: "1500",
  },
  indicateurs_resultat: {
    key: "indicateurs_resultat",
    category: "actions",
    title: "Indicateurs de résultat",
    purpose:
      "Critère chiffré et vérifiable permettant de prouver au CSE et à la direction que l'action a effectivement réduit l'exposition au risque. Mention obligatoire.",
    impact: "Vérifié dans la complétude légale ; affiché dans le tableau PDF et les exports Excel/CSV/XML.",
    example: "Progression du Score 24 à +6 mois ; baisse de 20 % des arrêts courts (< 15 j).",
    insertValue: "Progression de +18 pts sur la Grille Score 24 à J+90 ; baisse de 20 % des arrêts courts (< 15 j).",
    legalRef: "Art. L. 4121-3-1",
  },
  pilote_action: {
    key: "pilote_action",
    category: "actions",
    title: "Pilote de l'action",
    purpose: "Responsable opérationnel nominatif chargé de conduire l'action jusqu'à sa réalisation.",
    impact: "Évite la dilution des responsabilités ; figure dans le tableau de suivi PDF/XLSX.",
    example: "Claire Martin (RRH)",
    insertValue: "Claire Martin (RRH)",
  },
  date_debut: {
    key: "date_debut",
    category: "actions",
    title: "Date / Trimestre de début",
    purpose: "Calendrier de démarrage prévu (date précise ou trimestre, ex. T1 2027).",
    impact: "Sert à planifier la charge de travail sur l'année et apparaît dans le calendrier PDF/Excel.",
    example: "T1 2027",
    insertValue: "T1 2027",
  },
  date_echeance: {
    key: "date_echeance",
    category: "actions",
    title: "Date / Trimestre d'échéance",
    purpose: "Date cible d'achèvement de la mesure. Exigée par l'art. L. 4121-3-1 (calendrier de mise en œuvre).",
    impact: "Vérifiée dans la complétude légale ; sert de référence pour détecter les reports en fin d'année.",
    example: "T2 2027",
    insertValue: "T2 2027",
    legalRef: "Art. L. 4121-3-1 (calendrier)",
  },
  statut_action: {
    key: "statut_action",
    category: "actions",
    title: "Statut d'avancement",
    purpose:
      "Met à jour en direct le taux d'exécution global (% Fait). Passer une action en « Reporté » déclenche une proposition 1-clic pour créer son entrée obligatoire dans l'annexe des inexécutions CSE.",
    impact: "Met à jour les KPIs, le graphique par statut et le contrôle de conformité CSE.",
    example: "En cours (ou Fait / À faire / Reporté).",
  },
  origine_demande: {
    key: "origine_demande",
    category: "actions",
    title: "Origine de la mesure",
    purpose: "Trace qui est à l'initiative de la mesure : Employeur, CSE, SPSTI / Médecin du travail, Inspection du travail ou Diagnostic BLF.",
    impact: "Utile pour démontrer la prise en compte des avis du CSE et de la médecine du travail.",
    example: "Diagnostic BLF",
  },

  // ============================================================================
  // BLOC C — CONSULTATION CSE, INEXÉCUTIONS & DIFFUSION LÉGALE
  // ============================================================================
  date_transmission_cse: {
    key: "date_transmission_cse",
    category: "cse",
    title: "Date de transmission au CSE",
    purpose: "Date à laquelle le projet de PAPRIPACT et le bilan de l'année écoulée ont été transmis aux élus avant la réunion de consultation.",
    impact: "Preuve du respect du délai d'information préalable du CSE (PDF/XLSX/XML).",
    example: "04/02/2027",
    insertValue: "2027-02-04",
    legalRef: "Art. L. 2312-27",
  },
  date_reunion_cse: {
    key: "date_reunion_cse",
    category: "cse",
    title: "Date de réunion CSE / CSSCT",
    purpose: "Date de la séance plénière au cours de laquelle le CSE a rendu son avis officiel sur le PAPRIPACT.",
    impact: "Contrôlée dans la complétude légale ; imprimée dans l'encadré CSE du PDF.",
    example: "18/02/2027",
    insertValue: "2027-02-18",
    legalRef: "Art. L. 2312-27",
  },
  reference_pv_cse: {
    key: "reference_pv_cse",
    category: "cse",
    title: "Référence PV CSE (N° & date)",
    purpose:
      "Numéro et date du procès-verbal de la réunion CSE. Preuve juridique expressément exigée par l'art. L. 2312-27 pour répondre aux marchés publics et obtenir des subventions publiques.",
    impact: "Vérifiée dans la complétude légale et mise en avant dans le PDF client et l'onglet 3 Excel.",
    example: "PV-CSE-2027-02 du 18/02/2027",
    insertValue: "PV-CSE-2027-02 du 18/02/2027",
    legalRef: "Art. L. 2312-27 (marchés publics & subventions)",
  },
  avis_cse: {
    key: "avis_cse",
    category: "cse",
    title: "Avis du CSE",
    purpose: "Sens de la délibération rendue par le comité social et économique (En attente, Favorable, Favorable avec réserves, Défavorable).",
    impact: "Affiché dans le rapport officiel PDF, Excel et XML.",
    example: "Favorable avec réserves",
  },
  ordre_priorite_cse: {
    key: "ordre_priorite_cse",
    category: "cse",
    title: "Ordre de priorité demandé par le CSE",
    purpose: "Consigne les modifications d'ordre de priorité proposées par les élus lors de la consultation (droit explicitement prévu par l'art. L. 2312-27).",
    impact: "Démontre la qualité du dialogue social dans le livrable PDF.",
    example: "Le CSE a demandé de prioriser l'action ACT-01 dès le T1 2027.",
    insertValue: "Le CSE a demandé de prioriser l'action ACT-01 dès le T1 compte tenu de la charge opérationnelle.",
    legalRef: "Art. L. 2312-27",
  },
  mesures_supplementaires_cse: {
    key: "mesures_supplementaires_cse",
    category: "cse",
    title: "Mesures supplémentaires demandées par le CSE",
    purpose: "Recense les actions additionnelles suggérées par les représentants du personnel.",
    impact: "Documente la prise en compte des demandes élus (ou leur intégration au plan).",
    example: "Point d'étape anonymisé à mi-année devant la CSSCT.",
    insertValue: "Demande d'un point d'étape anonymisé à mi-année (juillet) devant la CSSCT.",
  },
  motif_non_execution: {
    key: "motif_non_execution",
    category: "cse",
    title: "Motif de non-exécution (Annexe obligatoire)",
    purpose:
      "Lorsque des mesures prévues au programme ou demandées par le CSE n'ont pas été exécutées, l'employeur a l'obligation légale d'en énoncer les motifs précis en annexe du rapport annuel.",
    impact: "Vérifié par la jauge de complétude légale dès qu'une action est « Reporté » ; imprimé dans l'annexe obligatoire du PDF.",
    example: "Retard de livraison fournisseur sur les cloisons acoustiques (devis signé en octobre).",
    insertValue: "Retard de livraison fournisseur sur les équipements (devis validé au T4, livraison reprogrammée T1 N+1).",
    legalRef: "Art. L. 2312-27 al. 3",
  },
  diffusion_archivage: {
    key: "diffusion_archivage",
    category: "cse",
    title: "Diffusion légale & Archivage 40 ans",
    purpose:
      "Suit les 4 obligations réglementaires post-validation : mise à disposition du CSE/CSSCT, transmission au SPSTI/Médecin du travail, tenue à disposition de l'Inspection du travail/CARSAT, et conservation annexée au DUERP pendant 40 ans.",
    impact: "Checklist de conformité imprimée en dernière section du PDF et exportée dans Excel et XML.",
    example: "ARCH-DUERP-PAP-2027-V4.2 (Coffret numérique certifié 40 ans)",
    insertValue: "ARCH-DUERP-PAP-2027-V4.2",
    legalRef: "Art. L. 4121-3-1 & R. 4121-4 (40 ans)",
  },
  signature_officielle: {
    key: "signature_officielle",
    category: "cse",
    title: "Lieu et date de signature officielle",
    purpose: "Authenticité juridique du document signé par l'employeur (personne morale représentée par son dirigeant).",
    impact: "Pré-remplit la mention « Fait à [Lieu], le [Date] » dans le cadre signature du PDF et d'Excel.",
    example: "Reims · 24/02/2027",
    insertValue: "Reims",
  },

  // ============================================================================
  // BOUTONS D'ACTION DE L'INTERFACE
  // ============================================================================
  btn_new_dossier: {
    key: "btn_new_dossier",
    category: "buttons",
    title: "Bouton « + Nouveau PAPRIPACT »",
    purpose: "Crée un nouveau dossier vierge pour une entreprise cliente et un exercice donnés, avec référence automatique (ex. PAP-2027-002).",
    impact: "Ajoute un dossier indépendant dans la base multi-entreprises / multi-exercices.",
    example: "Créer le dossier 2027 pour la société Taittinger ou Vivescia.",
  },
  btn_duplicate_next_year: {
    key: "btn_duplicate_next_year",
    category: "buttons",
    title: "Bouton « Dupliquer vers N+1 »",
    purpose:
      "Recopie l'identification de l'établissement sur l'année suivante (N+1), reporte automatiquement toutes les actions non terminées (statut différent de « Fait ») et pré-remplit l'annexe des inexécutions N-1 pour le CSE.",
    impact: "Crée un nouveau dossier N+1 sans modifier l'archive historique de l'année N (conservation 40 ans).",
    example: "Préparer le PAPRIPACT 2028 à partir du bilan 2027 en 1 clic.",
  },
  btn_load_demo: {
    key: "btn_load_demo",
    category: "buttons",
    title: "Bouton « Charger exemple »",
    purpose:
      "Crée un dossier de démonstration complet et réaliste (« SAS Atelier Champagne Logistique », 65 salariés, 3 actions RPS/Management/TMS, CSE + 1 report) modifiable et supprimable librement.",
    impact: "Permet de visualiser immédiatement les KPIs, graphiques et les 4 formats d'export.",
    example: "Tester le rendu PDF client avant de saisir un premier dossier réel.",
  },
  btn_save_dossier: {
    key: "btn_save_dossier",
    category: "buttons",
    title: "Bouton « Enregistrer » (Autosave + Versioning)",
    purpose: "Enregistre immédiatement le dossier en base de données (PostgreSQL en production / local en dev) et incrémente son numéro de version.",
    impact: "Met à jour l'horodatage updated_at et garantit que les exports contiennent vos dernières modifications.",
    example: "Sauvegarder après une réunion de cadrage avec le DRH.",
  },
  btn_delete_dossier: {
    key: "btn_delete_dossier",
    category: "buttons",
    title: "Bouton « Supprimer dossier »",
    purpose: "Supprime définitivement le dossier sélectionné après confirmation explicite. Attention : privilégiez le statut « Archivé » pour les dossiers déjà présentés au CSE (conservation 40 ans).",
    impact: "Efface le dossier et ses actions associées en base.",
    example: "Supprimer un dossier de test ou un brouillon créé par erreur.",
  },
  btn_add_action: {
    key: "btn_add_action",
    category: "buttons",
    title: "Bouton « + Ajouter une action »",
    purpose: "Insère une nouvelle ligne de mesure de prévention avec code séquentiel automatique (ACT-01, ACT-02...) dans le programme annuel.",
    impact: "Recalcule instantanément les 6 KPIs, les 2 graphiques et la complétude légale.",
    example: "Ajouter une action de déploiement C.O.M.E.S. sur l'unité Encadrement.",
  },
  btn_export_pdf: {
    key: "btn_export_pdf",
    category: "buttons",
    title: "Bouton « Exporter PDF (Livrable Entreprise) »",
    purpose:
      "Génère le document PDF officiel A4 Paysage prêt à être remis au dirigeant et présenté au CSE : en-tête exécutif BLF, KPIs, graphiques, tableau d'actions non coupé entre pages, consultation CSE, annexe inexécutions, clause juridique et bloc signature. Exclut strictement vos notes internes.",
    impact: "Télécharge PAPRIPACT_[Entreprise]_[Annee]_[Date].pdf.",
    example: "Envoyer le livrable final au DRH 15 jours avant la réunion plénière CSE.",
  },
  btn_export_xlsx: {
    key: "btn_export_xlsx",
    category: "buttons",
    title: "Bouton « Exporter Excel (.xlsx) »",
    purpose:
      "Génère un véritable classeur Excel natif à 4 onglets (Tableau de Bord avec formules dynamiques SUM/COUNTIF/SUMIF/IFERROR, Programme d'Actions avec 15 lignes vierges + menus déroulants + couleurs conditionnelles, Suivi CSE & Inexécutions, Guide Méthodologique BLF).",
    impact: "Télécharge PAPRIPACT_[Entreprise]_[Annee]_[Date].xlsx exploitable directement par le DRH/QSE.",
    example: "Fournir un fichier de pilotage trimestriel éditable à la responsable RH.",
  },
  btn_export_csv: {
    key: "btn_export_csv",
    category: "buttons",
    title: "Bouton « Exporter CSV »",
    purpose: "Exporte la table brute complète des actions en UTF-8 avec BOM (séparateur point-virgule ;) pour ouverture sans casse d'accents dans Excel France ou import BI.",
    impact: "Télécharge PAPRIPACT_[Entreprise]_[Annee]_[Date].csv.",
    example: "Croiser les actions PAPRIPACT dans Power BI ou un tableau de bord groupe.",
  },
  btn_export_xml: {
    key: "btn_export_xml",
    category: "buttons",
    title: "Bouton « Exporter XML »",
    purpose: "Génère un fichier XML UTF-8 hiérarchique, normalisé et autoportant conforme à la structure légale, pensé pour l'archivage pérenne sur 40 ans ou l'intégration SIRH/ERP.",
    impact: "Télécharge PAPRIPACT_[Entreprise]_[Annee]_[Date].xml.",
    example: "Déposer l'archive structurée annuelle dans le coffre-fort numérique DUERP.",
  },
  btn_help_mode: {
    key: "btn_help_mode",
    category: "buttons",
    title: "Bouton « Mode Aide (ON/OFF) »",
    purpose:
      "Active les repères visuels d'aide sur tout l'écran : les infobulles sont mises en évidence, des explications courtes apparaissent sous les sections clés et un clic sur n'importe quel champ ouvre immédiatement sa fiche détaillée dans le panneau latéral sans perdre votre saisie.",
    impact: "Facilite la prise en main et garantit la conformité juridique à chaque étape.",
    example: "Activer le Mode Aide lors du premier dossier ou pour vérifier une exigence CSE.",
  },
};

export const PAPRIPACT_STEP_BY_STEP_GUIDE = [
  {
    step: 1,
    title: "Identifier l'établissement et le DUERP source (Bloc A)",
    detail:
      "Renseignez la raison sociale, le SIRET à 14 chiffres (1 PAPRIPACT par établissement), l'effectif moyen annuel (le badge indique automatiquement le seuil légal de 50 salariés) ainsi que la version et la date de mise à jour du DUERP source. Laissez « Extrait Volet Organisationnel & RPS (BLF) » coché si vous intervenez en appui conseil RPS.",
  },
  {
    step: 2,
    title: "Construire le programme annuel des mesures (Bloc B)",
    detail:
      "Ajoutez chaque mesure issue du diagnostic (Grille Score 24 / Gollac / C.O.M.E.S. ou DUERP global). Pour être conforme à l'art. L. 4121-3-1, remplissez obligatoirement : conditions d'exécution, ressources mobilisées, coût estimé (€ HT), indicateurs de résultat, pilote et échéance. Réorganisez l'ordre par glisser-déposer selon les priorités.",
  },
  {
    step: 3,
    title: "Contrôler les KPIs et la jauge de complétude légale",
    detail:
      "Vérifiez en haut du dossier le budget prévisionnel, le reste à charge net après subventions CARSAT/FIPU, les heures internes et surtout l'indicateur de complétude légale (%). Corrigez toute alerte listée avant de transmettre au CSE.",
  },
  {
    step: 4,
    title: "Préparer la consultation CSE et l'annexe des inexécutions (Bloc C)",
    detail:
      "Renseignez les dates de transmission et de réunion CSE, le N° de PV (exigé pour les marchés publics et subventions) et l'avis rendu. Dès qu'une action passe en « Reporté », cliquez sur le bouton proposé pour documenter son motif dans l'annexe obligatoire des mesures non réalisées (art. L. 2312-27).",
  },
  {
    step: 5,
    title: "Exporter les livrables et archiver 40 ans",
    detail:
      "Exportez le PDF « Livrable Entreprise & CSE » (qui exclut automatiquement vos notes internes privées), remettez le classeur Excel (.xlsx) au référent RH pour le suivi trimestriel et archivez le XML/PDF avec le DUERP (obligation de conservation 40 ans). En fin d'exercice, cliquez sur « Dupliquer vers N+1 » pour reporter automatiquement les actions non terminées.",
  },
];

export const PAPRIPACT_GLOSSARY = [
  {
    term: "DUERP (Document Unique d'Évaluation des Risques Professionnels)",
    definition:
      "Obligatoire dès le 1er salarié (art. L. 4121-3-1). Recense et hiérarchise les risques par unité de travail. Doit être conservé pendant 40 ans à compter de son élaboration dans ses versions successives.",
  },
  {
    term: "PAPRIPACT (Art. L. 4121-3-1)",
    definition:
      "Programme Annuel de Prévention des Risques Professionnels et d'Amélioration des Conditions de Travail. Obligatoire dans les entreprises d'au moins 50 salariés. Fixe la liste détaillée des mesures, leurs conditions d'exécution, les indicateurs de résultat, l'estimation du coût, les ressources mobilisées et le calendrier.",
  },
  {
    term: "Consultation CSE & PV (Art. L. 2312-27)",
    definition:
      "L'employeur présente chaque année au CSE le bilan de l'année écoulée (incluant les motifs des mesures non exécutées) et le PAPRIPACT de l'année à venir. Le CSE peut proposer un ordre de priorité et des mesures supplémentaires. Le PV de cette réunion est exigé pour candidater aux marchés publics et percevoir certaines subventions.",
  },
  {
    term: "Facteurs de pénibilité (Art. L. 4161-1)",
    definition:
      "10 facteurs réglementaires d'exposition au-delà de seuils (manutentions manuelles de charges, postures pénibles, vibrations, agents chimiques, bruit, températures extrêmes, travail de nuit, équipes alternantes, travail répétitif, milieu hyperbare). Le PAPRIPACT doit identifier les mesures qui les préviennent.",
  },
  {
    term: "6 familles de facteurs RPS (Rapport Gollac)",
    definition:
      "Référentiel scientifique français de référence (INRS / DARES) : 1) Intensité et temps de travail, 2) Exigences émotionnelles, 3) Manque d'autonomie, 4) Rapports sociaux dégradés, 5) Conflits de valeurs, 6) Insécurité de la situation de travail.",
  },
  {
    term: "Grille Score 24 (Briser les Frontières)",
    definition:
      "Outil de diagnostic terrain interne développé par Briser les Frontières, aligné sur les référentiels Gollac, Karasek-Johnson et UWES, permettant une mesure objective avant/après (J0 → J+90) des frictions organisationnelles et de la surcharge mentale.",
  },
  {
    term: "Méthode C.O.M.E.S. (5 piliers BLF)",
    definition:
      "C = Clarifier (rôles, priorités, périmètres) · O = Organiser (processus, flux, plages protégées) · M = Maîtriser (hygiène numérique, interruptions, télétravail L. 1222-9) · É = Énergiser (rythmes soutenables, prévention fatigue décisionnelle) · S = Stabiliser (rituels managériaux, suivi J+90 & DUERP).",
  },
  {
    term: "Périmètre légal de Briser les Frontières (APE 70.22Z)",
    definition:
      "Conseil organisationnel et appui méthodologique RPS. BLF n'est ni IPRP enregistré DREETS, ni médecin du travail, ni psychologue. L'employeur demeure seul responsable légal du DUERP et du PAPRIPACT (art. L. 4121-1).",
  },
];
