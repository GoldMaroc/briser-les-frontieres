export interface ProductCatalogItem {
  id: string;
  category: "b2b" | "b2g" | "individuel";
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  totalCents: number;
  basePriceDisplay?: string;
  priceDisplay: string;
  allowedInstallments: number[];
  features: string[];
  durationLabel?: string;
}

export const PRODUCTS_CATALOG: Record<string, ProductCatalogItem> = {
  "b2b-niveau-1": {
    id: "b2b-niveau-1",
    category: "b2b",
    title: "Niveau 1 — Audit & Quick Wins (B2B)",
    subtitle: "Piliers C (Clarifier) & O (Organiser) · Déductible OETH 30 %",
    badge: "Point d'Entrée B2B",
    description:
      "Intervention coup de poing sur 1 mois pour réduire immédiatement la charge cognitive extrinsèque, clore les boucles ouvertes (Zeigarnik) et restructurer l'espace de travail/télétravail (Art. L1222-9).",
    totalCents: 250000,
    priceDisplay: "1 500 € – 3 500 € HT",
    allowedInstallments: [1],
    durationLabel: "1 Mois (2 à 4 jours)",
    features: [
      "Audit complet d'ergonomie cognitive du poste et des flux",
      "Cartographie de charge cognitive livrée sous 72 h",
      "Élimination de l'entropie matérielle et administrative",
      "Attestation fiscale OETH incluse (30 % HT déductibles)",
      "Encadré au titre de l'ergonomie et du télétravail (Art. L1222-9)",
    ],
  },
  "b2b-niveau-2": {
    id: "b2b-niveau-2",
    category: "b2b",
    title: "Niveau 2 — Exosquelette Logistique (B2B)",
    subtitle: "Piliers C, O, M & E · Middle-Management & Talents Clés",
    badge: "Protection RPS",
    description:
      "Accompagnement de 3 mois déployant les routines documentaires automatisées, l'hygiène numérique et la restauration attentionnelle (Kaplan ART) pour protéger vos managers du burn-out.",
    totalCents: 700000,
    priceDisplay: "5 000 € – 9 000 € HT",
    allowedInstallments: [1, 3],
    durationLabel: "3 Mois",
    features: [
      "Intégralité du Niveau 1 (Clarifier & Organiser)",
      "Déploiement des piliers Maîtriser (métacognition) & Énergiser (ART)",
      "Protocoles anti-hyperconnexion et blocs de travail profond",
      "Rapport d'impact RH & ROI cognitif à 90 jours",
      "Déduction fiscale OETH jusqu'à 30 % du montant HT (Art. D5212-22)",
    ],
  },
  "b2b-niveau-3": {
    id: "b2b-niveau-3",
    category: "b2b",
    title: "Niveau 3 — Programme Premium (B2B)",
    subtitle: "Méthode C.O.M.E.S. Intégrale + Pilier S (Stabiliser) & QAI",
    badge: "C-Level & Post-Burn-out",
    description:
      "144 heures d'ingénierie cognitive sur 9 mois dédiées aux dirigeants (C-Level) ou au retour sécurisé après arrêt longue durée. Inclut la métrologie continue de la Qualité de l'Air Intérieur (QAI).",
    totalCents: 2800000,
    priceDisplay: "21 600 € – 36 000 € HT",
    allowedInstallments: [1, 3, 9],
    durationLabel: "9 Mois (144 heures)",
    features: [
      "Déploiement intégral des 5 piliers C.O.M.E.S. + Stabilisation long terme",
      "Métrologie environnementale : audits QAI (CO2, COV, hygrométrie)",
      "Transfert complet d'autonomie et tableaux de bord mensuels",
      "Revues trimestrielles de direction & rapport SROI annuel",
      "Attestation OETH 30 % (jusqu'à 10 800 € déduits de la contribution)",
    ],
  },
  "individuel-life-reset": {
    id: "individuel-life-reset",
    category: "individuel",
    title: "Protocole Life-Reset — Particuliers",
    subtitle: "Audit 8 Piliers (60 € déductibles) & Accompagnement C.O.M.E.S.",
    badge: "Audit 100 % Déductible",
    description:
      "Restructuration complète de votre environnement domestique, administratif et cognitif sur les 8 piliers Life-Reset. Audit stratégique d'immersion 60 min (60 €), intégralement déduit en cas de poursuite avec la méthode C.O.M.E.S.",
    totalCents: 6000,
    priceDisplay: "60 € / h (Audit 60 € déduit)",
    allowedInstallments: [1],
    durationLabel: "Sur-mesure · 06h30 – 01h00",
    features: [
      "Audit Stratégique d'Immersion 60 min (60 €), 100 % déduit si poursuite C.O.M.E.S.",
      "Intervention systémique sur les 8 Piliers Life-Reset",
      "Tarification horaire directe transparente (60 €/h à 150 €/h selon créneau)",
      "Facturation directe sans frais cachés (SIREN 513 852 020)",
      "Confidentialité absolue, Mandat de confiance et cadre RGPD",
    ],
  },
};

export function getInstallmentCents(totalCents: number, installments: number): number {
  const safeInstallments = Math.max(1, installments);
  return Math.round(totalCents / safeInstallments);
}

export function formatEuros(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

