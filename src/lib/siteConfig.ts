// SMIC horaire brut officiel confirmé au 1er décembre 2026 (source URSSAF) : 12,51 €
export const SMIC_HORAIRE_BRUT = 12.51;
export const SMIC_MENSUEL_BRUT = 1897.35;
export const SMIC_DATE_VIGUEUR = "1er décembre 2026";

/**
 * Configuration centrale de Briser les Frontières.
 * Modifier ces constantes met automatiquement à jour l'ensemble du site,
 * du simulateur OETH et des mentions légales.
 */
export const SITE_CONFIG = {
  brand: "Briser les Frontières",
  founder: "Mounir Byar",
  siren: "513 852 020",
  address: "1 Rue Charles Marq, 51100 Reims",
  zone: "Reims, Grand Est & Île-de-France",
  phoneDisplay: "06 15 17 77 02",
  phoneHref: "tel:+33615177702",
  email: "contact@briserlesfrontieres.fr",
  url: "https://briserlesfrontieres.fr",
  brochurePdfPath: "/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf",
} as const;

/**
 * Barème légal OETH en vigueur (Code du travail, art. D5212-20 et D5212-21).
 */
export const OETH_BRACKETS = [
  {
    label: "Entreprises de 20 à 249 salariés",
    article: "Art. D5212-20",
    coeff: 400,
    isMajoration: false,
  },
  {
    label: "Entreprises de 250 à 749 salariés",
    article: "Art. D5212-20",
    coeff: 500,
    isMajoration: false,
  },
  {
    label: "Entreprises de 750 salariés et plus",
    article: "Art. D5212-20",
    coeff: 600,
    isMajoration: false,
  },
  {
    label: "Au-delà de 3 années consécutives sans action (soit à compter de la 4e année)",
    article: "Art. D5212-21",
    coeff: 1500,
    isMajoration: true,
  },
] as const;

/**
 * Formulation financière neutre, exacte et non stigmatisante (blocs OETH / DAF).
 */
export const OETH_ELIGIBILITY_STATEMENT =
  "Transparence réglementaire OETH (art. D5212-22 du Code du travail) : les prestations intellectuelles éligibles réalisées par Briser les Frontières ouvrent droit, pour les entreprises assujetties (≥ 20 ETP), à une déduction légale égale à 30 % du coût de main-d'œuvre HT (plafonnée à 50 % de la contribution brute si le taux d'emploi direct est < 3 %, ou 75 % s'il est ≥ 3 %). Chaque mission s'accompagne systématiquement d'une facture ventilée (part main-d'œuvre) et de l'attestation annuelle officielle exploitable en DSN d'avril.";

export function formatEuros(val: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(val);
}
