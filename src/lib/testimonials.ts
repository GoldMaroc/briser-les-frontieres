export interface Testimonial {
  id: string;
  name: string;
  role: string;
  category: "b2b" | "b2g" | "individuel";
  text: string;
  rating: number;
  score?: number;
  period: "Niveau 1 — Audit & Quick Wins" | "Niveau 2 — Exosquelette Logistique" | "Niveau 3 — Programme Premium" | "Dispositif B2G Insertion" | "Protocole Life-Reset";
  location?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "b2b-1",
    name: "Claire V.",
    role: "DRH — ETI Industrielle (420 salariés)",
    category: "b2b",
    text: "Nos managers en télétravail hybride accumulaient les arrêts de longue durée. Le déploiement de la méthode C.O.M.E.S. sur deux équipes pilotes a fait chuter la surcharge ressentie dès le deuxième mois. Et grâce au statut TIH de Mounir BYAR, nous avons déduit 30 % de la mission de notre contribution OETH.",
    rating: 5,
    score: 94,
    period: "Niveau 2 — Exosquelette Logistique",
    location: "Reims (51)",
  },
  {
    id: "b2b-2",
    name: "Laurent M.",
    role: "Directeur Administratif et Financier — Groupe Services (850 salariés)",
    category: "b2b",
    text: "Avec la fin de l'écrêtement OETH, notre contribution AGEFIPH allait bondir sur la DSN. Briser les Frontières nous a fourni un double retour sur investissement chiffré : prévention concrète du burn-out chez nos cadres et attestation fiscale Art. D5212-22 irréprochable pour notre service paie.",
    rating: 5,
    score: 92,
    period: "Niveau 2 — Exosquelette Logistique",
    location: "Paris (75)",
  },
  {
    id: "ind-1",
    name: "Sophie L.",
    role: "Cadre en reprise post-épuisement",
    category: "individuel",
    text: "Entre les retards administratifs, l'encombrement de mon appartement et la fatigue chronique, j'étais totalement paralysée. L'audit d'immersion des 8 piliers Life-Reset m'a libéré l'esprit en quelques semaines — et son montant a été intégralement déduit lorsque j'ai poursuivi avec la méthode C.O.M.E.S.",
    rating: 5,
    score: 89,
    period: "Protocole Life-Reset",
    location: "Reims (51)",
  },
  {
    id: "b2b-3",
    name: "Stéphane R.",
    role: "Directeur Général — PME Tech (110 salariés)",
    category: "b2b",
    text: "Le Programme Premium 9 mois m'a permis de restructurer intégralement mon environnement décisionnel, mon bureau et mes cycles de récupération attentionnelle. L'audit de la Qualité de l'Air Intérieur et la clôture de toutes les boucles ouvertes ont transformé ma clarté mentale.",
    rating: 5,
    score: 96,
    period: "Niveau 3 — Programme Premium",
    location: "Île-de-France",
  },
  {
    id: "b2g-1",
    name: "Nadia K.",
    role: "Responsable Insertion — Structure Partenaire Emploi",
    category: "b2g",
    text: "Avant de former nos bénéficiaires, beaucoup échouaient par pure saturation mentale liée aux freins périphériques (logement, dossiers administratifs, isolement). L'intervention Niveau 1 (Clarifier & Organiser) de Mounir BYAR lève ce verrou cognitif avant la reprise d'emploi.",
    rating: 5,
    score: 91,
    period: "Dispositif B2G Insertion",
    location: "Grand Est",
  },
  {
    id: "b2b-4",
    name: "Thomas B.",
    role: "Responsable Mission Handicap & QVCT",
    category: "b2b",
    text: "Les prestations QVT classiques restent souvent superficielles. Ici, on intervient directement sur la matérialité du poste de télétravail, dans le respect strict de l'Article L1222-9. Les collaborateurs ressentent un allègement immédiat de leur charge mentale.",
    rating: 5,
    score: 93,
    period: "Niveau 1 — Audit & Quick Wins",
    location: "Lyon (69)",
  },
  {
    id: "ind-2",
    name: "Marc D.",
    role: "Senior & Indépendant",
    category: "individuel",
    text: "Une rigueur rare, une discrétion totale et un vrai cadre de dignité. Mounir a remis de l'ordre dans 5 ans d'archives administratives et réaménagé mon espace de vie. Je dors mieux et j'ai retrouvé mon autonomie.",
    rating: 5,
    score: 90,
    period: "Protocole Life-Reset",
    location: "Tinqueux (51)",
  },
  {
    id: "b2b-5",
    name: "Élodie G.",
    role: "Manager Projets — Cabinet de Conseil",
    category: "b2b",
    text: "Mon équipe croulait sous les notifications, les réunions inutiles et le multitâche permanent. En 90 jours, les protocoles asynchrones et les blocs de travail profond de la méthode C.O.M.E.S. ont réduit nos erreurs et ramené la sérénité.",
    rating: 4.5,
    score: 88,
    period: "Niveau 2 — Exosquelette Logistique",
    location: "Strasbourg (67)",
  },
  {
    id: "b2g-2",
    name: "Kévin P.",
    role: "Bénéficiaire Parcours Remobilisation",
    category: "b2g",
    text: "Je n'arrivais plus à ouvrir mes courriers ni à me projeter dans un entretien d'embauche. En un mois, on a remis à plat mes papiers, mon rythme de sommeil et mon organisation quotidienne. J'ai signé un CDD deux mois plus tard.",
    rating: 5,
    score: 86,
    period: "Dispositif B2G Insertion",
    location: "Marne (51)",
  },
];
