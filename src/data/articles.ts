export interface Article {
  slug: string;
  category: "OETH & Fiscalité" | "Neuro-Ergonomie" | "Méthode C.O.M.E.S." | "Insertion B2G" | "Protocole Life-Reset";
  readTime: string;
  title: string;
  description: string;
  content: string;
  publishedAt: string;
}

export const articles: Article[] = [
  {
    slug: "fin-ecretement-oeth-deduction-tih-article-d5212-22",
    category: "OETH & Fiscalité",
    readTime: "6 min",
    title: "Fin de l'écrêtement OETH : comment déduire 30 % via un consultant TIH (Art. D5212-22)",
    description:
      "Depuis la fin définitive du mécanisme d'écrêtement OETH au 1er janvier 2025, la contribution AGEFIPH des entreprises assujetties augmente mécaniquement. Voici comment la convertir en investissement QVCT.",
    publishedAt: "2026-04-10T09:00:00Z",
    content: `
      <h2>Un choc fiscal immédiat pour les entreprises de 20 salariés et plus</h2>
      <p>Toute entreprise employant 20 salariés ou plus en ETP est soumise à l'Obligation d'Emploi des Travailleurs Handicapés (OETH) à hauteur de 6 % de son effectif. Entre 2020 et 2024, le mécanisme transitoire d'écrêtement amortissait la hausse des contributions versées à l'URSSAF/AGEFIPH. Avec sa disparition définitive au 1er janvier 2025, les déclarations DSN révèlent le coût réel des unités bénéficiaires manquantes : jusqu'à <strong>7 128 € par unité manquante</strong> selon la tranche d'effectif.</p>
      
      <h2>Le levier légal de l'Article D5212-22 du Code du travail</h2>
      <p>Le législateur autorise les entreprises à déduire directement de leur contribution OETH annuelle <strong>30 % du coût hors taxes de la main-d'œuvre</strong> facturée par un Travailleur Indépendant Handicapé (TIH), une Entreprise Adaptée (EA) ou un ESAT. Contrairement aux fournitures matérielles, une prestation intellectuelle d'ingénierie cognitive est composée presque intégralement de main-d'œuvre qualifiée, maximisant l'assiette déductible.</p>
      
      <h2>Plafonds de déduction : 50 % ou 75 % de votre contribution</h2>
      <p>La déduction liée à la sous-traitance TIH peut effacer jusqu'à <strong>50 %</strong> de votre contribution OETH si votre taux d'emploi direct est inférieur à 3 %, et jusqu'à <strong>75 %</strong> dès lors que ce taux atteint ou dépasse 3 %. Briser les Frontières fournit systématiquement la facture ventilée et l'attestation de déductibilité conforme aux rubriques DSN.</p>
    `,
  },
  {
    slug: "charge-cognitive-extrinseque-sweller-teletravail",
    category: "Neuro-Ergonomie",
    readTime: "5 min",
    title: "Théorie de la charge cognitive (Sweller) : pourquoi le désordre du télétravail épuise vos équipes",
    description:
      "L'entropie matérielle et numérique n'est pas un problème esthétique : elle sature la mémoire de travail et accélère le burn-out. Décryptage scientifique.",
    publishedAt: "2026-04-14T09:00:00Z",
    content: `
      <h2>La capacité strictement limitée de la mémoire de travail</h2>
      <p>Les travaux de John Sweller (1988) et d'Alan Baddeley montrent que la mémoire de travail humaine dispose d'une bande passante biologique fixe. Elle se répartit entre la charge intrinsèque (la complexité réelle du métier), la charge essentielle ou germane (l'analyse et la création de valeur) et la <strong>charge cognitive extrinsèque</strong> (toutes les frictions parasites liées à l'environnement).</p>
      
      <h2>Télétravail hybride et charge allostatique toxique</h2>
      <p>L'hybridation du travail a fusionné sphère domestique et sphère professionnelle. Un poste encombré, des notifications ininterrompues et des dossiers en suspens maintiennent le cerveau en état d'alerte permanent. En France, le taux d'absentéisme atteint 5,1 % à 5,8 % (baromètres WTW et Mercer), et les Risques Psychosociaux représentent <strong>36 % des arrêts longs</strong>, pour un coût moyen estimé à <strong>45 000 € par burn-out</strong>.</p>
      
      <h2>Agir sur la matérialité pour libérer le Brain Capital</h2>
      <p>Plutôt que d'ajouter des discours culpabilisants sur la gestion du stress, l'Ingénierie de la Souveraineté intervient physiquement sur le poste et les flux (dans le cadre légal de l'Article L1222-9 du Code du travail) pour réduire à la source la charge extrinsèque.</p>
    `,
  },
  {
    slug: "methode-comes-cinq-piliers-souverainete-cognitive",
    category: "Méthode C.O.M.E.S.",
    readTime: "7 min",
    title: "La Méthode C.O.M.E.S. : 5 piliers opérationnels pour une souveraineté cognitive durable",
    description:
      "Clarifier, Organiser, Maîtriser, Énergiser, Stabiliser : comment un protocole structuré et mesurable remplace les actions QVCT cosmétiques.",
    publishedAt: "2026-04-18T09:00:00Z",
    content: `
      <h2>Dépasser la QVCT cosmétique par une ingénierie mesurable</h2>
      <p>78 % des décideurs B2B exigent aujourd'hui un retour sur investissement démontrable avant d'engager une prestation de prévention. La méthode propriétaire <strong>C.O.M.E.S.</strong> (propriété intellectuelle déposée à l'INPI) répond à cette exigence par un déploiement gradué en 5 piliers auditables avant et après intervention.</p>
      
      <h2>Les 5 étapes du protocole</h2>
      <ul>
        <li><strong>C — Clarifier :</strong> Cartographie à 360° des sources de surcharge cognitive, livrée sous 72 h, et clôture des boucles ouvertes (Effet Zeigarnik).</li>
        <li><strong>O — Organiser :</strong> Restructuration des flux d'information, des réunions, des outils numériques et de l'ergonomie du poste de travail.</li>
        <li><strong>M — Maîtriser :</strong> Développement des compétences métacognitives, gestion des interruptions et immunité face à l'hyperconnexion.</li>
        <li><strong>E — Énergiser :</strong> Restauration des ressources attentionnelles selon la Théorie de la Restauration de l'Attention (Kaplan) et les rythmes de récupération.</li>
        <li><strong>S — Stabiliser :</strong> Ancrage comportemental sur 9 mois, tableaux de bord mensuels et audits de Qualité de l'Air Intérieur (QAI).</li>
      </ul>
    `,
  },
  {
    slug: "theorie-restauration-attention-kaplan-art",
    category: "Neuro-Ergonomie",
    readTime: "5 min",
    title: "Théorie de la Restauration de l'Attention (Kaplan) : prévenir la fatigue décisionnelle des managers",
    description:
      "Pourquoi les pauses classiques devant un écran ne reposent pas le cerveau, et comment concevoir des environnements à « fascination douce ».",
    publishedAt: "2026-04-22T09:00:00Z",
    content: `
      <h2>L'épuisement de l'attention dirigée</h2>
      <p>Les chercheurs Rachel et Stephen Kaplan (1989) ont démontré que l'attention dirigée — celle que nous mobilisons pour analyser un dossier, arbitrer un conflit ou filtrer des emails — est une ressource épuisable. Lorsqu'elle s'effondre, apparaissent irritabilité, erreurs d'appréciation (+28 %) et fatigue décisionnelle.</p>
      
      <h2>Concevoir un exosquelette environnemental</h2>
      <p>Dans le Niveau 2 de la méthode C.O.M.E.S. (Exosquelette Logistique), nous aménageons des zones de cohérence spatiale et des rituels de coupure conformes à l'Attention Restoration Theory (ART). L'objectif : régénérer le réservoir attentionnel avant que la surcharge ne se transforme en arrêt longue durée.</p>
    `,
  },
  {
    slug: "effet-zeigarnik-freins-peripheriques-insertion-b2g",
    category: "Insertion B2G",
    readTime: "5 min",
    title: "Freins périphériques à l'emploi : lever le tunnel cognitif avant la formation (B2G)",
    description:
      "35 % des demandeurs d'emploi sont bloqués par le chaos administratif et logistique. Comment une action cognitive d'amorçage sécurise le retour à l'emploi.",
    publishedAt: "2026-04-26T09:00:00Z",
    content: `
      <h2>Pourquoi les formations classiques échouent sous surcharge mentale</h2>
      <p>Les données de France Travail montrent que 35 % des demandeurs d'emploi rencontrent des freins périphériques majeurs (chaos administratif, logement, isolement). Sous l'effet combiné du stress financier et de l'<strong>Effet Zeigarnik</strong> (tension mentale générée par chaque démarche inachevée), le cerveau entre en « tunnel cognitif » : il devient biologiquement incapable de se projeter dans une formation longue.</p>
      
      <h2>Le dispositif Niveau 1 par cohortes pour les opérateurs publics</h2>
      <p>Déployé en lots auprès des Conseils Départementaux, Missions Locales et agences France Travail, notre module d'amorçage (piliers Clarifier &amp; Organiser) assainit d'abord la charge mentale des allocataires afin de maximiser le taux de réussite des parcours d'insertion ultérieurs.</p>
    `,
  },
  {
    slug: "protocole-life-reset-sar-souverainete-individuelle",
    category: "Protocole Life-Reset",
    readTime: "6 min",
    title: "Protocole Life-Reset : réguler son cerveau (SAR) et restaurer son autonomie sur 8 piliers",
    description:
      "Comment l'accompagnement holistique des 8 piliers et la méthode C.O.M.E.S. permettent aux particuliers de sortir durablement de l'enlisement logistique et mental.",
    publishedAt: "2026-05-01T09:00:00Z",
    content: `
      <h2>Sortir de l'enlisement logistique et mental</h2>
      <p>Lors d'une rupture de vie (burn-out, deuil, invalidité temporaire, surcharge familiale), les tâches administratives, le désordre de l'habitat et la perte des routines s'auto-alimentent. Le <strong>Protocole Life-Reset</strong> agit sur 8 piliers indissociables (administration, habitat, nutrition, vitalité, hygiène, dynamique sociale, coaching mental et veille stratégique 06h30–01h00) pour rééduquer le Système d'Activation Réticulaire (SAR) et restaurer l'autonomie.</p>
      
      <h2>Un Audit d'Immersion initial 100 % déduit en cas de poursuite C.O.M.E.S.</h2>
      <p>Chaque accompagnement débute par un <strong>Audit Stratégique d'Immersion de 60 minutes (60 €)</strong> destiné à cartographier vos 8 piliers et bâtir un plan d'action chiffré. Si vous décidez de poursuivre l'accompagnement avec la méthode C.O.M.E.S., le montant de cet audit initial est <strong>intégralement déduit (100 %)</strong> de votre programme. Tarification directe transparente à partir de 60 €/h, sans frais cachés.</p>
    `,
  },
];
