/**
 * Données complètes et vérifiées (2024–2026) des 5 piliers de la méthode opérationnelle C.O.M.E.S.
 * Briser les Frontières — Ingénierie organisationnelle & Prévention des RPS (APE 70.22Z).
 *
 * Toutes les données nationales / scientifiques sont sourcées (Malakoff Humanis 2026,
 * Empreinte Humaine / Ipsos BVA 2025–2026, DARES, INRS, Assurance Maladie 2020–2024,
 * Pr Gloria Mark UC Irvine, Zeigarnik, Sweller, Kaplan, Leroy, Code du travail).
 */

export type ComesSlug = "clarifier" | "organiser" | "maitriser" | "energiser" | "stabiliser";

export interface PillarKpi {
  value: string;
  label: string;
  sublabel: string;
  source: string;
  tone: "navy" | "emerald" | "copper" | "brick";
}

export interface PillarStep {
  num: string;
  title: string;
  duration: string;
  description: string;
  output: string;
}

export interface PillarLegalRef {
  code: string;
  title: string;
  detail: string;
}

export interface PillarCaseStudy {
  context: string;
  before: string;
  actions: string[];
  afterMetrics: Array<{ label: string; value: string }>;
}

export interface PillarFaq {
  q: string;
  a: string;
}

export interface ComesPillarData {
  slug: ComesSlug;
  order: string;
  letter: string;
  title: string;
  shortDesc: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  gollacAxes: string[];
  score24Weight: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCaption: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  secondaryImageCaption: string;
  kpis: PillarKpi[];
  chartTitle: string;
  chartSubtitle: string;
  chartSource: string;
  warningSignals: Array<{ title: string; detail: string }>;
  scientificAnchor: {
    researchers: string;
    summary: string;
    legalRefs: PillarLegalRef[];
  };
  protocolSteps: PillarStep[];
  deliverables48h: string[];
  caseStudy: PillarCaseStudy;
  faqs: PillarFaq[];
}

