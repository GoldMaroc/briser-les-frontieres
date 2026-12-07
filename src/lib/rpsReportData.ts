// Généré automatiquement depuis blf-report (schema.py + demo_data.py + report.css)
// 100 % privé admin — Modèles scientifiques Gollac (2011), Karasek-Johnson (SUMER), UWES, eNPS & C.O.M.E.S.

export interface RpsQuestion {
  code: string;
  label: string;
  framework: string;
  axis: string;
  subtheme: string;
  scale_max: number;
  reversed: boolean;
  comes: string;
}

export interface ComesActionDef {
  pillar: string;
  pillar_name: string;
  action: string;
  kpi: string;
}

export interface RpsSchema {
  meta: {
    brand: string;
    founder: string;
    role: string;
    siren: string;
    city: string;
    phone: string;
    email: string;
    website: string;
    oeth_statement: string;
  };
  gollacAxes: Record<string, string>;
  gollacColors: Record<string, string>;
  gollac: RpsQuestion[];
  kEx: RpsQuestion[];
  kLat: RpsQuestion[];
  kComp: RpsQuestion[];
  kSou: RpsQuestion[];
  uwes: RpsQuestion[];
  app: RpsQuestion[];
  signals: RpsQuestion[];
  irritants: string[];
  overtime: string[];
  comesLib: Record<string, ComesActionDef>;
}

export type RpsRespondentRow = Record<string, string | number>;

export const RPS_SCHEMA: RpsSchema = {
  "meta": {
    "brand": "BRISER LES FRONTIÈRES",
    "founder": "Mounir Byar",
    "role": "Fondateur · Ingénierie organisationnelle & Prévention RPS",
    "city": "1 Rue Charles Marq, 51100 Reims",
    "phone": "06 15 17 77 02",
    "email": "contact@briserlesfrontieres.fr",
    "website": "briserlesfrontieres.fr",
    "siren": "513 852 020",
    "oeth_statement": "Éligibilité OETH (art. D5212-22 du Code du travail) : les prestations intellectuelles de Briser les Frontières ouvrent droit, pour les entreprises assujetties (≥ 20 ETP), à une déduction égale à 30 % du coût de main-d'œuvre HT (plafonnée à 50 % de la contribution brute si le taux d'emploi direct est < 3 %, ou 75 % s'il est ≥ 3 %). Facture ventilée (part main-d'œuvre) et attestation annuelle fournies pour votre DSN d'avril."
  },
  "gollacAxes": {
    "G1": "Intensité & temps de travail",
    "G2": "Exigences émotionnelles",
    "G3": "Autonomie & marges de manœuvre",
    "G4": "Rapports sociaux & reconnaissance",
    "G5": "Conflits de valeurs",
    "G6": "Insécurité de la situation de travail"
  },
  "gollacColors": {
    "G1": "#D94826",
    "G2": "#B88A65",
    "G3": "#0F5C45",
    "G4": "#1E40AF",
    "G5": "#7C3AED",
    "G6": "#0B192C"
  },
  "gollac": [
    {
      "code": "G1_POSTE_1",
      "label": "Mon travail correspond à ma fiche de poste ou repère métier.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Poste de travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G1_POSTE_2",
      "label": "Les règles et consignes nécessaires à mon travail sont claires.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Poste de travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G1_TEMPS_1",
      "label": "Je dispose du temps nécessaire pour exécuter correctement mon travail.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Temps de travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "G1_TEMPS_2",
      "label": "Ma charge de travail m'oblige à travailler hors des horaires prévus.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Temps de travail",
      "scale_max": 5,
      "reversed": true,
      "comes": "O"
    },
    {
      "code": "G1_TEMPS_3",
      "label": "Entre deux journées ou le week-end, j'ai le temps de récupérer.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Temps de travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "G1_INTENS_1",
      "label": "Je suis fréquemment interrompu(e) par des tâches imprévues ou urgences.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Intensité & interruptions",
      "scale_max": 5,
      "reversed": true,
      "comes": "M"
    },
    {
      "code": "G1_INTENS_2",
      "label": "Je dois souvent travailler dans l'urgence au détriment de la sérénité.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Intensité & interruptions",
      "scale_max": 5,
      "reversed": true,
      "comes": "O"
    },
    {
      "code": "G1_MOYENS_1",
      "label": "Je dispose des outils, logiciels et moyens adaptés à mes missions.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Moyens du travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "G1_MOYENS_2",
      "label": "Les réunions et flux numériques (mails/messageries) restent maîtrisables.",
      "framework": "gollac",
      "axis": "G1",
      "subtheme": "Moyens du travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "G2_CLI_1",
      "label": "Mes relations avec les clients / usagers / partenaires sont sereines.",
      "framework": "gollac",
      "axis": "G2",
      "subtheme": "Relations externes",
      "scale_max": 5,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "G2_CLI_2",
      "label": "Je suis souvent amené(e) à cacher mes émotions ou absorber des tensions.",
      "framework": "gollac",
      "axis": "G2",
      "subtheme": "Relations externes",
      "scale_max": 5,
      "reversed": true,
      "comes": "É"
    },
    {
      "code": "G2_INT_1",
      "label": "Je peux exprimer un désaccord ou une difficulté en interne sans crainte.",
      "framework": "gollac",
      "axis": "G2",
      "subtheme": "Relations internes",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G2_INT_2",
      "label": "La pression émotionnelle liée au travail perturbe mes nuits ou mon repos.",
      "framework": "gollac",
      "axis": "G2",
      "subtheme": "Relations internes",
      "scale_max": 5,
      "reversed": true,
      "comes": "É"
    },
    {
      "code": "G3_MOTIV_1",
      "label": "Mon travail mobilise mes compétences de façon stimulante (non répétitive).",
      "framework": "gollac",
      "axis": "G3",
      "subtheme": "Motivation professionnelle",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "G3_MOTIV_2",
      "label": "J'ai la possibilité de développer mes compétences et d'évoluer.",
      "framework": "gollac",
      "axis": "G3",
      "subtheme": "Motivation professionnelle",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "G3_LAT_1",
      "label": "Je dispose de marges de manœuvre pour organiser mon travail et mes priorités.",
      "framework": "gollac",
      "axis": "G3",
      "subtheme": "Latitude décisionnelle",
      "scale_max": 5,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "G3_LAT_2",
      "label": "Je peux aménager mon organisation (dont télétravail) de manière équilibrée.",
      "framework": "gollac",
      "axis": "G3",
      "subtheme": "Latitude décisionnelle",
      "scale_max": 5,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "G4_RECO_1",
      "label": "Mes efforts et résultats sont reconnus à leur juste valeur par ma hiérarchie.",
      "framework": "gollac",
      "axis": "G4",
      "subtheme": "Reconnaissance",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G4_SOUT_1",
      "label": "En cas de difficulté ou de pic de charge, je suis soutenu(e) par mon manager.",
      "framework": "gollac",
      "axis": "G4",
      "subtheme": "Soutien managérial",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "G4_SOUT_2",
      "label": "L'entraide et la solidarité entre collègues fonctionnent bien au quotidien.",
      "framework": "gollac",
      "axis": "G4",
      "subtheme": "Entraide équipe",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "G4_COMM_1",
      "label": "La communication interne et la transparence des décisions sont satisfaisantes.",
      "framework": "gollac",
      "axis": "G4",
      "subtheme": "Communication interne",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G4_SOC_1",
      "label": "Le climat social et le respect mutuel au sein de l'entreprise sont sains.",
      "framework": "gollac",
      "axis": "G4",
      "subtheme": "Relations sociales",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "G5_QUAL_1",
      "label": "J'ai les moyens de réaliser un travail de qualité dont je suis fier(e).",
      "framework": "gollac",
      "axis": "G5",
      "subtheme": "Qualité du travail",
      "scale_max": 5,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "G5_ETH_1",
      "label": "Il m'arrive de devoir faire des choses que je désapprouve sur le plan professionnel.",
      "framework": "gollac",
      "axis": "G5",
      "subtheme": "Conflits éthiques",
      "scale_max": 5,
      "reversed": true,
      "comes": "C"
    },
    {
      "code": "G5_UTIL_1",
      "label": "J'ai le sentiment que mon travail est réellement utile aux autres.",
      "framework": "gollac",
      "axis": "G5",
      "subtheme": "Sentiment d'utilité",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G6_POSTE_1",
      "label": "Les changements d'organisation sont annoncés et accompagnés clairement.",
      "framework": "gollac",
      "axis": "G6",
      "subtheme": "Stabilité du poste",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "G6_EMPL_1",
      "label": "Je suis serein(e) quant à la stabilité de mon emploi et mon avenir ici.",
      "framework": "gollac",
      "axis": "G6",
      "subtheme": "Sécurité de l'emploi",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "G6_ENTR_1",
      "label": "J'ai confiance dans la santé économique et la trajectoire de l'entreprise.",
      "framework": "gollac",
      "axis": "G6",
      "subtheme": "Avenir entreprise",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    }
  ],
  "kEx": [
    {
      "code": "K_EX_1",
      "label": "Je dois travailler très vite.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_EX_2",
      "label": "Mon travail est très intense.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_EX_3",
      "label": "On me demande de réaliser une quantité excessive de travail.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_EX_4",
      "label": "Je n'ai pas le temps nécessaire pour effectuer mon travail correctement.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_EX_5",
      "label": "Je reçois souvent des ordres contradictoires.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "K_EX_6",
      "label": "Mon travail nécessite de longues périodes de concentration.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "K_EX_7",
      "label": "Je suis souvent contraint(e) de reprendre plus tard mes tâches inachevées.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_EX_8",
      "label": "Je suis très souvent interrompu(e) dans mon travail.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "K_EX_9",
      "label": "Je dois souvent attendre les autres pour avancer dans mon travail.",
      "framework": "karasek",
      "axis": "EXIGENCE",
      "subtheme": "Exigence",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    }
  ],
  "kLat": [
    {
      "code": "K_LAT_1",
      "label": "Je suis libre de décider comment je fais mon travail.",
      "framework": "karasek",
      "axis": "AUTONOMIE_LAT",
      "subtheme": "Latitude",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_LAT_2",
      "label": "Mon travail me permet de prendre des décisions moi-même.",
      "framework": "karasek",
      "axis": "AUTONOMIE_LAT",
      "subtheme": "Latitude",
      "scale_max": 4,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "K_LAT_3",
      "label": "J'ai la possibilité d'influencer le déroulement de mes missions.",
      "framework": "karasek",
      "axis": "AUTONOMIE_LAT",
      "subtheme": "Latitude",
      "scale_max": 4,
      "reversed": false,
      "comes": "C"
    }
  ],
  "kComp": [
    {
      "code": "K_COMP_1",
      "label": "Les tâches que j'effectue ne sont pas répétitives.",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "K_COMP_2",
      "label": "Dans mon travail, j'apprends souvent des choses nouvelles.",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "K_COMP_3",
      "label": "Mon travail me demande d'être créatif(ve).",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "K_COMP_4",
      "label": "Dans mon travail, j'ai des activités variées.",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "K_COMP_5",
      "label": "Mon travail me demande un haut niveau de compétence.",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "K_COMP_6",
      "label": "J'ai l'occasion de développer mes compétences professionnelles.",
      "framework": "karasek",
      "axis": "AUTONOMIE_COMP",
      "subtheme": "Compétences",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    }
  ],
  "kSou": [
    {
      "code": "K_SOU_M1",
      "label": "Mon manager prête attention à ce que je dis.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien manager",
      "scale_max": 4,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "K_SOU_M2",
      "label": "Mon manager se soucie du bien-être des collaborateurs.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien manager",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "K_SOU_M3",
      "label": "Mon manager m'aide à réussir ma mission.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien manager",
      "scale_max": 4,
      "reversed": false,
      "comes": "O"
    },
    {
      "code": "K_SOU_M4",
      "label": "Mon manager réussit à faire travailler l'équipe ensemble.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien manager",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "K_SOU_C1",
      "label": "Les collègues avec qui je travaille sont compétents.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien collègues",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "K_SOU_C2",
      "label": "Les collègues avec qui je travaille s'intéressent à moi.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien collègues",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "K_SOU_C3",
      "label": "Les collègues avec qui je travaille sont amicaux.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien collègues",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "K_SOU_C4",
      "label": "Les collègues avec qui je travaille m'aident à mener mes tâches à bien.",
      "framework": "karasek",
      "axis": "SOUTIEN",
      "subtheme": "Soutien collègues",
      "scale_max": 4,
      "reversed": false,
      "comes": "S"
    }
  ],
  "uwes": [
    {
      "code": "U_SENS_1",
      "label": "Je trouve du sens et de l'utilité dans le travail que je réalise.",
      "framework": "uwes",
      "axis": "SENS",
      "subtheme": "Sens",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "U_SENS_2",
      "label": "Mon travail m'enthousiasme et me stimule professionnellement.",
      "framework": "uwes",
      "axis": "SENS",
      "subtheme": "Sens",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "U_SENS_3",
      "label": "Je suis fier(e) du travail que j'accomplis au quotidien.",
      "framework": "uwes",
      "axis": "SENS",
      "subtheme": "Sens",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "U_ENER_1",
      "label": "Je me sens plein(e) d'énergie au travail la plupart du temps.",
      "framework": "uwes",
      "axis": "ENERGIE",
      "subtheme": "Énergie",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "U_ENER_2",
      "label": "Je parviens à maintenir mon niveau d'énergie jusqu'en fin de journée.",
      "framework": "uwes",
      "axis": "ENERGIE",
      "subtheme": "Énergie",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "U_ENER_3",
      "label": "Le matin, j'aborde ma journée de travail avec sérénité.",
      "framework": "uwes",
      "axis": "ENERGIE",
      "subtheme": "Énergie",
      "scale_max": 5,
      "reversed": false,
      "comes": "É"
    },
    {
      "code": "U_CONC_1",
      "label": "Je suis pleinement concentré(e) sur mon travail.",
      "framework": "uwes",
      "axis": "CONCENTRATION",
      "subtheme": "Concentration",
      "scale_max": 5,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "U_CONC_2",
      "label": "Le temps passe vite lorsque je travaille sur mes dossiers de fond.",
      "framework": "uwes",
      "axis": "CONCENTRATION",
      "subtheme": "Concentration",
      "scale_max": 5,
      "reversed": false,
      "comes": "M"
    },
    {
      "code": "U_CONC_3",
      "label": "Je peux travailler sans être constamment interrompu(e).",
      "framework": "uwes",
      "axis": "CONCENTRATION",
      "subtheme": "Concentration",
      "scale_max": 5,
      "reversed": false,
      "comes": "M"
    }
  ],
  "app": [
    {
      "code": "APP_1",
      "label": "Je suis fier(e) de faire partie de cette entreprise.",
      "framework": "appartenance",
      "axis": "APPARTENANCE",
      "subtheme": "Fierté",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    },
    {
      "code": "APP_2",
      "label": "Je partage la vision à long terme de la direction.",
      "framework": "appartenance",
      "axis": "APPARTENANCE",
      "subtheme": "Vision",
      "scale_max": 5,
      "reversed": false,
      "comes": "C"
    },
    {
      "code": "APP_3",
      "label": "Je compte rester dans l'entreprise à long terme.",
      "framework": "appartenance",
      "axis": "APPARTENANCE",
      "subtheme": "Fidélisation",
      "scale_max": 5,
      "reversed": false,
      "comes": "S"
    }
  ],
  "signals": [
    {
      "code": "SIG_AGRESS",
      "label": "Avez-vous subi des agressions verbales ou comportements hostiles répétés (12 derniers mois) ?",
      "framework": "signal",
      "axis": "SIGNAL",
      "subtheme": "Agressions",
      "scale_max": 1,
      "reversed": true,
      "comes": "S"
    },
    {
      "code": "SIG_HARC_M",
      "label": "Avez-vous été confronté(e) à des faits relevant de harcèlement moral ?",
      "framework": "signal",
      "axis": "SIGNAL",
      "subtheme": "Harcèlement moral",
      "scale_max": 1,
      "reversed": true,
      "comes": "S"
    },
    {
      "code": "SIG_HARC_S",
      "label": "Avez-vous été confronté(e) à des faits ou propos à connotation sexuelle non désirés ?",
      "framework": "signal",
      "axis": "SIGNAL",
      "subtheme": "Harcèlement sexuel",
      "scale_max": 1,
      "reversed": true,
      "comes": "S"
    }
  ],
  "irritants": [
    "Interruptions incessantes (sollicitations, téléphone, messageries)",
    "Surcharge d'e-mails et réunions peu utiles",
    "Priorités floues ou demandes de dernière minute",
    "Manque de temps pour les dossiers de fond",
    "Outils numériques lents ou mal interconnectés",
    "Débordement sur les horaires (soir / week-end / télétravail)",
    "Manque de reconnaissance ou de feedback managérial",
    "Bruit / aménagement ergonomique du poste (site ou domicile)",
    "Communication insuffisante entre services",
    "Manque de clarté sur les changements d'organisation"
  ],
  "overtime": [
    "Tôt le matin ou tard le soir",
    "Le samedi",
    "Le dimanche ou jours fériés",
    "Pendant les congés",
    "Heures supplémentaires régulières",
    "Impact direct sur la vie privée"
  ],
  "comesLib": {
    "Poste de travail": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Clarifier les périmètres de responsabilité (matrice RACI simplifiée) et les règles d'arbitrage hebdomadaire par équipe.",
      "kpi": "≥ 80 % de réponses positives sur la clarté des consignes à J+90."
    },
    "Temps de travail": {
      "pillar": "O",
      "pillar_name": "Organiser",
      "action": "Instaurer un arbitrage hebdomadaire de la charge (capacité réelle vs demandes entrantes) et poser une charte de droit à la déconnexion effective (art. L1222-9).",
      "kpi": "Baisse de ≥ 20 pts des débordements hors horaires prévus à J+90."
    },
    "Intensité & interruptions": {
      "pillar": "M",
      "pillar_name": "Maîtriser",
      "action": "Sanctuariser 2 plages quotidiennes de travail profond sans notifications (deep work), canaliser les urgences via un protocole d'escalade unique et limiter les réunions à 30/45 min.",
      "kpi": "Recul de ≥ 25 pts sur l'item interruptions imprévues & gain mesuré Grille Score 24."
    },
    "Moyens du travail": {
      "pillar": "O",
      "pillar_name": "Organiser",
      "action": "Auditer et simplifier les outils/canaux numériques redondants, puis déployer un kit d'hygiène numérique et d'aménagement du poste (sur site et en télétravail).",
      "kpi": "Réduction du nombre de canaux actifs et hausse ≥ +1,5 pt/10 sur Moyens du travail."
    },
    "Relations externes": {
      "pillar": "M",
      "pillar_name": "Maîtriser",
      "action": "Mettre en place un protocole de gestion des situations tendues clients/usagers (relais managérial immédiat, temps de décompression post-incident).",
      "kpi": "100 % des équipes exposées formées au protocole de relais en J+60."
    },
    "Relations internes": {
      "pillar": "É",
      "pillar_name": "Énergiser",
      "action": "Instaurer des points d'équipe courts orientés résolution de frictions (sans jugement) et réguler les délais de réponse en soirée pour préserver la récupération.",
      "kpi": "Baisse des perturbations nocturnes et hausse ≥ +1,2 pt/10 sur la liberté d'expression interne."
    },
    "Motivation professionnelle": {
      "pillar": "É",
      "pillar_name": "Énergiser",
      "action": "Rééquilibrer les tâches répétitives par rotation ou automatisation simple et redonner de la visibilité sur les parcours de montée en compétences.",
      "kpi": "Progression du pilier UWES Énergie & Sens de ≥ +1,0 pt/10 à J+90."
    },
    "Latitude décisionnelle": {
      "pillar": "O",
      "pillar_name": "Organiser",
      "action": "Augmenter l'autonomie opérationnelle (pilotage par objectifs hebdomadaires plutôt que micro-contrôle) et sécuriser l'organisation du travail hybride/télétravail.",
      "kpi": "Hausse du score moyen Autonomie Karasek au-dessus du seuil SUMER (> 70)."
    },
    "Reconnaissance": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Former les managers de proximité au feedback factuel régulier (reconnaissance des efforts, pas uniquement des alertes) lors de points 1-to-1 courts.",
      "kpi": "Progression ≥ +1,5 pt/10 sur l'item Reconnaissance à J+90."
    },
    "Soutien managérial": {
      "pillar": "S",
      "pillar_name": "Stabiliser",
      "action": "Dégager du temps réel d'encadrement aux managers (allègement administratif) afin qu'ils puissent soutenir activement leurs équipes en cas de pic d'activité.",
      "kpi": "Score Soutien social Karasek ≥ 24 pour plus de 80 % des collaborateurs."
    },
    "Entraide équipe": {
      "pillar": "S",
      "pillar_name": "Stabiliser",
      "action": "Ritualiser un point hebdomadaire d'entraide inter-postes (15 min) pour repérer les engorgements et redistribuer la charge avant saturation.",
      "kpi": "Maintien ou hausse du score Entraide équipe ≥ 7,5/10."
    },
    "Communication interne": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Mettre en place une note de cap mensuelle concise (décisions prises, priorités du mois, arbitrages) relayée de façon homogène par tous les managers.",
      "kpi": "Réduction de l'écart Managers/Collaborateurs < 1,0 pt/10 sur Communication."
    },
    "Relations sociales": {
      "pillar": "S",
      "pillar_name": "Stabiliser",
      "action": "Formaliser une charte de fonctionnement collectif co-construite (respect, horaires, droit à l'erreur) et suivre le climat avec le CSE/CSSCT.",
      "kpi": "Zéro signal critique non traité et satisfaction Climat ≥ 7,5/10."
    },
    "Qualité du travail": {
      "pillar": "O",
      "pillar_name": "Organiser",
      "action": "Identifier et supprimer les obstacles majeurs à la qualité empêchée (doubles saisies, délais irréalistes) via un atelier terrain par service.",
      "kpi": "Baisse de ≥ 20 pts des réponses négatives sur Qualité du travail."
    },
    "Conflits éthiques": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Ouvrir un espace régulé d'arbitrage métier entre exigences commerciales/quantitatives et standards professionnels attendus.",
      "kpi": "Taux de réponses négatives Conflits éthiques ramené sous 15 %."
    },
    "Sentiment d'utilité": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Partager régulièrement les retours concrets clients/usagers et l'impact réel du travail de chaque service sur la chaîne de valeur.",
      "kpi": "Maintien du Sentiment d'utilité ≥ 8,0/10."
    },
    "Stabilité du poste": {
      "pillar": "C",
      "pillar_name": "Clarifier",
      "action": "Accompagner chaque évolution d'organisation par un cadrage écrit préalable (pourquoi, calendrier, impacts concrets au poste) avant déploiement.",
      "kpi": "Progression ≥ +1,5 pt/10 sur la lisibilité des changements."
    },
    "Sécurité de l'emploi": {
      "pillar": "S",
      "pillar_name": "Stabiliser",
      "action": "Renforcer la visibilité sur la feuille de route à 12 mois et les perspectives internes (entretiens professionnels, mobilité, formation).",
      "kpi": "Réduction de l'anxiété perçue sur l'emploi et stabilisation du turnover."
    },
    "Avenir entreprise": {
      "pillar": "S",
      "pillar_name": "Stabiliser",
      "action": "Organiser un point trimestriel transparent de la direction sur les perspectives économiques, réussites et chantiers prioritaires.",
      "kpi": "Progression de l'eNPS de ≥ +15 points à J+90."
    }
  }
};