export const COMES_PILLARS: ComesPillarData[] = [
  // ===========================================================================
  // 1. C — CLARIFIER
  // ===========================================================================
  {
    slug: "clarifier",
    order: "01",
    letter: "C",
    title: "Clarifier",
    shortDesc:
      "Identifier les priorités réelles, les interruptions récurrentes et les zones de flou.",
    seoTitle: "Pilier C — Clarifier | Méthode C.O.M.E.S. · Briser les Frontières",
    seoDescription:
      "Supprimez les ambiguïtés de rôle, les priorités contradictoires et la charge mentale diffuse en PME/ETI. Diagnostic Gollac, Karasek-Johnson & plan DUERP sous 48 h.",
    heroEyebrow: "PILIER 01 / 05 · MÉTHODE OPÉRATIONNELLE C.O.M.E.S.",
    heroHeadline: "Clarifier les rôles, les priorités et les arbitrages — sans lourdeur administrative.",
    heroLead:
      "La surcharge mentale ne vient pas uniquement du volume de travail : elle naît d'abord des injonctions contradictoires, des tâches laissées ouvertes et du flou entre services. Clarifier permet de redonner un cap lisible aux équipes et aux managers de proximité.",
    gollacAxes: [
      "Axe 1 — Intensité & temps de travail",
      "Axe 4 — Rapports sociaux & reconnaissance",
      "Axe 5 — Conflits de valeurs & clarté des rôles",
    ],
    score24Weight: "Levier majeur sur les boucles ouvertes (95/100) et les interruptions (85/100)",
    heroImage: "/images/blf-b2b-strategy.jpg",
    heroImageAlt: "Entretien de cadrage B2B entre direction et intervenant Briser les Frontières",
    heroImageCaption:
      "Cadrage opérationnel : aligner la perception de la direction, de l'encadrement intermédiaire et du terrain.",
    secondaryImage: "/images/livrable-codir-extrait.jpg",
    secondaryImageAlt: "Extrait anonymisé du Tableau de bord CODIR remis sous 48 h",
    secondaryImageCaption:
      "Tableau de bord CODIR (p. 3 du rapport 14 pages) : cartographie objective des 19 sous-thèmes Gollac remise sous 48 h.",
    kpis: [
      {
        value: "65 %",
        label: "des salariés cachent ou minimisent leur surcharge",
        sublabel: "Les tensions restent invisibles sans mesure anonyme (seuil n ≥ 5)",
        source: "Empreinte Humaine / Ipsos BVA, T17 (déc. 2026)",
        tone: "brick",
      },
      {
        value: "53 %",
        label: "des managers ont eu au moins un arrêt en 2025",
        sublabel: "Exposés en première ligne aux arbitrages contradictoires",
        source: "Malakoff Humanis, Étude Absentéisme 2026",
        tone: "copper",
      },
      {
        value: "40 %",
        label: "des salariés français se disent déçus par le travail",
        sublabel: "Contre 31 % au Danemark et 34 % en Allemagne",
        source: "Empreinte Humaine / Ipsos BVA, Europe (déc. 2026)",
        tone: "navy",
      },
      {
        value: "48 h",
        label: "pour objectiver vos frictions en CODIR",
        sublabel: "Rapport anonyme (Gollac, Karasek, UWES & Grille Score 24)",
        source: "Engagement opérationnel Briser les Frontières",
        tone: "emerald",
      },
    ],
    chartTitle: "Où se concentre le flou organisationnel mesuré en entreprise",
    chartSubtitle:
      "Indicateurs nationaux vérifiés (2024–2026) et niveau d'impact du pilier Clarifier sur les frictions quotidiennes.",
    chartSource:
      "Sources : DARES Conditions de travail (2024), Empreinte Humaine / Ipsos BVA (déc. 2026), Malakoff Humanis (2026) et matrice Grille Score 24.",
    warningSignals: [
      {
        title: "Priorités empilées sans arbitrage",
        detail:
          "Chaque nouvelle demande devient urgente sans qu'une tâche existante soit dépriorisée : les boucles ouvertes saturent la mémoire de travail (effet Zeigarnik).",
      },
      {
        title: "Écart de perception Managers / Équipes",
        detail:
          "La direction estime les objectifs clairs, tandis que le terrain signale des consignes changeantes ou des validations bloquantes entre services (ADV / Exploitation / Support).",
      },
      {
        title: "Qualité empêchée & perte de sens",
        detail:
          "Les collaborateurs ont le sentiment de devoir bâcler par manque de critères explicites de « travail bien fait », nourrissant le conflit de valeurs (Axe 5 Gollac).",
      },
      {
        title: "Sollicitations hors périmètre",
        detail:
          "Faute de matrice d'escalade (RACI simple), les demandes remontent toujours vers les 2 ou 3 mêmes personnes ressources, créant un risque aigu d'épuisement.",
      },
    ],
    scientificAnchor: {
      researchers: "Bluma Zeigarnik (1927) · Rapport Gollac (2011) · Modèle Karasek-Johnson (SUMER)",
      summary:
        "Les travaux de Bluma Zeigarnik montrent qu'une tâche inachevée ou ambiguë consomme en permanence de la bande passante cognitive — jusqu'au sommeil (18 % des salariés français se réveillent la nuit en pensant au travail en 2026). Le rapport Gollac classe l'ambiguïté de rôle, les ordres contradictoires et la qualité empêchée parmi les déclencheurs majeurs de RPS.",
      legalRefs: [
        {
          code: "Art. L. 4121-2",
          title: "Principes généraux de prévention",
          detail:
            "Oblige l'employeur à combattre les risques à la source et à adapter le travail à l'homme plutôt que de reporter la charge mentale sur le salarié.",
        },
        {
          code: "Art. L. 4121-3-1",
          title: "Évaluation structurée DUERP & PAPRIPACT",
          detail:
            "Exige une cartographie objective des risques par unité de travail et un programme annuel chiffré pour les entreprises de 50 salariés et plus.",
        },
      ],
    },
    protocolSteps: [
      {
        num: "01",
        title: "Mesure anonyme & observation terrain",
        duration: "J0 · ½ à 1 jour",
        description:
          "Déploiement du questionnaire structuré (Gollac, Karasek, UWES, eNPS) avec anonymat strict (seuil RGPD n ≥ 5) et entretiens terrain ciblés pour repérer les vrais irritants.",
        output: "Score global santé org. (/10), écarts Managers/Collaborateurs et Grille Score 24 initiale.",
      },
      {
        num: "02",
        title: "Matrice d'arbitrage & RACI simplifié",
        duration: "S1 à S3",
        description:
          "Formalisation en 1 page des périmètres d'interface (qui décide, qui exécute, quel délai standard) et des critères concrets d'urgence réelle vs fausse urgence.",
        output: "Fiche RACI 1 page validée par la direction et affichée dans les services concernés.",
      },
      {
        num: "03",
        title: "Rituel court d'arbitrage hebdomadaire",
        duration: "S3 à S6",
        description:
          "Mise en place d'un point d'arbitrage de 15 minutes en début de semaine : 3 priorités visibles, clôture explicite des boucles ouvertes et suppression des tâches redondantes.",
        output: "Trame de pilotage 15 min + note de cap mensuelle homogène pour tout l'encadrement.",
      },
    ],
    deliverables48h: [
      "Rapport CODIR / CSE (14 pages) avec profil radial sur 19 sous-thèmes Gollac",
      "Détection automatique des écarts Managers vs Collaborateurs (> 1,5 pt/10)",
      "Top 3 des priorités d'action DUERP chiffrées par unité de travail",
      "Modèle de matrice d'escalade RACI 1 page prête à valider en atelier",
    ],
    caseStudy: {
      context: "PME Logistique & Distribution (68 salariés, Reims — Unité Exploitation & ADV)",
      before:
        "Score Clarté & Conflits de valeurs à 2/4 ; 42 interruptions moyennes/jour sur les chefs d'équipe et litiges clients renvoyés sans règle entre ADV et Exploitation.",
      actions: [
        "Diagnostic anonyme sur 38 répondants (84,4 % de participation) livré en 48 h.",
        "Atelier inter-services de 2 h pour figer une matrice RACI d'escalade sur 1 page.",
        "Note de cap mensuelle partagée et point d'arbitrage hebdomadaire de 15 min.",
      ],
      afterMetrics: [
        { label: "Litiges orientés dès le 1er contact", value: "100 %" },
        { label: "Écart perception Mgr/Collab", value: "< 0,8 pt/10" },
        { label: "Gain axe Clarté (Score 24)", value: "+1 à +2 pts" },
      ],
    },
    faqs: [
      {
        q: "Faut-il réécrire toutes nos fiches de poste pour clarifier ?",
        a: "Non. Une fiche de poste juridique de 3 pages ne résout jamais un conflit de priorités opérationnelles. Nous travaillons sur une matrice d'interface d'une page (RACI d'escalade et règles d'arbitrage hebdomadaires) immédiatement applicable.",
      },
      {
        q: "L'anonymat des salariés est-il garanti lors du diagnostic ?",
        a: "Oui, de façon stricte. Tout service ou statut comptant moins de 5 répondants est automatiquement fusionné dans le rapport (seuil RGPD n ≥ 5) et les verbatims sont nettoyés de tout nom, email ou numéro.",
      },
    ],
  },

  // ===========================================================================
  // 2. O — ORGANISER
  // ===========================================================================
  {
    slug: "organiser",
    order: "02",
    letter: "O",
    title: "Organiser",
    shortDesc:
      "Structurer les flux de travail, les plages de concentration et le poste en télétravail.",
    seoTitle: "Pilier O — Organiser | Méthode C.O.M.E.S. · Briser les Frontières",
    seoDescription:
      "Structurez les flux opérationnels, protégez les plages de concentration (deep work) et sécurisez le télétravail (art. L. 1222-9). Données 2024–2026 vérifiées.",
    heroEyebrow: "PILIER 02 / 05 · MÉTHODE OPÉRATIONNELLE C.O.M.E.S.",
    heroHeadline: "Organiser les flux, protéger la concentration et sécuriser le télétravail hybride.",
    heroLead:
      "En 2026, l'attention continue devant un écran est tombée à 47 secondes en moyenne et 73 % des cadres subissent des interruptions imprévues. Organiser consiste à ré-architecturer concrètement la journée, les outils et le poste (sur site comme au domicile).",
    gollacAxes: [
      "Axe 1 — Intensité & temps de travail",
      "Axe 3 — Autonomie & marges de manœuvre",
      "Télétravail & régulation de charge (art. L. 1222-9)",
    ],
    score24Weight: "Levier central sur le télétravail (90/100) et la structuration des flux (85/100)",
    heroImage: "/images/blf-sanctuary-light.jpg",
    heroImageAlt: "Poste de travail structuré et lumineux en télétravail sans distraction",
    heroImageCaption:
      "Architecture du poste et des plages de travail : réduire la charge cognitive extrinsèque sur site et en télétravail.",
    secondaryImage: "/images/blf-cognitive-precision.jpg",
    secondaryImageAlt: "Cadre concentré sur une tâche de fond dans un environnement épuré",
    secondaryImageCaption:
      "Sanctuariser 2 créneaux protégés par jour réduit drastiquement le résidu attentionnel et les erreurs de fin de journée.",
    kpis: [
      {
        value: "47 s",
        label: "durée moyenne d'attention continue sur un écran",
        sublabel: "Divisée par 3 depuis 2004 (150 s) · médiane 40 s",
        source: "Pr Gloria Mark, UC Irvine (2023–2026)",
        tone: "brick",
      },
      {
        value: "23 min",
        label: "pour retrouver sa concentration après une interruption",
        sublabel: "23 min 15 s en moyenne sur une tâche cognitive complexe",
        source: "Pr Gloria Mark, UC Irvine",
        tone: "copper",
      },
      {
        value: "73 %",
        label: "des cadres interrompus par des tâches imprévues",
        sublabel: "Facteur direct d'allongement d'amplitude horaire",
        source: "DARES — Enquête Conditions de travail",
        tone: "navy",
      },
      {
        value: "68 %",
        label: "des salariés français estiment avoir les moyens de bien travailler",
        sublabel: "Contre 83 % en Allemagne et 81 % au Danemark",
        source: "Empreinte Humaine / Ipsos BVA, Europe (déc. 2026)",
        tone: "emerald",
      },
    ],
    chartTitle: "Effondrement de la durée d'attention continue & retard français sur les moyens de travail",
    chartSubtitle:
      "Évolution mesurée de la focalisation sur écran (2004–2026) et comparaison européenne sur les moyens opérationnels.",
    chartSource:
      "Sources : Pr Gloria Mark (UC Irvine, études longitudinales 2004–2023/2026) ; Baromètre T17 Empreinte Humaine / Ipsos BVA (déc. 2026, n = 6 000 salariés européens).",
    warningSignals: [
      {
        title: "Journées hachées en micro-séquences",
        detail:
          "Les collaborateurs traitent les tâches de fond après 18 h parce que la journée est entièrement absorbée par les urgences non filtrées et les sollicitations de couloir ou de messagerie.",
      },
      {
        title: "Doubles saisies & outils redondants",
        detail:
          "Multiplication des tableaux Excel parallèles, canaux Teams/WhatsApp/emails mélangés : la charge cognitive extrinsèque (Sweller) explose sans valeur ajoutée.",
      },
      {
        title: "Porosité pro / perso en télétravail",
        detail:
          "Absence de séparation spatiale ou horaire au domicile, amplitude qui déborde le soir et le week-end, sans suivi structuré de la charge (art. L. 1222-9).",
      },
      {
        title: "Plannings modifiés au fil de l'eau",
        detail:
          "Réorganisation permanente sans règle de gel J-1 : sentiment de perte totale d'autonomie (Axe 3 Gollac) et démotivation progressive.",
      },
    ],
    scientificAnchor: {
      researchers: "Pr Gloria Mark (UC Irvine) · John Sweller (1988) · Sophie Leroy (2009)",
      summary:
        "La théorie de la charge cognitive (John Sweller) démontre que l'encombrement des procédures et outils consomme la mémoire de travail au détriment de l'analyse. Sophie Leroy (2009) a prouvé le phénomène de « résidu attentionnel » : basculer sans cesse d'une tâche A à une tâche B dégrade simultanément la qualité des deux.",
      legalRefs: [
        {
          code: "Art. L. 1222-9",
          title: "Encadrement du télétravail & charge de travail",
          detail:
            "Impose à l'employeur d'organiser un entretien annuel portant notamment sur les conditions d'activité et la charge de travail du salarié en télétravail, ainsi que les plages horaires de joignabilité.",
        },
        {
          code: "Art. L. 4121-1",
          title: "Obligation de sécurité et organisation des moyens",
          detail:
            "L'employeur met en place une organisation et des moyens adaptés pour préserver la santé physique et mentale, y compris en travail hybride.",
        },
      ],
    },
    protocolSteps: [
      {
        num: "01",
        title: "Audit des flux & observation de poste",
        duration: "J0 · Sur site & domicile",
        description:
          "Cartographie réelle d'une semaine type : nature des flux entrants, doubles saisies, ergonomie du poste sur site ou au domicile (télétravail).",
        output: "Inventaire des frictions matérielles/numériques et estimation du temps récupérable.",
      },
      {
        num: "02",
        title: "Architecture de journée & plages protégées",
        duration: "S2 à S5",
        description:
          "Création de 2 créneaux quotidiens protégés (ex. 9h00–10h30) pour le travail de fond, règle de gel de planning à J-1 et regroupement par lots des tâches administratives.",
        output: "Protocole planning d'équipe + signalétique simple des plages de concentration.",
      },
      {
        num: "03",
        title: "Cadrage du télétravail & séparation pro/perso",
        duration: "S4 à S8",
        description:
          "Définition des plages de joignabilité, rituels de démarrage/clôture de journée au domicile et grille d'entretien annuel de charge conforme à l'art. L. 1222-9.",
        output: "Guide opérationnel travail hybride + trame d'entretien de charge télétravail.",
      },
    ],
    deliverables48h: [
      "Cartographie des irritants terrain classés par fréquence (diagramme de Pareto)",
      "Plan de restructuration des plages horaires & créneaux protégés par service",
      "Check-list conformité télétravail (art. L. 1222-9) directement utilisable par les RH",
      "Fiche d'actions DUERP « Temps de travail & Intensité » avec indicateurs J+90",
    ],
    caseStudy: {
      context: "PME Services & Logistique (68 salariés — Encadrement & Administratif)",
      before:
        "Score Intensité & temps de travail à 1/4 ; plannings modifiés à toute heure et 49 % des répondants signalant des débordements hors horaires prévus.",
      actions: [
        "Créneau protégé 9h00–10h30 sans sollicitation interne + gel de planning J-1 à 16 h.",
        "Suppression de 2 tableaux de suivi redondants au profit d'un canal unique ERP.",
        "Mise en place d'un rituel de clôture de journée en télétravail (plages de joignabilité).",
      ],
      afterMetrics: [
        { label: "Interruptions subies / jour", value: "42 → 19 (−55 %)" },
        { label: "Respect du créneau protégé", value: "≥ 85 %" },
        { label: "Gain axe Intensité (Score 24)", value: "1/4 → 3/4" },
      ],
    },
    faqs: [
      {
        q: "Les plages protégées fonctionnent-elles dans une activité avec accueil client ou urgence ?",
        a: "Oui : nous mettons en place un système de relais tournant (un binôme ou un créneau dédié absorbe le flux entrant pendant que le reste de l'équipe avance sans interruption sur les dossiers complexes).",
      },
      {
        q: "Intervenez-vous réellement sur les postes en télétravail ?",
        a: "Oui, c'est l'une des spécificités de Briser les Frontières (sur site et au domicile dans le Grand Est & Île-de-France, ou en visio guidée sur poste) dans un cadre 100 % entreprise (art. L. 1222-9).",
      },
    ],
  },

  // ===========================================================================
  // 3. M — MAÎTRISER
  // ===========================================================================
  {
    slug: "maitriser",
    order: "03",
    letter: "M",
    title: "Maîtriser",
    shortDesc:
      "Poser des règles simples sur les messageries, les urgences et les réunions.",
    seoTitle: "Pilier M — Maîtriser | Méthode C.O.M.E.S. · Briser les Frontières",
    seoDescription:
      "Maîtrisez l'hyperconnexion, les réunions chronophages et les sollicitations urgentes. Charte d'hygiène numérique, droit à la déconnexion et prévention des arrêts longs.",
    heroEyebrow: "PILIER 03 / 05 · MÉTHODE OPÉRATIONNELLE C.O.M.E.S.",
    heroHeadline: "Maîtriser les messageries, les réunions et les urgences — pour reprendre la main.",
    heroLead:
      "L'hyperconnexion permanente et la « réunionite » alimentent directement l'épuisement des cadres : les troubles psychologiques représentent désormais 44,4 % des arrêts longs chez les cadres. Maîtriser instaure des règles collectives simples, respectées et vérifiables.",
    gollacAxes: [
      "Axe 1 — Intensité & hyper-sollicitation numérique",
      "Axe 2 — Exigences émotionnelles & gestion de crise",
      "Droit à la déconnexion (art. L. 2242-17)",
    ],
    score24Weight: "Levier n° 1 sur les interruptions (95/100) et les messageries/réunions (95/100)",
    heroImage: "/images/blf-cognitive-precision.jpg",
    heroImageAlt: "Poste de travail épuré dédié à la maîtrise numérique et à la concentration",
    heroImageCaption:
      "Hygiène numérique appliquée : un canal par niveau d'urgence, zéro notification parasite et droit à la déconnexion effectif.",
    secondaryImage: "/images/blf-b2b-strategy.jpg",
    secondaryImageAlt: "Réunion managériale courte, structurée et décisionnelle",
    secondaryImageCaption:
      "Réunions plafonnées à 30/45 minutes avec ordre du jour orienté arbitrage et compte-rendu en 3 décisions.",
    kpis: [
      {
        value: "37,8 %",
        label: "part des troubles psy dans les arrêts > 30 jours",
        sublabel: "Monte à 44,4 % chez les cadres (+25 % depuis 2020)",
        source: "Malakoff Humanis, Étude Absentéisme 2026",
        tone: "brick",
      },
      {
        value: "63,8 %",
        label: "des journées d'absence viennent de 9,4 % d'arrêts",
        sublabel: "Les arrêts longs (> 60 j) concentrent l'essentiel du coût",
        source: "Malakoff Humanis, Étude Absentéisme 2026",
        tone: "navy",
      },
      {
        value: "+115 %",
        label: "d'affections psychiques reconnues en 4 ans",
        sublabel: "De 840 cas (2020) à 1 805 cas annuels (2024)",
        source: "Assurance Maladie — Risques Professionnels (2024)",
        tone: "copper",
      },
      {
        value: "< 5 %",
        label: "cible d'emails envoyés hors horaires de travail",
        sublabel: "Objectif mesurable après déploiement charte C.O.M.E.S.",
        source: "Modèle de pilotage Grille Score 24 (J+90)",
        tone: "emerald",
      },
    ],
    chartTitle: "L'escalade des troubles psychologiques et la concentration du coût de l'absentéisme",
    chartSubtitle:
      "Données nationales vérifiées (2020–2026) expliquant pourquoi la régulation de l'hyperconnexion est prioritaire chez les cadres et managers.",
    chartSource:
      "Sources : Baromètre Absentéisme Malakoff Humanis 2026 (données 2025) ; Assurance Maladie — Rapport annuel Risques Professionnels (2020–2024).",
    warningSignals: [
      {
        title: "Confusion entre canaux (Email / Teams / SMS / Téléphone)",
        detail:
          "Tout est traité au même niveau d'urgence sur 4 canaux simultanés ; les collaborateurs gardent les notifications ouvertes toute la journée par crainte de rater une consigne.",
      },
      {
        title: "Emails tardifs et réponses le week-end",
        detail:
          "Les envois managériaux après 19 h créent une injonction implicite de réponse immédiate, même sans demande explicite, empêchant toute coupure mentale.",
      },
      {
        title: "Réunions sans ordre du jour ni décision",
        detail:
          "Les agendas sont saturés de réunions d'une heure qui auraient pu être réglées en 15 minutes ou par un message asynchrone structuré.",
      },
      {
        title: "Gestion à vif des tensions clients / usagers",
        detail:
          "Aucun protocole de relais managérial face aux réclamations agressives : la charge émotionnelle reste absorbée isolément par le salarié (Axe 2 Gollac).",
      },
    ],
    scientificAnchor: {
      researchers: "Modèle Karasek-Johnson (SUMER) · Rapport Gollac · Code du travail (Loi Travail)",
      summary:
        "Les études sur le technostress montrent que l'attente de disponibilité permanente maintient un niveau élevé de cortisol même en dehors du temps de travail. Poser une règle collective partagée (et incarnée par la direction) libère immédiatement les équipes de la culpabilité de déconnecter.",
      legalRefs: [
        {
          code: "Art. L. 2242-17",
          title: "Droit à la déconnexion",
          detail:
            "Impose la mise en place de modalités concrètes de régulation des outils numériques (ou d'une charte élaborée après avis du CSE) pour assurer le respect des temps de repos.",
        },
        {
          code: "Art. L. 4121-2 (7°)",
          title: "Planification de la prévention organisationnelle",
          detail:
            "Intègre la technique, l'organisation du travail, les conditions de travail et les relations sociales dans un ensemble cohérent.",
        },
      ],
    },
    protocolSteps: [
      {
        num: "01",
        title: "Cartographie des canaux & réunions",
        duration: "S1 à S2",
        description:
          "Diagnostic rapide des usages numériques réels (part d'emails tardifs, volume de réunions récurrentes, canaux d'urgence utilisés au quotidien).",
        output: "Bilan d'hygiène numérique chiffré + liste des réunions à fusionner, raccourcir ou supprimer.",
      },
      {
        num: "02",
        title: "Charte d'hygiène numérique en 6 règles simples",
        duration: "S3 à S6",
        description:
          "Co-construction d'une charte opérationnelle d'une page : 1 canal = 1 délai de réponse (téléphone = urgence vraie, chat = court terme, email = asynchrone 24–48 h), envoi différé après 18h30.",
        output: "Charte 6 règles validée par le CODIR/CSE et diffusée à 100 % des équipes.",
      },
      {
        num: "03",
        title: "Protocole réunions courtes & relais tensions",
        duration: "S5 à S8",
        description:
          "Standardisation des réunions (25 ou 45 min max, 3 décisions notées en clôture) et protocole d'escalade immédiate sur les situations clients/usagers tendues.",
        output: "Kit réunion efficace + protocole de relais managérial post-incident.",
      },
    ],
    deliverables48h: [
      "Analyse chiffrée des irritants numériques & débordements horaires (p. 6 & p. 12 du rapport)",
      "Trame de charte d'hygiène numérique & droit à la déconnexion (6 règles opérationnelles)",
      "Protocole de triage des urgences (téléphone vs messagerie vs email)",
      "Fiches d'actions PAPRIPACT « Hygiène numérique & Exigences émotionnelles »",
    ],
    caseStudy: {
      context: "PME Industrielle & Services (68 salariés — Équipes Cadres, ADV & Relation Client)",
      before:
        "19 % des emails internes envoyés après 18h30, 5 canaux utilisés en parallèle pour les urgences et réclamations transporteurs gérées sans relais le vendredi soir.",
      actions: [
        "Adoption de la charte 6 règles avec envoi différé automatique activé par la direction.",
        "Protocole d'escalade unique : toute urgence réelle passe par un canal dédié, jamais par email.",
        "Plafonnement des réunions internes à 45 minutes avec compte-rendu de 3 décisions.",
      ],
      afterMetrics: [
        { label: "Part d'emails après 18h30", value: "19 % → 3 %" },
        { label: "Dépassements non planifiés", value: "Zéro sur 1 mois" },
        { label: "Gain axe Sécurité des règles", value: "2/4 → 3/4" },
      ],
    },
    faqs: [
      {
        q: "Faut-il couper les serveurs email le soir pour respecter le droit à la déconnexion ?",
        a: "Pas nécessairement. Dans les PME agiles, l'envoi différé par défaut + une règle claire portée par les dirigeants (ne jamais exiger de réponse hors horaires) donnent de meilleurs résultats qu'un blocage technique rigide.",
      },
      {
        q: "Comment faire adhérer les managers qui travaillent souvent tard ?",
        a: "Nous leur montrons comment programmer leurs envois à 8h30 le lendemain : ils gardent leur souplesse personnelle tout en supprimant instantanément la pression involontaire sur leur équipe.",
      },
    ],
  },

  // ===========================================================================
  // 4. É — ÉNERGISER
  // ===========================================================================
  {
    slug: "energiser",
    order: "04",
    letter: "É",
    title: "Énergiser",
    shortDesc:
      "Rééquilibrer les rythmes opérationnels et l'environnement au poste pour limiter l'usure.",
    seoTitle: "Pilier É — Énergiser | Méthode C.O.M.E.S. · Briser les Frontières",
    seoDescription:
      "Prévenez l'usure cognitive, la fatigue décisionnelle et l'iso-strain (Karasek-Johnson) grâce à la régulation des rythmes et à la neuro-ergonomie de poste.",
    heroEyebrow: "PILIER 04 / 05 · MÉTHODE OPÉRATIONNELLE C.O.M.E.S.",
    heroHeadline: "Énergiser par les rythmes réels et la neuro-ergonomie — pas par des slogans bien-être.",
    heroLead:
      "50 % des salariés français déclarent une détresse psychologique (dont 16 % élevée) et 18 % se réveillent la nuit en pensant au travail. Énergiser agit sur les conditions concrètes qui préservent la ressource cognitive : pauses réelles, alternance d'intensité, soutien collectif et environnement physique de travail.",
    gollacAxes: [
      "Axe 2 — Exigences émotionnelles & récupération",
      "Axe 4 — Soutien social & entraide d'équipe",
      "Modèle Karasek-Johnson (prévention Job-Strain & Iso-Strain)",
    ],
    score24Weight: "Levier clé sur la fatigue décisionnelle (90/100) et le travail hybride (85/100)",
    heroImage: "/images/blf-hero-studio.jpg",
    heroImageAlt: "Lumière naturelle et espace architectural apaisé favorisant la récupération cognitive",
    heroImageCaption:
      "Environnement et rythmes biologiques : aligner les pics de charge cognitive et les sas de récupération sans écran.",
    secondaryImage: "/images/blf-sanctuary-light.jpg",
    secondaryImageAlt: "Espace de travail lumineux et ergonomique limitant la fatigue visuelle et posturale",
    secondaryImageCaption:
      "Neuro-ergonomie au poste : lumière, acoustique, posture et séparation des zones d'activité.",
    kpis: [
      {
        value: "50 %",
        label: "des salariés français en détresse psychologique",
        sublabel: "34 % détresse modérée · 16 % détresse élevée",
        source: "Empreinte Humaine / Ipsos BVA (mai 2026)",
        tone: "brick",
      },
      {
        value: "31 %",
        label: "des salariés en situation de risque de burn-out",
        sublabel: "Dont 10 % en risque sévère (épuisement avancé)",
        source: "Empreinte Humaine / OpinionWay (2025)",
        tone: "copper",
      },
      {
        value: "18 %",
        label: "se réveillent la nuit en pensant au travail",
        sublabel: "Signal direct de saturation de la récupération mentale",
        source: "Empreinte Humaine / Ipsos BVA (2026)",
        tone: "navy",
      },
      {
        value: "2 à 3 Md€",
        label: "coût social annuel estimé du stress professionnel",
        sublabel: "Absentéisme, perte de productivité et désengagement",
        source: "INRS & Arts et Métiers ParisTech",
        tone: "emerald",
      },
    ],
    chartTitle: "État psychologique déclaré des salariés français (mai 2026) & signaux d'usure",
    chartSubtitle:
      "Répartition nationale des niveaux de détresse psychologique et principaux facteurs d'usure cognitive mesurés en 2025–2026.",
    chartSource:
      "Sources : Empreinte Humaine / Ipsos BVA (mai & déc. 2026, n = 2 000) ; OpinionWay (2025) ; DARES Conditions de travail (2024).",
    warningSignals: [
      {
        title: "Pauses déjeuners ou micro-pauses avalées devant l'écran",
        detail:
          "Sans véritable coupure non numérique (Attention Restoration Theory — Kaplan), le cortex préfrontal reste saturé l'après-midi et le taux d'erreur grimpe.",
      },
      {
        title: "Iso-strain silencieux (forte exigence + faible soutien)",
        detail:
          "Selon le modèle Karasek-Johnson (SUMER), le cumul d'une forte charge, d'une faible autonomie et d'un isolement collectif multiplie le risque d'arrêt long.",
      },
      {
        title: "Surcharge acoustique & lumineuse en open-space",
        detail:
          "Bruit ambiant continu, absence de zone calme pour les appels sensibles, fatigue visuelle et tension posturale non traitées au poste.",
      },
      {
        title: "Pics de charge récurrents jamais lissés",
        detail:
          "Clôtures mensuelles, fins de semaine tendues ou pics saisonniers gérés uniquement en mode pompier sans phase de récupération programmée.",
      },
    ],
    scientificAnchor: {
      researchers: "R. & S. Kaplan (1989, ART) · Karasek & Theorell (1990) · Schaufeli (UWES)",
      summary:
        "L'Attention Restoration Theory (Kaplan, 1989) établit que l'attention dirigée est une ressource biologique épuisable qui ne se régénère pas en changeant simplement d'écran. Le modèle Karasek-Johnson démontre quant à lui que le soutien social (collègues + hiérarchie) constitue le principal amortisseur physiologique face aux pics d'exigence.",
      legalRefs: [
        {
          code: "Art. L. 4121-2 (4°)",
          title: "Adaptation du travail à l'homme",
          detail:
            "Conception des postes de travail, choix des équipements et des méthodes de travail en vue d'atténuer le travail monotone et cadencé.",
        },
        {
          code: "Art. L. 4161-1",
          title: "Prévention des facteurs de risques professionnels",
          detail:
            "Prise en compte des contraintes physiques, rythmes et environnement de travail dans le DUERP et le PAPRIPACT.",
        },
      ],
    },
    protocolSteps: [
      {
        num: "01",
        title: "Cartographie Karasek-Johnson & rythmes réels",
        duration: "J0 · Diagnostic 48 h",
        description:
          "Identification des équipes exposées au Job-Strain / Iso-Strain, des pics d'amplitude hebdomadaires et des nuisances environnementales au poste.",
        output: "Quadrant Karasek anonymisé (p. 5 du rapport 14 p.) + priorités d'aménagement.",
      },
      {
        num: "02",
        title: "Lissage des pics & sas de récupération réelle",
        duration: "S4 à S8",
        description:
          "Rééquilibrage des tâches exigeantes en matinée, pauses sécurisées sans écran, lissage des pics de fin de semaine et sas de décompression après situations tendues.",
        output: "Plan de régulation des rythmes + règles d'entraide et de binômage sur les pics.",
      },
      {
        num: "03",
        title: "Ajustements neuro-ergonomiques ciblés",
        duration: "S6 à S10",
        description:
          "Aménagements sobres et à fort ROI : zones calmes/acoustique, éclairage, organisation visuelle du poste (sur site et en télétravail) et rituels de soutien collectif.",
        output: "Plan d'aménagement poste/espace chiffré (éligible aides CARSAT / FIPU selon critères).",
      },
    ],
    deliverables48h: [
      "Cartographie Karasek-Johnson (4 quadrants) & mesure d'engagement UWES (p. 5 & p. 10)",
      "Identification des unités à risque d'Iso-Strain sans exposer d'individu (RGPD n ≥ 5)",
      "Plan de lissage des pics d'activité et sas de récupération opérationnels",
      "Recommandations neuro-ergonomiques concrètes sur site et au domicile",
    ],
    caseStudy: {
      context: "PME Logistique (68 salariés — Chefs d'équipe & Exploitation)",
      before:
        "37 % du panel en zone Iso-Strain sur le diagnostic initial, débordements systématiques le vendredi après-midi et pauses non prises lors des pics d'expédition.",
      actions: [
        "Lissage des créneaux transporteurs sur le jeudi/vendredi avec binômage de pause.",
        "Création d'un sas collectif de 10 min en fin de semaine pour clôturer les incidents.",
        "Réorganisation acoustique et visuelle du bureau exploitation (zéro écran secondaire parasite).",
      ],
      afterMetrics: [
        { label: "Arrêts courts (< 15 j) sur 6 mois", value: "12 → 8 (−33,3 %)" },
        { label: "Dépassements d'amplitude non planifiés", value: "0 sur 4 semaines" },
        { label: "Gain axe Exigences émotionnelles", value: "2/4 → 3/4" },
      ],
    },
    faqs: [
      {
        q: "Est-ce du coaching bien-être ou de la sophrologie ?",
        a: "Non, jamais. Briser les Frontières intervient uniquement sur l'organisation réelle du travail, les rythmes opérationnels, l'environnement au poste et la prévention primaire RPS (posture 100 % non clinique).",
      },
      {
        q: "Que se passe-t-il si une détresse psychologique individuelle est repérée ?",
        a: "Nous ne sommes ni médecins ni psychologues. Conformément à notre déontologie stricte, les coordonnées du SPSTI (médecine du travail) ou d'un psychologue externe sont communiquées uniquement au salarié qui en fait la demande, sans aucune transmission médicale à l'employeur.",
      },
    ],
  },

  // ===========================================================================
  // 5. S — STABILISER
  // ===========================================================================
  {
    slug: "stabiliser",
    order: "05",
    letter: "S",
    title: "Stabiliser",
    shortDesc:
      "Ancrer des repères autonomes et re-mesurer les écarts à J+90 (référentiels Gollac/Karasek & Grille Score 24).",
    seoTitle: "Pilier S — Stabiliser | Méthode C.O.M.E.S. · Briser les Frontières",
    seoDescription:
      "Ancrez durablement vos acquis, pilotez votre PAPRIPACT/DUERP (archivage 40 ans) et mesurez le ROI réel à J+90 et +6 mois avec la Grille Score 24.",
    heroEyebrow: "PILIER 05 / 05 · MÉTHODE OPÉRATIONNELLE C.O.M.E.S.",
    heroHeadline: "Stabiliser les acquis, autonomiser vos équipes et prouver le ROI au CODIR et au CSE.",
    heroLead:
      "Un diagnostic sans suivi retombe en 6 semaines. Stabiliser transforme les nouvelles règles en réflexes autonomes, assure votre conformité DUERP / PAPRIPACT devant le CSE et apporte une preuve chiffrée Avant / Après à J+90 et +6 mois.",
    gollacAxes: [
      "Axe 6 — Sécurité & stabilité des règles",
      "Gouvernance DUERP / PAPRIPACT (art. L. 4121-3-1 & L. 2312-27)",
      "Re-mesure Avant / Après (Gollac, Karasek, UWES & Grille Score 24)",
    ],
    score24Weight: "Levier n° 1 sur la traçabilité DUERP & l'autonomie d'équipe (95/100)",
    heroImage: "/images/blf-stabiliser-codir.jpg",
    heroImageAlt: "Comité de direction examinant la feuille de route C.O.M.E.S. et le bilan d'impact",
    heroImageCaption:
      "Gouvernance légère : 3 COPIL Flash de 30 minutes (J+30, J+60, J+90) et restitution chiffrée prête pour le CSE.",
    secondaryImage: "/images/livrable-duerp-comes-extrait.jpg",
    secondaryImageAlt: "Extrait anonymisé du Plan d'actions DUERP C.O.M.E.S. (p. 13)",
    secondaryImageCaption:
      "Plan d'actions DUERP C.O.M.E.S. (p. 13) et Note d'intégration PAPRIPACT prêts pour archivage légal 40 ans.",
    kpis: [
      {
        value: "−73 j",
        label: "de durée d'absence moyenne avec accompagnement structuré",
        sublabel: "ROI direct sur les arrêts longs et le retour à l'emploi",
        source: "Malakoff Humanis, Étude Absentéisme 2026",
        tone: "emerald",
      },
      {
        value: "72 %",
        label: "des salariés jugent difficile la reprise après 30 j d'arrêt",
        sublabel: "D'où l'importance de repères clairs et d'un cadre stabilisé",
        source: "Malakoff Humanis, Étude Absentéisme 2026",
        tone: "brick",
      },
      {
        value: "40 ans",
        label: "d'obligation légale de conservation du DUERP & versions",
        sublabel: "Traçabilité complète du volet RPS & PV CSE (art. R. 4121-4)",
        source: "Code du travail — Loi Santé au Travail",
        tone: "navy",
      },
      {
        value: "−30 %",
        label: "déduction OETH sur le coût de main-d'œuvre HT",
        sublabel: "Facture ventilée + attestation annuelle pour la DSN d'avril",
        source: "Code du travail — Art. D. 5212-22",
        tone: "copper",
      },
    ],
    chartTitle: "Mesure d'impact Avant / Après sur la Grille Score 24 (6 axes Gollac — J0 vs +6 mois)",
    chartSubtitle:
      "Modèle de restitution de clôture remis au CODIR et au CSE : progression objectivée axe par axe (échelle 0 à 4) et suivi d'exécution PAPRIPACT.",
    chartSource:
      "Modèle de pilotage Grille Score 24 (dossier fil rouge anonymisé SAS Champagne Logistique & Distribution : 10/24 → 18/24, cible 16/24 atteinte) · Repères nationaux Malakoff Humanis 2026.",
    warningSignals: [
      {
        title: "Effet soufflé après un audit ou un atelier",
        detail:
          "Les bonnes résolutions tiennent 15 jours puis disparaissent au premier pic d'activité ou lors de l'arrivée de nouveaux collaborateurs non formés aux règles.",
      },
      {
        title: "DUERP figé sans preuve d'efficacité",
        detail:
          "Les actions sont listées sur papier mais ni chiffrées, ni pilotées, ni évaluées par des indicateurs mesurables devant le CSE (art. L. 4121-3-1).",
      },
      {
        title: "Dépendance à un consultant externe",
        detail:
          "L'entreprise paie des interventions répétitives sans jamais transférer d'outils simples aux managers et au référent RH/QSE interne.",
      },
      {
        title: "Reprises après arrêt long non cadrées",
        detail:
          "Un salarié revient après 30+ jours d'arrêt sur le même poste désorganisé, exposant à une rechute rapide évitable.",
      },
    ],
    scientificAnchor: {
      researchers: "Code du travail (Loi du 2 août 2021) · Référentiels INRS / ANACT · Méthode C.O.M.E.S.",
      summary:
        "La loi Santé au Travail impose désormais non seulement d'évaluer les risques, mais de définir des indicateurs de résultat et de justifier devant le CSE toute mesure non exécutée. Re-mesurer objectivement les écarts à J+90 / +6 mois boucle la boucle de prévention primaire et sécurise juridiquement l'employeur.",
      legalRefs: [
        {
          code: "Art. L. 2312-27",
          title: "Consultation annuelle du CSE & PV officiel",
          detail:
            "Le PAPRIPACT et le bilan de l'année écoulée sont présentés pour avis au CSE ; le procès-verbal est indispensable pour les marchés publics et subventions CARSAT.",
        },
        {
          code: "Art. R. 4121-4",
          title: "Archivage DUERP sur 40 ans",
          detail:
            "Les versions successives du DUERP et les programmes d'actions associés doivent être conservés pendant au moins 40 ans (exports PDF & XML pérennes fournis par BLF).",
        },
      ],
    },
    protocolSteps: [
      {
        num: "01",
        title: "Gouvernance COPIL Flash (J+30, J+60, J+90)",
        duration: "3 × 30 min",
        description:
          "Points courts avec la direction et le référent RH/QSE pour lever les blocages, vérifier la tenue des rituels (> 85 %) et ajuster la feuille de route.",
        output: "Comptes-rendus d'arbitrage + taux d'avancement en direct des 5 chantiers C.O.M.E.S.",
      },
      {
        num: "02",
        title: "Transfert d'autonomie aux managers & onboarding",
        duration: "S8 à S12",
        description:
          "Remise de la boîte à outils interne (trame de point 15 min, charte 6 règles, kit d'intégration des nouveaux arrivants) pour prévenir toute dérive à l'embauche.",
        output: "Kit interne autonome utilisable sans prestataire externe.",
      },
      {
        num: "03",
        title: "Re-mesure Avant / Après & Bilan CSE",
        duration: "J+90 / +6 mois",
        description:
          "Seconde passation anonyme (Gollac, Karasek, UWES, Grille Score 24), calcul du Delta par axe et édition du Bilan de Clôture + archivage PDF/XML 40 ans.",
        output: "Bilan d'Impact +6 mois (preuve de ROI CODIR/CSE) + Note PAPRIPACT N+1.",
      },
    ],
    deliverables48h: [
      "Feuille de route opérationnelle C.O.M.E.S. 90 jours (frise S1–S12 + jalons COPIL)",
      "Note d'intégration DUERP / PAPRIPACT prête à copier dans votre outil RH ou PV CSE",
      "Bilan de Clôture & Mesure d'Impact Avant/Après (Delta Score 24 + indicateurs RH)",
      "Archive pérenne (PDF, XLSX avec formules & XML normé 40 ans) + attestation OETH",
    ],
    caseStudy: {
      context: "PME Logistique & Distribution (68 salariés — Bilan complet +6 mois)",
      before:
        "Score 24 initial à 10/24 (Zone d'alerte organisationnelle), 12 arrêts courts (< 15 j) et 3 arrêts longs sur la période de référence.",
      actions: [
        "Déploiement intégral des 5 chantiers C.O.M.E.S. pilotés par 3 COPIL Flash de 30 min.",
        "Intégration des 2 actions RPS (2 400 € HT) dans le PAPRIPACT soumis au CSE.",
        "Re-mesure anonyme à +6 mois et préparation de l'extension N+1 aux équipes Quais.",
      ],
      afterMetrics: [
        { label: "Progression Grille Score 24", value: "10/24 → 18/24 (+8 pts)" },
        { label: "Arrêts courts / longs", value: "−33,3 % / 3 → 1" },
        { label: "Exécution PAPRIPACT & rituels", value: "100 % / 88 %" },
      ],
    },
    faqs: [
      {
        q: "Briser les Frontières remplace-t-il un IPRP enregistré DREETS ou la médecine du travail ?",
        a: "Non. Nous intervenons exclusivement en conseil organisationnel et appui méthodologique RPS (APE 70.22Z). L'employeur conserve la responsabilité légale de son DUERP/PAPRIPACT (art. L. 4121-1), en complémentarité fluide avec votre SPSTI et vos élus CSE.",
      },
      {
        q: "Comment fonctionne la déduction OETH de 30 % ?",
        a: "Pour toute entreprise assujettie (≥ 20 salariés), nos prestations éligibles au titre de l'article D. 5212-22 du Code du travail ouvrent droit à une déduction égale à 30 % du coût de main-d'œuvre HT. Nous fournissons systématiquement la facture ventilée et l'attestation annuelle exploitable en DSN d'avril.",
      },
    ],
  },
];

export function getComesPillarBySlug(slug: string): ComesPillarData | undefined {
  return COMES_PILLARS.find((p) => p.slug === slug);
}

export function getAdjacentPillars(slug: ComesSlug): {
  prev: ComesPillarData | null;
  next: ComesPillarData | null;
} {
  const idx = COMES_PILLARS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? COMES_PILLARS[idx - 1] : null,
    next: idx < COMES_PILLARS.length - 1 ? COMES_PILLARS[idx + 1] : null,
  };
}