export const RPS_DEMO_ROWS: RpsRespondentRow[] = [{"ID_Anonyme": "R001", "Service": "Production / Opérations", "Statut": "Manager", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 4, "G1_TEMPS_3": 1, "G1_INTENS_1": 5, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 1, "G2_CLI_1": 1, "G2_CLI_2": 3, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 2, "G3_MOTIV_2": 2, "G3_LAT_1": 3, "G3_LAT_2": 3, "G4_RECO_1": 1, "G4_SOUT_1": 2, "G4_SOUT_2": 1, "G4_COMM_1": 2, "G4_SOC_1": 2, "G5_QUAL_1": 3, "G5_ETH_1": 4, "G5_UTIL_1": 2, "G6_POSTE_1": 4, "G6_EMPL_1": 3, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 4, "K_EX_5": 3, "K_EX_6": 2, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 3, "K_LAT_1": 2, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 4, "K_COMP_4": 3, "K_COMP_5": 4, "K_COMP_6": 3, "K_SOU_M1": 2, "K_SOU_M2": 1, "K_SOU_M3": 3, "K_SOU_M4": 2, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 2, "K_SOU_C4": 2, "U_SENS_1": 2, "U_SENS_2": 3, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 2, "U_ENER_3": 1, "U_CONC_1": 3, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 4, "APP_2": 4, "APP_3": 4, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "Le dimanche ou jours fériés", "Commentaire_Points_Forts": "L'entraide entre collègues est vraiment le point fort de notre équipe au quotidien.", "Commentaire_Ameliorations": "Trop d'interruptions permanentes par téléphone et messagerie : impossible de finir un dossier de fond."}, {"ID_Anonyme": "R002", "Service": "Production / Opérations", "Statut": "Manager", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 4, "G1_TEMPS_1": 2, "G1_TEMPS_2": 5, "G1_TEMPS_3": 2, "G1_INTENS_1": 5, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 1, "G2_CLI_1": 2, "G2_CLI_2": 3, "G2_INT_1": 4, "G2_INT_2": 2, "G3_MOTIV_1": 2, "G3_MOTIV_2": 3, "G3_LAT_1": 5, "G3_LAT_2": 3, "G4_RECO_1": 3, "G4_SOUT_1": 5, "G4_SOUT_2": 3, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 4, "G5_UTIL_1": 5, "G6_POSTE_1": 4, "G6_EMPL_1": 3, "G6_ENTR_1": 3, "K_EX_1": 4, "K_EX_2": 3, "K_EX_3": 1, "K_EX_4": 2, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 1, "K_LAT_1": 4, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 1, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 1, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 5, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 2, "APP_2": 4, "APP_3": 1, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute; Interruptions incessantes (sollicitations, téléphone, messageries)", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir; Heures supplémentaires régulières", "Commentaire_Points_Forts": "Bonne ambiance générale et vrai sentiment d'utilité vis-à-vis de nos clients.", "Commentaire_Ameliorations": "Des priorités changées en urgence le jeudi soir qui forcent à déborder hors horaires."}, {"ID_Anonyme": "R003", "Service": "Production / Opérations", "Statut": "Manager", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 4, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 4, "G1_MOYENS_2": 4, "G2_CLI_1": 4, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 3, "G3_MOTIV_1": 5, "G3_MOTIV_2": 4, "G3_LAT_1": 5, "G3_LAT_2": 4, "G4_RECO_1": 3, "G4_SOUT_1": 4, "G4_SOUT_2": 5, "G4_COMM_1": 3, "G4_SOC_1": 5, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 5, "G6_POSTE_1": 4, "G6_EMPL_1": 2, "G6_ENTR_1": 5, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 3, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 4, "K_COMP_2": 3, "K_COMP_3": 4, "K_COMP_4": 4, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 4, "K_SOU_M2": 4, "K_SOU_M3": 4, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 4, "U_CONC_2": 3, "U_CONC_3": 5, "APP_1": 5, "APP_2": 2, "APP_3": 5, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "Des missions variées qui permettent d'apprendre régulièrement.", "Commentaire_Ameliorations": "Beaucoup de réunions longues sans décisions écrites claires à la sortie."}, {"ID_Anonyme": "R004", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 2, "G1_TEMPS_1": 1, "G1_TEMPS_2": 4, "G1_TEMPS_3": 1, "G1_INTENS_1": 5, "G1_INTENS_2": 5, "G1_MOYENS_1": 2, "G1_MOYENS_2": 2, "G2_CLI_1": 3, "G2_CLI_2": 4, "G2_INT_1": 1, "G2_INT_2": 3, "G3_MOTIV_1": 1, "G3_MOTIV_2": 4, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 3, "G4_SOUT_1": 2, "G4_SOUT_2": 3, "G4_COMM_1": 2, "G4_SOC_1": 4, "G5_QUAL_1": 2, "G5_ETH_1": 3, "G5_UTIL_1": 5, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 4, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 4, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 4, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 1, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 1, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 2, "U_SENS_2": 2, "U_SENS_3": 5, "U_ENER_1": 1, "U_ENER_2": 2, "U_ENER_3": 3, "U_CONC_1": 4, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 3, "APP_2": 1, "APP_3": 4, "eNPS": 4, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Manque de reconnaissance ou de feedback managérial; Bruit / aménagement ergonomique du poste (site ou domicile)", "Debordements_Horaires_QCM": "Pendant les congés", "Commentaire_Points_Forts": "La proximité des locaux et la solidarité dans les périodes de pic sont appréciables.", "Commentaire_Ameliorations": "En télétravail, les sollicitations arrivent tôt le matin et tard le soir sans règle commune."}, {"ID_Anonyme": "R005", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 1, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 2, "G2_INT_1": 2, "G2_INT_2": 5, "G3_MOTIV_1": 4, "G3_MOTIV_2": 3, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 3, "G4_COMM_1": 2, "G4_SOC_1": 2, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 1, "K_EX_5": 2, "K_EX_6": 1, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 4, "K_LAT_3": 3, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 4, "K_COMP_6": 4, "K_SOU_M1": 3, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 2, "U_SENS_2": 5, "U_SENS_3": 3, "U_ENER_1": 2, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 4, "U_CONC_3": 3, "APP_1": 4, "APP_2": 3, "APP_3": 5, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "Le samedi; Impact direct sur la vie privée", "Commentaire_Points_Forts": "Le télétravail partiel aide beaucoup quand il est bien cadré.", "Commentaire_Ameliorations": "Les outils métier demandent trop de doubles saisies, ce qui pèse sur la qualité."}, {"ID_Anonyme": "R006", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 1, "G1_TEMPS_1": 2, "G1_TEMPS_2": 2, "G1_TEMPS_3": 1, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 4, "G2_CLI_1": 4, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 2, "G3_LAT_1": 3, "G3_LAT_2": 1, "G4_RECO_1": 2, "G4_SOUT_1": 4, "G4_SOUT_2": 3, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 2, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 5, "G6_ENTR_1": 5, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 4, "K_EX_6": 3, "K_EX_7": 4, "K_EX_8": 3, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 1, "K_COMP_2": 3, "K_COMP_3": 4, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 2, "K_SOU_M2": 2, "K_SOU_M3": 4, "K_SOU_M4": 1, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 3, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 1, "U_ENER_3": 2, "U_CONC_1": 1, "U_CONC_2": 4, "U_CONC_3": 3, "APP_1": 3, "APP_2": 3, "APP_3": 3, "eNPS": 9, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Bruit / aménagement ergonomique du poste (site ou domicile)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "Les projets clients sont stimulants et la qualité technique est reconnue.", "Commentaire_Ameliorations": "On manque de temps d'échange régulier avec son manager pour arbitrer la charge réelle."}, {"ID_Anonyme": "R007", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 3, "G1_TEMPS_1": 2, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 4, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 2, "G2_INT_1": 3, "G2_INT_2": 4, "G3_MOTIV_1": 4, "G3_MOTIV_2": 4, "G3_LAT_1": 3, "G3_LAT_2": 4, "G4_RECO_1": 3, "G4_SOUT_1": 2, "G4_SOUT_2": 4, "G4_COMM_1": 1, "G4_SOC_1": 4, "G5_QUAL_1": 4, "G5_ETH_1": 2, "G5_UTIL_1": 4, "G6_POSTE_1": 2, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 4, "K_EX_2": 3, "K_EX_3": 2, "K_EX_4": 3, "K_EX_5": 2, "K_EX_6": 4, "K_EX_7": 3, "K_EX_8": 3, "K_EX_9": 2, "K_LAT_1": 1, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 1, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 4, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 4, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 4, "K_SOU_C4": 2, "U_SENS_1": 5, "U_SENS_2": 5, "U_SENS_3": 3, "U_ENER_1": 2, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 4, "APP_1": 3, "APP_2": 3, "APP_3": 2, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute; Interruptions incessantes (sollicitations, téléphone, messageries); Débordement sur les horaires (soir / week-end / télétravail)", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R008", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 4, "G1_INTENS_2": 3, "G1_MOYENS_1": 4, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 3, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 3, "G5_ETH_1": 2, "G5_UTIL_1": 5, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 4, "K_EX_1": 1, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 4, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 2, "K_LAT_2": 4, "K_LAT_3": 4, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 2, "K_COMP_4": 3, "K_COMP_5": 4, "K_COMP_6": 4, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 3, "K_SOU_C3": 4, "K_SOU_C4": 3, "U_SENS_1": 2, "U_SENS_2": 5, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 4, "U_CONC_1": 5, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 5, "APP_2": 5, "APP_3": 2, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Communication insuffisante entre services", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R009", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 4, "G1_TEMPS_1": 2, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 2, "G2_CLI_1": 5, "G2_CLI_2": 3, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 4, "G3_MOTIV_2": 4, "G3_LAT_1": 3, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 3, "G5_ETH_1": 1, "G5_UTIL_1": 4, "G6_POSTE_1": 2, "G6_EMPL_1": 4, "G6_ENTR_1": 2, "K_EX_1": 1, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 4, "K_LAT_2": 4, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 4, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 4, "K_SOU_M2": 3, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 5, "U_ENER_2": 2, "U_ENER_3": 3, "U_CONC_1": 4, "U_CONC_2": 4, "U_CONC_3": 3, "APP_1": 3, "APP_2": 4, "APP_3": 3, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R010", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 2, "G1_TEMPS_3": 2, "G1_INTENS_1": 2, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 4, "G2_CLI_1": 3, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 4, "G3_MOTIV_1": 5, "G3_MOTIV_2": 3, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 3, "G4_SOUT_1": 5, "G4_SOUT_2": 4, "G4_COMM_1": 2, "G4_SOC_1": 5, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 4, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 1, "K_COMP_2": 2, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 1, "K_COMP_6": 3, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 2, "K_SOU_M4": 4, "K_SOU_C1": 3, "K_SOU_C2": 4, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 4, "U_CONC_1": 2, "U_CONC_2": 4, "U_CONC_3": 4, "APP_1": 4, "APP_2": 4, "APP_3": 3, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Priorités floues ou demandes de dernière minute; Interruptions incessantes (sollicitations, téléphone, messageries)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R011", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 2, "G1_TEMPS_1": 1, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 3, "G1_INTENS_2": 2, "G1_MOYENS_1": 2, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 3, "G2_INT_1": 4, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 2, "G3_LAT_1": 2, "G3_LAT_2": 2, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 1, "G5_QUAL_1": 4, "G5_ETH_1": 4, "G5_UTIL_1": 2, "G6_POSTE_1": 2, "G6_EMPL_1": 3, "G6_ENTR_1": 2, "K_EX_1": 2, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 4, "K_EX_8": 4, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 2, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 2, "U_ENER_2": 2, "U_ENER_3": 3, "U_CONC_1": 2, "U_CONC_2": 2, "U_CONC_3": 2, "APP_1": 3, "APP_2": 2, "APP_3": 2, "eNPS": 3, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles", "Debordements_Horaires_QCM": "Le samedi; Impact direct sur la vie privée", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R012", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 5, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 2, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 3, "G2_INT_1": 2, "G2_INT_2": 3, "G3_MOTIV_1": 5, "G3_MOTIV_2": 4, "G3_LAT_1": 3, "G3_LAT_2": 4, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 5, "G4_COMM_1": 1, "G4_SOC_1": 5, "G5_QUAL_1": 2, "G5_ETH_1": 2, "G5_UTIL_1": 5, "G6_POSTE_1": 3, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 4, "K_EX_2": 4, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 4, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 1, "K_SOU_M4": 4, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 2, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 3, "APP_2": 5, "APP_3": 5, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de reconnaissance ou de feedback managérial", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R013", "Service": "Production / Opérations", "Statut": "Collaborateur", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 2, "G1_TEMPS_1": 1, "G1_TEMPS_2": 4, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 2, "G2_INT_1": 2, "G2_INT_2": 4, "G3_MOTIV_1": 5, "G3_MOTIV_2": 3, "G3_LAT_1": 5, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 1, "G4_SOUT_2": 4, "G4_COMM_1": 2, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 4, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 4, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 1, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 2, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 1, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 1, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 1, "U_ENER_3": 4, "U_CONC_1": 2, "U_CONC_2": 2, "U_CONC_3": 2, "APP_1": 3, "APP_2": 3, "APP_3": 2, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "Heures supplémentaires régulières", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R014", "Service": "Relation Client & Commerce", "Statut": "Manager", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 3, "G1_TEMPS_1": 2, "G1_TEMPS_2": 2, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 4, "G3_MOTIV_2": 2, "G3_LAT_1": 5, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 3, "G4_COMM_1": 4, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 2, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 3, "K_EX_2": 4, "K_EX_3": 4, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 4, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 4, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 2, "U_SENS_1": 3, "U_SENS_2": 3, "U_SENS_3": 3, "U_ENER_1": 2, "U_ENER_2": 2, "U_ENER_3": 2, "U_CONC_1": 2, "U_CONC_2": 1, "U_CONC_3": 4, "APP_1": 5, "APP_2": 3, "APP_3": 3, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute; Manque de reconnaissance ou de feedback managérial", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R015", "Service": "Relation Client & Commerce", "Statut": "Manager", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 5, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 5, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 4, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 3, "G3_MOTIV_1": 2, "G3_MOTIV_2": 5, "G3_LAT_1": 4, "G3_LAT_2": 5, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 3, "G4_COMM_1": 2, "G4_SOC_1": 5, "G5_QUAL_1": 5, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 3, "G6_ENTR_1": 5, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 1, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 4, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 2, "K_COMP_2": 4, "K_COMP_3": 3, "K_COMP_4": 4, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 5, "U_SENS_2": 5, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 2, "U_ENER_3": 2, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 3, "APP_1": 3, "APP_2": 4, "APP_3": 2, "eNPS": 9, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles", "Debordements_Horaires_QCM": "Le samedi; Heures supplémentaires régulières", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R016", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 4, "G2_CLI_1": 2, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 3, "G3_MOTIV_2": 3, "G3_LAT_1": 3, "G3_LAT_2": 4, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 3, "G6_ENTR_1": 3, "K_EX_1": 2, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 2, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 4, "K_COMP_5": 2, "K_COMP_6": 4, "K_SOU_M1": 2, "K_SOU_M2": 4, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 2, "K_SOU_C4": 2, "U_SENS_1": 5, "U_SENS_2": 3, "U_SENS_3": 4, "U_ENER_1": 2, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 3, "APP_1": 2, "APP_2": 3, "APP_3": 2, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Interruptions incessantes (sollicitations, téléphone, messageries)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R017", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 2, "G1_TEMPS_1": 2, "G1_TEMPS_2": 5, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 4, "G1_MOYENS_1": 3, "G1_MOYENS_2": 2, "G2_CLI_1": 1, "G2_CLI_2": 5, "G2_INT_1": 2, "G2_INT_2": 4, "G3_MOTIV_1": 1, "G3_MOTIV_2": 1, "G3_LAT_1": 2, "G3_LAT_2": 1, "G4_RECO_1": 1, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 1, "G4_SOC_1": 2, "G5_QUAL_1": 1, "G5_ETH_1": 5, "G5_UTIL_1": 2, "G6_POSTE_1": 1, "G6_EMPL_1": 1, "G6_ENTR_1": 2, "K_EX_1": 4, "K_EX_2": 4, "K_EX_3": 2, "K_EX_4": 4, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 4, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 2, "K_COMP_4": 4, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 1, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 2, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 1, "K_SOU_C4": 3, "U_SENS_1": 1, "U_SENS_2": 2, "U_SENS_3": 3, "U_ENER_1": 2, "U_ENER_2": 1, "U_ENER_3": 2, "U_CONC_1": 2, "U_CONC_2": 1, "U_CONC_3": 2, "APP_1": 3, "APP_2": 2, "APP_3": 3, "eNPS": 2, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "Impact direct sur la vie privée; Le samedi", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R018", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 2, "G1_TEMPS_2": 4, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 2, "G1_MOYENS_1": 4, "G1_MOYENS_2": 4, "G2_CLI_1": 2, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 4, "G3_MOTIV_2": 3, "G3_LAT_1": 3, "G3_LAT_2": 2, "G4_RECO_1": 2, "G4_SOUT_1": 1, "G4_SOUT_2": 5, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 5, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 4, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 2, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 3, "K_SOU_M1": 3, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 4, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 3, "U_ENER_1": 2, "U_ENER_2": 3, "U_ENER_3": 4, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 3, "APP_2": 4, "APP_3": 3, "eNPS": 6, "SIG_AGRESS": "Oui", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Surcharge d'e-mails et réunions peu utiles; Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R019", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 5, "G1_POSTE_2": 3, "G1_TEMPS_1": 2, "G1_TEMPS_2": 3, "G1_TEMPS_3": 1, "G1_INTENS_1": 4, "G1_INTENS_2": 3, "G1_MOYENS_1": 2, "G1_MOYENS_2": 2, "G2_CLI_1": 2, "G2_CLI_2": 4, "G2_INT_1": 4, "G2_INT_2": 2, "G3_MOTIV_1": 2, "G3_MOTIV_2": 4, "G3_LAT_1": 3, "G3_LAT_2": 4, "G4_RECO_1": 3, "G4_SOUT_1": 4, "G4_SOUT_2": 2, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 2, "G5_ETH_1": 2, "G5_UTIL_1": 3, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 4, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 3, "K_EX_6": 4, "K_EX_7": 3, "K_EX_8": 1, "K_EX_9": 1, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 3, "K_COMP_1": 1, "K_COMP_2": 3, "K_COMP_3": 1, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 2, "U_SENS_2": 2, "U_SENS_3": 3, "U_ENER_1": 4, "U_ENER_2": 3, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 1, "U_CONC_3": 3, "APP_1": 4, "APP_2": 3, "APP_3": 2, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R020", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 4, "G1_TEMPS_1": 2, "G1_TEMPS_2": 5, "G1_TEMPS_3": 3, "G1_INTENS_1": 5, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 5, "G2_INT_1": 1, "G2_INT_2": 3, "G3_MOTIV_1": 4, "G3_MOTIV_2": 3, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 2, "G4_SOC_1": 3, "G5_QUAL_1": 2, "G5_ETH_1": 4, "G5_UTIL_1": 5, "G6_POSTE_1": 2, "G6_EMPL_1": 4, "G6_ENTR_1": 4, "K_EX_1": 4, "K_EX_2": 4, "K_EX_3": 2, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 2, "K_EX_7": 4, "K_EX_8": 3, "K_EX_9": 3, "K_LAT_1": 2, "K_LAT_2": 2, "K_LAT_3": 3, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 2, "K_COMP_6": 3, "K_SOU_M1": 2, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 4, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 2, "K_SOU_C4": 4, "U_SENS_1": 2, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 2, "U_ENER_3": 3, "U_CONC_1": 1, "U_CONC_2": 1, "U_CONC_3": 3, "APP_1": 2, "APP_2": 4, "APP_3": 3, "eNPS": 4, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de clarté sur les changements d'organisation; Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R021", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 2, "G1_TEMPS_1": 1, "G1_TEMPS_2": 5, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 4, "G1_MOYENS_1": 2, "G1_MOYENS_2": 2, "G2_CLI_1": 1, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 5, "G3_MOTIV_1": 2, "G3_MOTIV_2": 3, "G3_LAT_1": 2, "G3_LAT_2": 2, "G4_RECO_1": 1, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 2, "K_EX_1": 3, "K_EX_2": 4, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 3, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 1, "K_COMP_1": 3, "K_COMP_2": 2, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 2, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 2, "K_SOU_C4": 1, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 2, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 1, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 3, "APP_2": 3, "APP_3": 2, "eNPS": 4, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Priorités floues ou demandes de dernière minute; Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "Le samedi", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R022", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 5, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 4, "G1_INTENS_2": 4, "G1_MOYENS_1": 4, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 2, "G4_SOUT_1": 2, "G4_SOUT_2": 4, "G4_COMM_1": 4, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 2, "G6_ENTR_1": 2, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 4, "K_EX_4": 4, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 1, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 2, "K_COMP_2": 4, "K_COMP_3": 2, "K_COMP_4": 4, "K_COMP_5": 2, "K_COMP_6": 4, "K_SOU_M1": 3, "K_SOU_M2": 4, "K_SOU_M3": 3, "K_SOU_M4": 4, "K_SOU_C1": 2, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 3, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 3, "APP_2": 3, "APP_3": 3, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Surcharge d'e-mails et réunions peu utiles; Bruit / aménagement ergonomique du poste (site ou domicile); Interruptions incessantes (sollicitations, téléphone, messageries)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R023", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 5, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 2, "G1_TEMPS_3": 2, "G1_INTENS_1": 2, "G1_INTENS_2": 3, "G1_MOYENS_1": 4, "G1_MOYENS_2": 4, "G2_CLI_1": 5, "G2_CLI_2": 4, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 5, "G3_MOTIV_2": 3, "G3_LAT_1": 5, "G3_LAT_2": 4, "G4_RECO_1": 4, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 2, "G5_ETH_1": 2, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 3, "G6_ENTR_1": 3, "K_EX_1": 2, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 1, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 4, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 2, "U_SENS_1": 2, "U_SENS_2": 5, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 4, "U_CONC_1": 3, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 4, "APP_2": 4, "APP_3": 4, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R024", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 2, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 5, "G1_INTENS_2": 4, "G1_MOYENS_1": 1, "G1_MOYENS_2": 3, "G2_CLI_1": 1, "G2_CLI_2": 5, "G2_INT_1": 3, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 2, "G3_LAT_2": 1, "G4_RECO_1": 3, "G4_SOUT_1": 2, "G4_SOUT_2": 2, "G4_COMM_1": 2, "G4_SOC_1": 2, "G5_QUAL_1": 2, "G5_ETH_1": 5, "G5_UTIL_1": 4, "G6_POSTE_1": 2, "G6_EMPL_1": 3, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 2, "K_EX_7": 4, "K_EX_8": 2, "K_EX_9": 4, "K_LAT_1": 2, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 2, "K_COMP_3": 2, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 1, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 3, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 2, "U_CONC_1": 3, "U_CONC_2": 2, "U_CONC_3": 2, "APP_1": 3, "APP_2": 3, "APP_3": 3, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond; Manque de reconnaissance ou de feedback managérial", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir; Pendant les congés", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R025", "Service": "Relation Client & Commerce", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 4, "G1_TEMPS_3": 1, "G1_INTENS_1": 3, "G1_INTENS_2": 5, "G1_MOYENS_1": 2, "G1_MOYENS_2": 3, "G2_CLI_1": 2, "G2_CLI_2": 4, "G2_INT_1": 4, "G2_INT_2": 4, "G3_MOTIV_1": 4, "G3_MOTIV_2": 3, "G3_LAT_1": 3, "G3_LAT_2": 2, "G4_RECO_1": 3, "G4_SOUT_1": 2, "G4_SOUT_2": 4, "G4_COMM_1": 4, "G4_SOC_1": 2, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 3, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 2, "K_EX_2": 4, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 1, "K_LAT_3": 3, "K_COMP_1": 4, "K_COMP_2": 2, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 3, "K_SOU_M1": 2, "K_SOU_M2": 2, "K_SOU_M3": 4, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 5, "U_SENS_2": 2, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 1, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 3, "APP_1": 3, "APP_2": 4, "APP_3": 4, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Manque de clarté sur les changements d'organisation", "Debordements_Horaires_QCM": "Impact direct sur la vie privée", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R026", "Service": "Support & Administration", "Statut": "Manager", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 2, "G1_TEMPS_3": 5, "G1_INTENS_1": 1, "G1_INTENS_2": 2, "G1_MOYENS_1": 3, "G1_MOYENS_2": 4, "G2_CLI_1": 5, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 1, "G3_MOTIV_1": 4, "G3_MOTIV_2": 5, "G3_LAT_1": 4, "G3_LAT_2": 5, "G4_RECO_1": 3, "G4_SOUT_1": 3, "G4_SOUT_2": 5, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 2, "K_EX_2": 1, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 1, "K_EX_6": 1, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 2, "K_LAT_1": 4, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 3, "K_SOU_M2": 4, "K_SOU_M3": 3, "K_SOU_M4": 2, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 4, "U_CONC_1": 4, "U_CONC_2": 4, "U_CONC_3": 4, "APP_1": 4, "APP_2": 5, "APP_3": 4, "eNPS": 9, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R027", "Service": "Support & Administration", "Statut": "Manager", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 2, "G1_TEMPS_1": 2, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 3, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 4, "G2_CLI_2": 1, "G2_INT_1": 5, "G2_INT_2": 2, "G3_MOTIV_1": 3, "G3_MOTIV_2": 5, "G3_LAT_1": 4, "G3_LAT_2": 5, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 4, "G4_SOC_1": 3, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 4, "G6_EMPL_1": 5, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 1, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 4, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 2, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 3, "U_SENS_3": 4, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 4, "U_CONC_2": 3, "U_CONC_3": 3, "APP_1": 5, "APP_2": 5, "APP_3": 3, "eNPS": 8, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R028", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 2, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 5, "G1_MOYENS_1": 5, "G1_MOYENS_2": 4, "G2_CLI_1": 2, "G2_CLI_2": 1, "G2_INT_1": 4, "G2_INT_2": 1, "G3_MOTIV_1": 3, "G3_MOTIV_2": 5, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 4, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 4, "G5_ETH_1": 2, "G5_UTIL_1": 4, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 2, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 1, "K_EX_5": 2, "K_EX_6": 4, "K_EX_7": 2, "K_EX_8": 3, "K_EX_9": 2, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 3, "K_COMP_1": 2, "K_COMP_2": 4, "K_COMP_3": 4, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 2, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 2, "U_CONC_1": 2, "U_CONC_2": 4, "U_CONC_3": 3, "APP_1": 4, "APP_2": 4, "APP_3": 4, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute; Surcharge d'e-mails et réunions peu utiles", "Debordements_Horaires_QCM": "Impact direct sur la vie privée; Le samedi", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R029", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 2, "G1_TEMPS_3": 3, "G1_INTENS_1": 2, "G1_INTENS_2": 2, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 3, "G2_CLI_2": 3, "G2_INT_1": 4, "G2_INT_2": 3, "G3_MOTIV_1": 5, "G3_MOTIV_2": 3, "G3_LAT_1": 2, "G3_LAT_2": 4, "G4_RECO_1": 3, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 3, "G5_QUAL_1": 5, "G5_ETH_1": 4, "G5_UTIL_1": 3, "G6_POSTE_1": 5, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 2, "K_EX_2": 4, "K_EX_3": 2, "K_EX_4": 3, "K_EX_5": 1, "K_EX_6": 3, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 4, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 2, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 2, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 4, "U_ENER_3": 4, "U_CONC_1": 5, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 3, "APP_2": 4, "APP_3": 4, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Débordement sur les horaires (soir / week-end / télétravail); Interruptions incessantes (sollicitations, téléphone, messageries); Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R030", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 4, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 4, "G1_MOYENS_1": 4, "G1_MOYENS_2": 3, "G2_CLI_1": 4, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 2, "G3_MOTIV_1": 3, "G3_MOTIV_2": 3, "G3_LAT_1": 5, "G3_LAT_2": 5, "G4_RECO_1": 2, "G4_SOUT_1": 5, "G4_SOUT_2": 3, "G4_COMM_1": 3, "G4_SOC_1": 2, "G5_QUAL_1": 4, "G5_ETH_1": 2, "G5_UTIL_1": 5, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 1, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 3, "K_EX_6": 2, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 3, "K_SOU_M1": 4, "K_SOU_M2": 2, "K_SOU_M3": 2, "K_SOU_M4": 4, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 2, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 3, "U_CONC_2": 4, "U_CONC_3": 2, "APP_1": 4, "APP_2": 3, "APP_3": 3, "eNPS": 10, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Outils numériques lents ou mal interconnectés; Débordement sur les horaires (soir / week-end / télétravail); Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R031", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 2, "G1_INTENS_1": 2, "G1_INTENS_2": 2, "G1_MOYENS_1": 4, "G1_MOYENS_2": 5, "G2_CLI_1": 5, "G2_CLI_2": 2, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 5, "G3_MOTIV_2": 5, "G3_LAT_1": 4, "G3_LAT_2": 3, "G4_RECO_1": 5, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 4, "G4_SOC_1": 5, "G5_QUAL_1": 4, "G5_ETH_1": 2, "G5_UTIL_1": 5, "G6_POSTE_1": 5, "G6_EMPL_1": 4, "G6_ENTR_1": 5, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 1, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 2, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 2, "K_SOU_M1": 4, "K_SOU_M2": 4, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 4, "K_SOU_C4": 4, "U_SENS_1": 4, "U_SENS_2": 5, "U_SENS_3": 5, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 5, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 5, "APP_1": 4, "APP_2": 4, "APP_3": 5, "eNPS": 9, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R032", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 1, "G1_INTENS_1": 2, "G1_INTENS_2": 3, "G1_MOYENS_1": 4, "G1_MOYENS_2": 3, "G2_CLI_1": 4, "G2_CLI_2": 2, "G2_INT_1": 3, "G2_INT_2": 2, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 3, "G3_LAT_2": 5, "G4_RECO_1": 4, "G4_SOUT_1": 4, "G4_SOUT_2": 3, "G4_COMM_1": 4, "G4_SOC_1": 4, "G5_QUAL_1": 3, "G5_ETH_1": 2, "G5_UTIL_1": 5, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 4, "K_EX_1": 2, "K_EX_2": 2, "K_EX_3": 4, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 2, "K_LAT_1": 4, "K_LAT_2": 3, "K_LAT_3": 1, "K_COMP_1": 2, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 3, "K_SOU_M2": 4, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 2, "U_CONC_1": 3, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 4, "APP_2": 4, "APP_3": 4, "eNPS": 8, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Débordement sur les horaires (soir / week-end / télétravail)", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R033", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 5, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 2, "G1_INTENS_1": 2, "G1_INTENS_2": 2, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 4, "G2_CLI_2": 3, "G2_INT_1": 3, "G2_INT_2": 1, "G3_MOTIV_1": 2, "G3_MOTIV_2": 2, "G3_LAT_1": 3, "G3_LAT_2": 5, "G4_RECO_1": 4, "G4_SOUT_1": 3, "G4_SOUT_2": 4, "G4_COMM_1": 2, "G4_SOC_1": 4, "G5_QUAL_1": 3, "G5_ETH_1": 4, "G5_UTIL_1": 3, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 3, "K_EX_1": 3, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 4, "K_EX_6": 2, "K_EX_7": 2, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 2, "K_LAT_2": 2, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 1, "K_COMP_3": 3, "K_COMP_4": 2, "K_COMP_5": 4, "K_COMP_6": 3, "K_SOU_M1": 4, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 2, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 3, "U_SENS_2": 2, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 4, "U_ENER_3": 3, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 4, "APP_1": 3, "APP_2": 4, "APP_3": 4, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Interruptions incessantes (sollicitations, téléphone, messageries); Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R034", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 4, "G1_TEMPS_1": 2, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 5, "G1_MOYENS_1": 3, "G1_MOYENS_2": 3, "G2_CLI_1": 4, "G2_CLI_2": 3, "G2_INT_1": 3, "G2_INT_2": 3, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 1, "G3_LAT_2": 2, "G4_RECO_1": 2, "G4_SOUT_1": 3, "G4_SOUT_2": 3, "G4_COMM_1": 4, "G4_SOC_1": 3, "G5_QUAL_1": 3, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 4, "G6_ENTR_1": 2, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 3, "K_EX_5": 4, "K_EX_6": 3, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 3, "K_LAT_3": 2, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 4, "K_COMP_6": 1, "K_SOU_M1": 3, "K_SOU_M2": 4, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 4, "K_SOU_C2": 4, "K_SOU_C3": 3, "K_SOU_C4": 2, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 4, "U_ENER_1": 3, "U_ENER_2": 2, "U_ENER_3": 2, "U_CONC_1": 1, "U_CONC_2": 2, "U_CONC_3": 3, "APP_1": 5, "APP_2": 3, "APP_3": 2, "eNPS": 5, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond; Manque de clarté sur les changements d'organisation", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R035", "Service": "Support & Administration", "Statut": "Collaborateur", "Anciennete": "Plus de 10 ans", "G1_POSTE_1": 5, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 5, "G1_TEMPS_3": 3, "G1_INTENS_1": 2, "G1_INTENS_2": 4, "G1_MOYENS_1": 3, "G1_MOYENS_2": 4, "G2_CLI_1": 5, "G2_CLI_2": 3, "G2_INT_1": 3, "G2_INT_2": 1, "G3_MOTIV_1": 4, "G3_MOTIV_2": 5, "G3_LAT_1": 3, "G3_LAT_2": 2, "G4_RECO_1": 4, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 4, "G4_SOC_1": 4, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 5, "G6_POSTE_1": 4, "G6_EMPL_1": 4, "G6_ENTR_1": 4, "K_EX_1": 2, "K_EX_2": 3, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 3, "K_EX_7": 2, "K_EX_8": 1, "K_EX_9": 1, "K_LAT_1": 2, "K_LAT_2": 3, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 4, "K_COMP_5": 3, "K_COMP_6": 2, "K_SOU_M1": 2, "K_SOU_M2": 4, "K_SOU_M3": 2, "K_SOU_M4": 2, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 4, "U_SENS_2": 4, "U_SENS_3": 3, "U_ENER_1": 3, "U_ENER_2": 3, "U_ENER_3": 4, "U_CONC_1": 4, "U_CONC_2": 2, "U_CONC_3": 4, "APP_1": 4, "APP_2": 4, "APP_3": 3, "eNPS": 8, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond; Priorités floues ou demandes de dernière minute", "Debordements_Horaires_QCM": "Tôt le matin ou tard le soir; Le samedi", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R036", "Service": "Direction / RH", "Statut": "Manager", "Anciennete": "Moins de 2 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 4, "G1_TEMPS_1": 3, "G1_TEMPS_2": 3, "G1_TEMPS_3": 3, "G1_INTENS_1": 3, "G1_INTENS_2": 3, "G1_MOYENS_1": 5, "G1_MOYENS_2": 5, "G2_CLI_1": 5, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 2, "G3_MOTIV_1": 3, "G3_MOTIV_2": 4, "G3_LAT_1": 5, "G3_LAT_2": 4, "G4_RECO_1": 3, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 4, "G5_ETH_1": 3, "G5_UTIL_1": 3, "G6_POSTE_1": 5, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 3, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 3, "K_COMP_1": 3, "K_COMP_2": 3, "K_COMP_3": 4, "K_COMP_4": 2, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 4, "K_SOU_M2": 4, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 3, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 4, "U_SENS_2": 5, "U_SENS_3": 3, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 2, "U_CONC_1": 3, "U_CONC_2": 4, "U_CONC_3": 3, "APP_1": 4, "APP_2": 4, "APP_3": 3, "eNPS": 7, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Priorités floues ou demandes de dernière minute; Interruptions incessantes (sollicitations, téléphone, messageries); Surcharge d'e-mails et réunions peu utiles", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R037", "Service": "Direction / RH", "Statut": "Collaborateur", "Anciennete": "2 à 5 ans", "G1_POSTE_1": 3, "G1_POSTE_2": 3, "G1_TEMPS_1": 3, "G1_TEMPS_2": 2, "G1_TEMPS_3": 3, "G1_INTENS_1": 4, "G1_INTENS_2": 3, "G1_MOYENS_1": 2, "G1_MOYENS_2": 4, "G2_CLI_1": 4, "G2_CLI_2": 2, "G2_INT_1": 4, "G2_INT_2": 2, "G3_MOTIV_1": 4, "G3_MOTIV_2": 3, "G3_LAT_1": 3, "G3_LAT_2": 4, "G4_RECO_1": 4, "G4_SOUT_1": 2, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 5, "G5_QUAL_1": 1, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 5, "G6_ENTR_1": 4, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 3, "K_EX_4": 2, "K_EX_5": 3, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 2, "K_EX_9": 4, "K_LAT_1": 3, "K_LAT_2": 2, "K_LAT_3": 4, "K_COMP_1": 3, "K_COMP_2": 4, "K_COMP_3": 2, "K_COMP_4": 3, "K_COMP_5": 2, "K_COMP_6": 4, "K_SOU_M1": 2, "K_SOU_M2": 3, "K_SOU_M3": 3, "K_SOU_M4": 3, "K_SOU_C1": 2, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 3, "U_SENS_1": 5, "U_SENS_2": 5, "U_SENS_3": 4, "U_ENER_1": 5, "U_ENER_2": 3, "U_ENER_3": 3, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 3, "APP_1": 2, "APP_2": 3, "APP_3": 4, "eNPS": 6, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}, {"ID_Anonyme": "R038", "Service": "Direction / RH", "Statut": "Collaborateur", "Anciennete": "5 à 10 ans", "G1_POSTE_1": 4, "G1_POSTE_2": 5, "G1_TEMPS_1": 4, "G1_TEMPS_2": 4, "G1_TEMPS_3": 2, "G1_INTENS_1": 4, "G1_INTENS_2": 4, "G1_MOYENS_1": 4, "G1_MOYENS_2": 4, "G2_CLI_1": 4, "G2_CLI_2": 1, "G2_INT_1": 4, "G2_INT_2": 1, "G3_MOTIV_1": 5, "G3_MOTIV_2": 2, "G3_LAT_1": 2, "G3_LAT_2": 4, "G4_RECO_1": 2, "G4_SOUT_1": 4, "G4_SOUT_2": 4, "G4_COMM_1": 3, "G4_SOC_1": 4, "G5_QUAL_1": 2, "G5_ETH_1": 3, "G5_UTIL_1": 4, "G6_POSTE_1": 3, "G6_EMPL_1": 3, "G6_ENTR_1": 4, "K_EX_1": 3, "K_EX_2": 2, "K_EX_3": 2, "K_EX_4": 2, "K_EX_5": 2, "K_EX_6": 2, "K_EX_7": 3, "K_EX_8": 3, "K_EX_9": 4, "K_LAT_1": 2, "K_LAT_2": 4, "K_LAT_3": 2, "K_COMP_1": 4, "K_COMP_2": 3, "K_COMP_3": 3, "K_COMP_4": 3, "K_COMP_5": 3, "K_COMP_6": 3, "K_SOU_M1": 3, "K_SOU_M2": 3, "K_SOU_M3": 2, "K_SOU_M4": 3, "K_SOU_C1": 4, "K_SOU_C2": 3, "K_SOU_C3": 3, "K_SOU_C4": 4, "U_SENS_1": 3, "U_SENS_2": 4, "U_SENS_3": 5, "U_ENER_1": 4, "U_ENER_2": 4, "U_ENER_3": 2, "U_CONC_1": 2, "U_CONC_2": 3, "U_CONC_3": 2, "APP_1": 5, "APP_2": 5, "APP_3": 5, "eNPS": 10, "SIG_AGRESS": "Non", "SIG_HARC_M": "Non", "SIG_HARC_S": "Non", "Irritants_QCM": "Manque de temps pour les dossiers de fond", "Debordements_Horaires_QCM": "Impact direct sur la vie privée; Le dimanche ou jours fériés", "Commentaire_Points_Forts": "", "Commentaire_Ameliorations": ""}];

export const RPS_REPORT_CSS: string = "/* ============================================================================\n   Charte Éditoriale A4 Paged Media — Briser les Frontières (blf-report)\n   Compatible WeasyPrint ET Playwright Chromium Headless — 14 pages strictes\n   ============================================================================ */\n\n@page {\n  size: 210mm 297mm;\n  margin: 0;\n}\n\n* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nhtml, body {\n  width: 210mm;\n  background: #FFFFFF;\n  color: #0B192C;\n  font-family: \"Segoe UI\", Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif;\n  font-size: 9pt;\n  line-height: 1.44;\n  font-variant-numeric: tabular-nums;\n  -webkit-print-color-adjust: exact;\n  print-color-adjust: exact;\n}\n\n/* Chaque section = exactement 1 page A4 sans débordement ni coupure */\n.page {\n  position: relative;\n  width: 210mm;\n  height: 297mm;\n  padding: 13mm 15mm 17mm 15mm;\n  background: #FFFFFF;\n  overflow: hidden;\n  page-break-after: always;\n  break-after: page;\n  display: flex;\n  flex-direction: column;\n}\n\n.page:last-child {\n  page-break-after: auto;\n  break-after: auto;\n}\n\n/* PAGE 1 — COUVERTURE INSTITUTIONNELLE PLEIN-BORD */\n.page.cover {\n  padding: 0;\n  background: #0B192C;\n  color: #FFFFFF;\n}\n\n.cover-top {\n  padding: 13mm 16mm 9mm 16mm;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1.5px solid #B88A65;\n}\n\n.cover-logo-wrap {\n  display: flex;\n  align-items: center;\n  gap: 3.5mm;\n}\n\n.cover-logo-circle {\n  width: 12mm;\n  height: 12mm;\n  border-radius: 50%;\n  background: #FFFFFF;\n  padding: 1.2mm;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.cover-logo-circle img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n\n.cover-brand {\n  font-size: 12pt;\n  font-weight: 800;\n  letter-spacing: 0.22em;\n  color: #FFFFFF;\n}\n\n.cover-subbrand {\n  font-size: 7pt;\n  font-weight: 600;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #B88A65;\n  margin-top: 1mm;\n}\n\n.cover-body {\n  flex: 1;\n  padding: 16mm 16mm 14mm 16mm;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n}\n\n.cover-kicker {\n  font-size: 8.2pt;\n  font-weight: 700;\n  letter-spacing: 0.2em;\n  text-transform: uppercase;\n  color: #B88A65;\n  margin-bottom: 5mm;\n}\n\n.cover-title {\n  font-size: 30pt;\n  font-weight: 800;\n  line-height: 1.1;\n  letter-spacing: -0.02em;\n  color: #FFFFFF;\n  margin-bottom: 6mm;\n}\n\n.cover-title span {\n  color: #E2BA6E;\n}\n\n.cover-rule {\n  width: 28mm;\n  height: 2.5px;\n  background: #B88A65;\n  margin-bottom: 8mm;\n}\n\n.cover-client-box {\n  background: rgba(255, 255, 255, 0.06);\n  border: 1px solid rgba(184, 138, 101, 0.45);\n  border-left: 4px solid #0F5C45;\n  border-radius: 6px;\n  padding: 6.5mm 7.5mm;\n  margin-bottom: 8mm;\n}\n\n.cover-client-label {\n  font-size: 7.4pt;\n  font-weight: 700;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #6EE7B7;\n  margin-bottom: 1.8mm;\n}\n\n.cover-client-name {\n  font-size: 20pt;\n  font-weight: 800;\n  color: #FFFFFF;\n  margin-bottom: 3.5mm;\n}\n\n.cover-meta-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 5mm;\n  padding-top: 3.5mm;\n  border-top: 1px solid rgba(255, 255, 255, 0.14);\n}\n\n.cover-meta-item .lbl {\n  font-size: 7pt;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: #94A3B8;\n}\n\n.cover-meta-item .val {\n  font-size: 10.5pt;\n  font-weight: 700;\n  color: #FFFFFF;\n  margin-top: 0.8mm;\n}\n\n.cover-conf-badge {\n  background: rgba(15, 92, 69, 0.25);\n  border: 1px solid rgba(110, 231, 183, 0.4);\n  color: #D1FAE5;\n  padding: 3.2mm 5mm;\n  border-radius: 5px;\n  font-size: 8.2pt;\n  font-weight: 600;\n  margin-bottom: 6mm;\n}\n\n.cover-demo-banner {\n  background: #D97706;\n  color: #FFFFFF;\n  text-align: center;\n  padding: 2.5mm 4mm;\n  font-size: 8pt;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n}\n\n.cover-footer {\n  padding-top: 5mm;\n  border-top: 1px solid rgba(255, 255, 255, 0.16);\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  font-size: 8pt;\n  color: #CBD5E1;\n}\n\n/* EN-TÊTE & PIED DE PAGE DES PAGES INTÉRIEURES (2 à 14) */\n.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 3.2mm;\n  border-bottom: 1px solid #E2E8F0;\n  margin-bottom: 5mm;\n  flex-shrink: 0;\n}\n\n.topbar-brand {\n  display: flex;\n  align-items: center;\n  gap: 2.5mm;\n  font-size: 8.5pt;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  color: #0B192C;\n}\n\n.topbar-brand img {\n  width: 6.2mm;\n  height: 6.2mm;\n  object-fit: contain;\n}\n\n.topbar-sec {\n  font-size: 7.4pt;\n  font-weight: 700;\n  letter-spacing: 0.09em;\n  text-transform: uppercase;\n  color: #475569;\n}\n\n.footer {\n  position: absolute;\n  left: 15mm;\n  right: 15mm;\n  bottom: 7.5mm;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 2.5mm;\n  border-top: 1px solid #E2E8F0;\n  font-size: 7.2pt;\n  color: #64748B;\n}\n\n.footer-demo {\n  color: #B45309;\n  font-weight: 700;\n  letter-spacing: 0.05em;\n}\n\n.page-num {\n  font-weight: 800;\n  color: #0B192C;\n  letter-spacing: 0.05em;\n}\n\n/* TYPOGRAPHIE & COMPOSANTS ÉDITORIAUX */\n.kicker {\n  font-size: 7.4pt;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #B88A65;\n  margin-bottom: 1.5mm;\n}\n\n.h2-title {\n  font-size: 15.5pt;\n  font-weight: 800;\n  line-height: 1.18;\n  color: #0B192C;\n  margin-bottom: 2.6mm;\n}\n\n.lead {\n  font-size: 8.6pt;\n  color: #475569;\n  margin-bottom: 4.5mm;\n  line-height: 1.45;\n}\n\n.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm; }\n.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3.8mm; }\n.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3.2mm; }\n.grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.8mm; }\n\n.card {\n  background: #F8F7F4;\n  border: 1px solid #E2E8F0;\n  border-radius: 6px;\n  padding: 3.8mm 4.5mm;\n  break-inside: avoid;\n}\n\n.card-white {\n  background: #FFFFFF;\n  border: 1px solid #E2E8F0;\n  border-radius: 6px;\n  padding: 3.8mm 4.5mm;\n  break-inside: avoid;\n}\n\n.card-dark {\n  background: #0B192C;\n  color: #FFFFFF;\n  border-radius: 6px;\n  padding: 4.5mm 5.2mm;\n  break-inside: avoid;\n}\n\n/* CARTES KPI */\n.kpi-card {\n  background: #F8F7F4;\n  border: 1px solid #E2E8F0;\n  border-top: 3px solid #0B192C;\n  border-radius: 6px;\n  padding: 3mm 3.4mm;\n}\n\n.kpi-card.em { border-top-color: #0F5C45; }\n.kpi-card.cp { border-top-color: #B88A65; }\n.kpi-card.alert { border-top-color: #D94826; background: #FEF2F2; }\n.kpi-card.warn { border-top-color: #D97706; background: #FFFBEB; }\n\n.kpi-val {\n  font-size: 16pt;\n  font-weight: 800;\n  color: #0B192C;\n  line-height: 1.1;\n}\n\n.kpi-card.alert .kpi-val { color: #B91C1C; }\n.kpi-card.em .kpi-val { color: #0F5C45; }\n\n.kpi-lbl {\n  font-size: 7pt;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: #475569;\n  margin-top: 1.2mm;\n}\n\n.kpi-sub {\n  font-size: 6.9pt;\n  color: #64748B;\n  margin-top: 0.6mm;\n}\n\n/* ALERTES & ENCADRÉS JURIDIQUES */\n.callout-legal {\n  background: #FFFFFF;\n  border: 1px solid #E2E8F0;\n  border-left: 4px solid #0F5C45;\n  border-radius: 0 6px 6px 0;\n  padding: 3.2mm 4.2mm;\n  font-size: 8.1pt;\n  color: #0B192C;\n}\n\n.callout-alert {\n  background: #FEF2F2;\n  border: 1.5px solid #D94826;\n  border-left: 5px solid #B91C1C;\n  border-radius: 0 6px 6px 0;\n  padding: 3.8mm 4.8mm;\n  color: #7F1D1D;\n  font-size: 8.1pt;\n}\n\n.callout-safe {\n  background: #ECFDF5;\n  border: 1px solid #10B981;\n  border-left: 4px solid #0F5C45;\n  border-radius: 0 6px 6px 0;\n  padding: 3.5mm 4.5mm;\n  color: #064E3B;\n  font-size: 8.2pt;\n}\n\n/* TABLEAUX PROS */\ntable.data-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 7.9pt;\n  border: 1px solid #E2E8F0;\n  break-inside: avoid;\n}\n\ntable.data-table th {\n  background: #0B192C;\n  color: #FFFFFF;\n  text-align: left;\n  padding: 2.3mm 2.8mm;\n  font-size: 7.2pt;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n}\n\ntable.data-table td {\n  padding: 2.1mm 2.8mm;\n  border-bottom: 1px solid #E2E8F0;\n  vertical-align: top;\n}\n\ntable.data-table tr:nth-child(even) td {\n  background: #F8F7F4;\n}\n\n/* HEATMAP CELLS */\n.hm-red { background: #FEE2E2 !important; color: #991B1B; font-weight: 800; text-align: center; }\n.hm-amber { background: #FEF3C7 !important; color: #92400E; font-weight: 800; text-align: center; }\n.hm-green { background: #D1FAE5 !important; color: #065F46; font-weight: 800; text-align: center; }\n\n/* BADGES PILIER C.O.M.E.S. & PRIORITÉ */\n.pill {\n  display: inline-block;\n  padding: 0.6mm 2.2mm;\n  border-radius: 3px;\n  font-size: 6.9pt;\n  font-weight: 800;\n  white-space: nowrap;\n}\n\n.pill-navy { background: #0B192C; color: #E2BA6E; }\n.pill-p1 { background: #FEE2E2; color: #991B1B; }\n.pill-p2 { background: #FEF3C7; color: #92400E; }\n.pill-p3 { background: #D1FAE5; color: #065F46; }\n\n/* GRAPHIQUES */\n.chart-box {\n  background: #FFFFFF;\n  border: 1px solid #E2E8F0;\n  border-radius: 6px;\n  padding: 2.8mm 3.2mm;\n  text-align: center;\n  break-inside: avoid;\n}\n\n.chart-box img {\n  max-width: 100%;\n  height: auto;\n  display: block;\n  margin: 0 auto;\n}\n\n.chart-caption {\n  font-size: 7.1pt;\n  color: #64748B;\n  margin-top: 1.4mm;\n  text-align: left;\n}\n\n/* SOMMAIRE PAGE 2 */\n.toc-list {\n  list-style: none;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1.6mm 6mm;\n}\n\n.toc-list li {\n  display: flex;\n  justify-content: space-between;\n  border-bottom: 1px dotted #CBD5E1;\n  padding-bottom: 1.1mm;\n  font-size: 8pt;\n}\n\n.toc-list li span.pno {\n  font-weight: 800;\n  color: #B88A65;\n}\n\n/* VERBATIMS */\n.quote-box {\n  background: #F8F7F4;\n  border-left: 3px solid #0F5C45;\n  padding: 2.2mm 3.2mm;\n  border-radius: 0 4px 4px 0;\n  font-size: 7.8pt;\n  color: #334155;\n  margin-bottom: 2mm;\n}\n\n.quote-box.neg {\n  border-left-color: #D94826;\n}\n";
