"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CONSTAT_BLOCKS = [
  {
    num: "01",
    title: "Décisions prises dans l'urgence permanente",
    text: "Lorsque l'agenda des cadres et des responsables d'exploitation est saturé d'imprévus, les arbitrages structurants sont repoussés et la réactivité remplace le pilotage.",
  },
  {
    num: "02",
    title: "Énergie absorbée par les frictions internes",
    text: "Interruptions incessantes, réunions sans décision, circuits d'information flous et dossiers ouverts sans clôture pèsent chaque jour sur la capacité d'exécution.",
  },
  {
    num: "03",
    title: "Cadres sous tension et absentéisme qui pèse",
    text: "La surcharge organisationnelle s'accumule en silence jusqu'aux arrêts de travail, à la désorganisation des équipes et au risque juridique lié à l'obligation de prévention (DUERP).",
  },
];

const COMPARISON_ROWS = [
  {
    classic: "Webinaires génériques et présentations descendantes déconnectées du métier.",
    blf: "Diagnostic terrain sur les situations de travail réelles et les frictions quotidiennes.",
  },
  {
    classic: "Discours hors-sol centrés sur la gestion individuelle du stress.",
    blf: "Règles organisationnelles concrètes sur les flux, les priorités et l'hygiène numérique.",
  },
  {
    classic: "Zéro changement observable au poste de travail dès le lundi matin.",
    blf: "Plan d'actions priorisé remis sous 48 h, exploitable immédiatement et intégrable au DUERP.",
  },
  {
    classic: "Aucun indicateur factuel permettant de vérifier l'évolution dans le temps.",
    blf: "Mesure objective avant et après intervention grâce à la Grille Score 24.",
  },
];

const COMES_STEPS = [
  {
    letter: "C",
    name: "Clarifier",
    text: "Identifier les charges invisibles, les dossiers bloqués et les urgences parasites qui saturent l'attention des équipes.",
  },
  {
    letter: "O",
    name: "Organiser",
    text: "Restructurer les flux de travail, l'ordre des priorités et l'environnement opérationnel concret au poste.",
  },
  {
    letter: "M",
    name: "Maîtriser",
    text: "Poser des règles simples de décision, de réunion, de sollicitation interne et d'hygiène numérique.",
  },
  {
    letter: "E",
    name: "Énergiser",
    text: "Réduire les frictions quotidiennes qui vident la lucidité des cadres et des collaborateurs en cours de journée.",
  },
  {
    letter: "S",
    name: "Stabiliser",
    text: "Ancrer des routines de travail durables pour que l'entreprise reste autonome sans dépendre d'un intervenant externe.",
  },
];

const FAQ_ITEMS = [
  {
    q: "Est-ce une démarche médicale ou psychologique ?",
    a: "Non. Mon intervention est strictement organisationnelle, opérationnelle et non clinique. Elle porte sur les conditions concrètes d'organisation du travail, les flux, les priorités et la prévention primaire des risques psychosociaux (articles L4121-1 à L4121-3 du Code du travail). Si une situation individuelle relève d'un accompagnement clinique, j'oriente vers un psychologue ou un professionnel de santé externe.",
  },
  {
    q: "Comment prenez-vous en compte la contribution OETH et la fin de l'écrêtement ?",
    a: "Depuis le 1er janvier 2025, le dispositif transitoire d'écrêtement OETH a pris fin : dès la DOETH 2025 (déclarée au printemps 2026 via la DSN d'avril, échéances des 5 ou 15 mai), les entreprises d'au moins 20 salariés (article L5212-2) paient leur contribution sans amortisseur. J'intègre cet enjeu dès le cadrage pour vous aider à articuler prévention RPS, maintien dans l'emploi et leviers de déduction légaux auxquels votre entreprise peut prétendre (maintien en poste, dépenses déductibles autorisées et achats inclusifs selon l'article D5212-22, jusqu'à 30 % du coût HT main-d'œuvre dans les plafonds légaux).",
  },
  {
    q: "Pourquoi commencer par une Intervention Pilote d'une demi-journée ou d'une journée ?",
    a: "Parce qu'un dirigeant a besoin de faits concrets avant d'engager un déploiement plus large. L'Intervention Pilote permet de tester ma méthode sur une équipe ciblée (5 à 10 cadres ou collaborateurs), de disposer sous 48 h d'un état des lieux objectif (Grille Score 24) et d'un plan d'actions directement intégrable au DUERP, sans engagement pluriannuel. Si vous décidez de poursuivre avec la méthode C.O.M.E.S., son montant est intégralement déduit de la suite.",
  },
  {
    q: "Quels types d'entreprises et de secteurs accompagnez-vous ?",
    a: "J'interviens prioritairement auprès de PME et ETI de 20 à 150 salariés, ainsi que de collectivités, dans des secteurs exposés à la pression opérationnelle : BTP, bureaux d'ingénierie, immobilier, bailleurs sociaux, industrie et services.",
  },
  {
    q: "Intervenez-vous uniquement à Reims et dans la Marne ?",
    a: "Je suis implanté à Reims et j'interviens en priorité sur Reims, la Marne et le Grand Est pour garantir une présence directe sur site. J'interviens également sur Paris / Île-de-France et partout en France selon le périmètre défini ensemble.",
  },
];

export default function QuietLuxuryLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [nom, setNom] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [effectif, setEffectif] = useState("20 à 50 salariés");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim() || !entreprise.trim() || !contact.trim()) {
      setErrorMsg("Merci de renseigner votre nom, votre entreprise et un téléphone ou e-mail.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    const isEmail = contact.includes("@");
    const nameParts = nom.trim().split(/\s+/);
    const prenomVal = nameParts[0] || nom.trim();
    const nomVal = nameParts.slice(1).join(" ") || nom.trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom: nomVal,
          prenom: prenomVal,
          email: isEmail ? contact.trim() : "contact@briserlesfrontieres.fr",
          telephone: isEmail ? "Non renseigné" : contact.trim(),
          adresse: `${entreprise.trim()} (${effectif})`,
          codePostal: "51100",
          ville: "Grand Est / France",
          typeRelation: "b2b_intervention_pilote",
          formuleAccompagnement: `Intervention Pilote — ${effectif}`,
          livreSelection: "aucun",
          message:
            message.trim() ||
            `Demande d'échange de 15 min pour l'Intervention Pilote (${entreprise.trim()}, ${effectif}, contact : ${contact.trim()}).`,
        }),
      });

      if (!res.ok) {
        throw new Error("Envoi impossible");
      }
      setSubmitted(true);
    } catch {
      setErrorMsg(
        "L'envoi automatique n'a pas abouti. Vous pouvez me joindre directement au 06 15 17 77 02 ou à contact@briserlesfrontieres.fr."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="w-full bg-[#FFFFFF] text-[#0B192C]">
      {/* =====================================================================
          1. HERO SECTION — AU-DESSUS DE LA LIGNE DE FLOTTAISON
          ===================================================================== */}
      <section className="bg-[#FFFFFF] border-b border-[#E5E2DC]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="max-w-[840px]">
            <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65] mb-5">
              INTERVENTION OPÉRATIONNELLE EN ENTREPRISE — REIMS, MARNE &amp; GRAND EST
            </p>

            <h1 className="font-heading font-bold text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.025em] text-[#0B192C]">
              Réduisez la surcharge mentale et l&apos;absentéisme de vos équipes — sans blabla théorique.
            </h1>

            <p className="mt-6 text-[17px] sm:text-[19px] leading-[1.65] text-[#475569] max-w-[740px]">
              J&apos;interviens directement sur le terrain — organisation quotidienne, environnement de travail et hygiène numérique — pour restaurer la lucidité de vos cadres et de vos équipes. Testez la démarche sans risque via une{" "}
              <strong className="font-semibold text-[#0B192C]">Intervention Pilote</strong>, tout en intégrant la conformité DUERP et les leviers OETH mobilisables par votre entreprise.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-4 rounded-md bg-[#0B192C] hover:bg-[#172B47] text-[#FFFFFF] text-[14px] font-heading font-semibold tracking-wide transition-colors"
              >
                Réserver un échange de 15 min
              </a>
              <a
                href="#offre-pilote"
                className="inline-flex items-center justify-center px-7 py-4 rounded-md border border-[#CBD5E1] hover:border-[#0B192C] text-[#0B192C] text-[14px] font-heading font-semibold tracking-wide transition-colors"
              >
                Découvrir le format pilote
              </a>
            </div>
          </div>

          {/* Bandeau de réassurance sobre en 4 points factuels */}
          <div className="mt-14 pt-8 border-t border-[#E5E2DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-l-2 border-[#B88A65] pl-4">
              <div className="font-heading font-bold text-[15px] text-[#0B192C]">
                +15 000 diagnostics terrain
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Expérience directe au contact du réel
              </div>
            </div>
            <div className="border-l-2 border-[#B88A65] pl-4">
              <div className="font-heading font-bold text-[15px] text-[#0B192C]">
                +20 ans de projets complexes
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Conduite et coordination opérationnelle
              </div>
            </div>
            <div className="border-l-2 border-[#B88A65] pl-4">
              <div className="font-heading font-bold text-[15px] text-[#0B192C]">
                Conformité prévention RPS / DUERP
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Articles L4121-1 à L4121-3 &amp; enjeux OETH
              </div>
            </div>
            <div className="border-l-2 border-[#B88A65] pl-4">
              <div className="font-heading font-bold text-[15px] text-[#0B192C]">
                Intervention directe du fondateur
              </div>
              <div className="text-[13px] text-[#475569] mt-0.5">
                Mounir Byar, sans sous-traitance commerciale
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. SECTION « LE CONSTAT » — POURQUOI LES APPROCHES CLASSIQUES ÉCHOUENT
          ===================================================================== */}
      <section id="constat" className="bg-[#F8F7F4] border-b border-[#E5E2DC] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-[720px]">
            <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65] mb-3">
              LE CONSTAT
            </p>
            <h2 className="font-heading font-bold text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#0B192C]">
              La saturation organisationnelle coûte cher — et les discours théoriques ne la règlent pas.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#475569]">
              Dans une PME de 20 à 150 salariés, la surcharge mentale vient rarement d&apos;un manque d&apos;engagement des équipes. Elle provient de frictions quotidiennes accumulées qui ne sont jamais traitées à la racine.
            </p>
          </div>

          {/* 3 blocs courts sur le coût réel de la saturation */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONSTAT_BLOCKS.map((item) => (
              <div
                key={item.num}
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading font-semibold text-[13px] tracking-[0.14em] text-[#B88A65]">
                    {item.num}
                  </span>
                  <h3 className="mt-3 font-heading font-bold text-[19px] leading-[1.3] text-[#0B192C]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#475569]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tableau comparatif 2 colonnes */}
          <div className="mt-12 bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#E5E2DC]">
              <div className="px-6 py-4 bg-[#F8F7F4] md:border-r border-[#E5E2DC]">
                <h3 className="font-heading font-bold text-[14px] uppercase tracking-[0.1em] text-[#475569]">
                  Approches théoriques classiques
                </h3>
              </div>
              <div className="px-6 py-4 bg-[#0B192C]">
                <h3 className="font-heading font-bold text-[14px] uppercase tracking-[0.1em] text-[#FFFFFF]">
                  Approche terrain Briser les Frontières
                </h3>
              </div>
            </div>

            <div className="divide-y divide-[#E5E2DC]">
              {COMPARISON_ROWS.map((row, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2">
                  <div className="px-6 py-5 text-[14.5px] leading-[1.6] text-[#475569] md:border-r border-[#E5E2DC] flex items-start gap-3">
                    <span aria-hidden="true" className="text-[#94A3B8] font-bold mt-0.5">—</span>
                    <span>{row.classic}</span>
                  </div>
                  <div className="px-6 py-5 text-[14.5px] leading-[1.6] text-[#0B192C] font-medium flex items-start gap-3 bg-[#FFFFFF]">
                    <span aria-hidden="true" className="text-[#B88A65] font-bold mt-0.5">✓</span>
                    <span>{row.blf}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. L'OFFRE PORTE D'ENTRÉE : INTERVENTION PILOTE / DIAGNOSTIC EXPRESS
          ===================================================================== */}
      <section id="offre-pilote" className="bg-[#FFFFFF] border-b border-[#E5E2DC] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65]">
                L&apos;OFFRE PORTE D&apos;ENTRÉE
              </p>
              <h2 className="font-heading font-bold text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#0B192C]">
                Diagnostic Express &amp; Intervention Pilote.
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#475569]">
                Avant tout déploiement global, je vous propose un format court, cadré et sans engagement lourd pour évaluer concrètement la méthode sur une équipe exposée.
              </p>
              <div className="pt-2 border-t border-[#E5E2DC]">
                <p className="text-[14px] leading-[1.6] text-[#0B192C] font-medium">
                  Transparence commerciale : cette intervention pilote fait l&apos;objet d&apos;un devis clair. Si vous poursuivez avec un accompagnement C.O.M.E.S., son montant est{" "}
                  <span className="underline decoration-[#B88A65] decoration-2 underline-offset-4">
                    intégralement déduit (100 %)
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F8F7F4] border border-[#E5E2DC] rounded-lg p-7 sm:p-10 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-7 border-b border-[#E5E2DC]">
                <div>
                  <div className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-[#B88A65]">
                    Format
                  </div>
                  <div className="mt-1.5 font-heading font-bold text-[17px] text-[#0B192C]">
                    ½ journée ou 1 journée
                  </div>
                  <p className="mt-1 text-[13px] text-[#475569]">
                    Sur site, sur une équipe ciblée de 5 à 10 cadres ou collaborateurs.
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-[#B88A65]">
                    Diagnostic
                  </div>
                  <div className="mt-1.5 font-heading font-bold text-[17px] text-[#0B192C]">
                    Grille Score 24
                  </div>
                  <p className="mt-1 text-[13px] text-[#475569]">
                    État des lieux factuel des sources de surcharge et boucles bloquantes.
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-[#B88A65]">
                    Livrable
                  </div>
                  <div className="mt-1.5 font-heading font-bold text-[17px] text-[#0B192C]">
                    Remis sous 48 h
                  </div>
                  <p className="mt-1 text-[13px] text-[#475569]">
                    Plan d&apos;actions opérationnelles priorisées, intégrable au DUERP.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading font-bold text-[16px] text-[#0B192C]">
                  Ce que vous obtenez à l&apos;issue de la journée pilote :
                </h3>
                <ul className="space-y-2.5 text-[14.5px] leading-[1.6] text-[#475569]">
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-[#B88A65] font-bold">▪</span>
                    <span>
                      Une cartographie objective des frictions qui pèsent réellement sur le travail quotidien de l&apos;équipe ciblée.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-[#B88A65] font-bold">▪</span>
                    <span>
                      Des règles immédiates de priorisation, de gestion des interruptions et d&apos;hygiène numérique applicables dès le lendemain.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span aria-hidden="true" className="text-[#B88A65] font-bold">▪</span>
                    <span>
                      Un rapport de synthèse structuré pour la direction, directement exploitable dans votre démarche de prévention primaire et votre DUERP (articles L4121-1 à L4121-3 du Code du travail).
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-4 rounded-md bg-[#0B192C] hover:bg-[#172B47] text-[#FFFFFF] text-[14px] font-heading font-semibold tracking-wide transition-colors"
                >
                  Demander le programme du format pilote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. LA MÉTHODE TERRAIN : C.O.M.E.S. + GRILLE SCORE 24
          ===================================================================== */}
      <section id="methode" className="bg-[#F8F7F4] border-b border-[#E5E2DC] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65] mb-3">
              LA MÉTHODE TERRAIN
            </p>
            <h2 className="font-heading font-bold text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#0B192C]">
              C.O.M.E.S. : cinq étapes d&apos;ingénierie organisationnelle.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#475569]">
              Méthode propriétaire C.O.M.E.S. : une séquence opérationnelle conçue pour traiter méthodiquement les causes matérielles et organisationnelles de la surcharge — sans jargon psychologique.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-5">
            {COMES_STEPS.map((step, idx) => (
              <div
                key={step.letter}
                className="bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between pb-4 border-b border-[#E5E2DC]">
                    <span className="font-heading font-extrabold text-[32px] leading-none text-[#0B192C]">
                      {step.letter}
                    </span>
                    <span className="text-[12px] font-mono text-[#B88A65] font-semibold">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading font-bold text-[17px] text-[#0B192C]">
                    {step.name}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569]">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Encart sobre Grille Score 24 */}
          <div className="mt-10 bg-[#FFFFFF] border border-[#E5E2DC] border-l-4 border-l-[#B88A65] rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[740px]">
              <div className="text-[11px] font-heading font-semibold uppercase tracking-[0.16em] text-[#B88A65]">
                OUTIL DE MESURE OBJECTIF
              </div>
              <h3 className="mt-1.5 font-heading font-bold text-[20px] text-[#0B192C]">
                La Grille Score 24 : mesurer avant et après intervention
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#475569]">
                Chaque intervention s&apos;appuie sur la Grille Score 24, une grille d&apos;évaluation structurée autour de 24 critères opérationnels (clarté des priorités, interruptions, organisation des réunions, gestion des urgences, charge documentaire). Elle donne à la direction un point de référence factuel au démarrage puis en suivi.
              </p>
            </div>
            <div className="shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-[#FFFFFF] text-[13px] font-heading font-semibold transition-colors whitespace-nowrap"
              >
                Échanger sur votre équipe
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. LEVIER FINANCIER OETH & CONFORMITÉ DOETH (ANCRAGE BLEU NUIT #0B192C)
          ===================================================================== */}
      <section id="oeth" className="bg-[#0B192C] text-[#FFFFFF] border-b border-white/10 scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65]">
                ENTREPRISES DE 20 SALARIÉS ET PLUS · OETH / DOETH
              </p>
              <h2 className="font-heading font-bold text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#FFFFFF]">
                Intégrez vos enjeux OETH dans votre démarche de prévention.
              </h2>
              <p className="text-[16px] leading-[1.65] text-slate-300">
                Le dispositif transitoire d&apos;écrêtement de la contribution OETH (2020–2024) a pris fin au{" "}
                <strong className="text-[#FFFFFF] font-semibold">1er janvier 2025</strong>. Dès la déclaration DOETH relative à l&apos;année 2025 (déclarée au printemps 2026 via la DSN d&apos;avril, échéances des 5 ou 15 mai), toute entreprise de 20 ETP et plus n&apos;atteignant pas le seuil légal de 6 % (article L5212-2 du Code du travail) est calculée sans amortisseur ni lissage transitoire.
              </p>
              <p className="text-[15.5px] leading-[1.65] text-slate-300">
                Dans mon cadrage auprès des dirigeants, DRH et DAF, je prends directement en compte cette réalité réglementaire pour vous aider à transformer une contrainte obligatoire en actions utiles de prévention des RPS et d&apos;efficacité collective.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white/[0.04] border border-white/12 rounded-lg p-7 sm:p-8 space-y-6">
              <h3 className="font-heading font-bold text-[18px] text-[#FFFFFF]">
                Les 3 leviers légaux mobilisables par les entreprises assujetties
              </h3>

              <div className="space-y-4">
                <div className="pb-4 border-b border-white/10">
                  <div className="text-[13px] font-heading font-bold text-[#B88A65]">
                    01 · Embauche et maintien dans l&apos;emploi
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.55] text-slate-300">
                    Recruter des bénéficiaires de l&apos;obligation d&apos;emploi (RQTH, etc.) et sécuriser le maintien en poste en réduisant les risques d&apos;épuisement organisationnel.
                  </p>
                </div>

                <div className="pb-4 border-b border-white/10">
                  <div className="text-[13px] font-heading font-bold text-[#B88A65]">
                    02 · Dépenses déductibles autorisées
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.55] text-slate-300">
                    Mobiliser les dépenses réglementaires déductibles en DSN nette d&apos;avril (diagnostics, actions de sensibilisation, formation et accompagnement selon les règles en vigueur).
                  </p>
                </div>

                <div>
                  <div className="text-[13px] font-heading font-bold text-[#B88A65]">
                    03 · Sous-traitance et achats inclusifs (Art. D5212-22)
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.55] text-slate-300">
                    Recourir à des structures éligibles (Entreprises Adaptées, ESAT ou prestataires habilités) ouvrant droit pour les entreprises qui peuvent en bénéficier jusqu&apos;à{" "}
                    <strong className="text-[#FFFFFF]">30 % de déduction HT</strong> sur la part main-d&apos;œuvre (dans les plafonds légaux de 50 % ou 75 %).
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-md bg-[#FFFFFF] hover:bg-[#F8F7F4] text-[#0B192C] text-[13.5px] font-heading font-semibold transition-colors"
                >
                  Faire le point en 15 min
                </a>
                <Link
                  href="/oeth"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-md border border-[#B88A65] text-[#FFFFFF] hover:bg-[#B88A65]/15 text-[13.5px] font-heading font-semibold transition-colors"
                >
                  Simuler votre contribution OETH
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SECTION « QUI INTERVIENT ? » — CRÉDIBILITÉ TERRAIN DE MOUNIR BYAR
          ===================================================================== */}
      <section id="fondateur" className="bg-[#FFFFFF] border-b border-[#E5E2DC] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Emplacement unique photo : vrai portrait studio de Mounir Byar */}
            <div className="lg:col-span-5">
              <div className="max-w-[360px] mx-auto lg:mx-0">
                <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden border border-[#E5E2DC] bg-[#F8F7F4]">
                  <Image
                    src="/images/mounir-byar-studio.jpg"
                    alt="Portrait de Mounir Byar, fondateur de Briser les Frontières"
                    fill
                    sizes="(max-width: 1024px) 360px, 380px"
                    className="object-cover object-[50%_15%]"
                  />
                </div>
                <div className="mt-4 pt-3 border-t border-[#E5E2DC] flex items-center justify-between text-[13px]">
                  <span className="font-heading font-bold text-[#0B192C]">Mounir Byar</span>
                  <span className="text-[#475569]">Fondateur · Reims (51)</span>
                </div>
              </div>
            </div>

            {/* Bio factuelle & directe à la 1re personne */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65]">
                QUI INTERVIENT ?
              </p>
              <h2 className="font-heading font-bold text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.02em] text-[#0B192C]">
                Une intervention directe par le fondateur, issue de vingt ans de terrain.
              </h2>

              <p className="text-[16px] leading-[1.68] text-[#475569]">
                Je suis <strong className="font-semibold text-[#0B192C]">Mounir Byar</strong>, fondateur de Briser les Frontières. Avant de créer la méthode C.O.M.E.S. et la Grille Score 24, j&apos;ai consacré plus de{" "}
                <strong className="font-semibold text-[#0B192C]">20 ans à la conduite et à la coordination de projets complexes</strong> et réalisé plus de{" "}
                <strong className="font-semibold text-[#0B192C]">15 000 diagnostics et visites de terrain</strong>.
              </p>

              <p className="text-[16px] leading-[1.68] text-[#475569]">
                Cette pratique quotidienne au contact d&apos;environnements exigeants m&apos;a appris une règle simple : la surcharge mentale ne se règle pas par des injonctions individuelles, mais par une remise en ordre rigoureuse des flux, des responsabilités et des conditions concrètes de travail.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC]">
                  <div className="font-heading font-bold text-[14px] text-[#0B192C]">
                    Ancrage territorial &amp; secteurs
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    Implanté à Reims (Marne, Grand Est). Interventions en BTP, ingénierie, immobilier, bailleurs sociaux, PME et collectivités.
                  </p>
                </div>

                <div className="p-5 rounded-lg bg-[#F8F7F4] border border-[#E5E2DC]">
                  <div className="font-heading font-bold text-[14px] text-[#0B192C]">
                    Interlocuteur unique
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#475569]">
                    J&apos;assure personnellement le premier échange, le diagnostic sur site et la restitution à la direction — sans sous-traitance commerciale.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FAQ DIRIGEANTS & BLOC CONTACT / RÉSERVATION 15 MIN
          ===================================================================== */}
      <section id="contact" className="bg-[#F8F7F4] scroll-mt-20">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-20 sm:py-24 space-y-20">
          {/* Accordéon FAQ 5 questions réelles d'un acheteur B2B */}
          <div>
            <div className="max-w-[720px]">
              <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65] mb-3">
                QUESTIONS FRÉQUENTES DIRIGEANTS &amp; DRH
              </p>
              <h2 className="font-heading font-bold text-[28px] sm:text-[36px] leading-[1.15] tracking-[-0.02em] text-[#0B192C]">
                Réponses directes avant de réserver votre échange.
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E5E2DC] border-y border-[#E5E2DC] bg-[#FFFFFF] rounded-lg px-6 sm:px-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded"
                    >
                      <span className="font-heading font-semibold text-[16px] sm:text-[17px] text-[#0B192C]">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 w-7 h-7 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[#0B192C] text-[16px] font-medium"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3.5 pr-8 text-[14.5px] leading-[1.68] text-[#475569]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bloc Contact Final : Réservation 15 min + Formulaire minimaliste */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Colonne gauche : Prise de RDV directe 15 min */}
            <div className="lg:col-span-5 bg-[#0B192C] text-[#FFFFFF] rounded-lg p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-[12px] font-heading font-semibold tracking-[0.18em] uppercase text-[#B88A65]">
                  PREMIER ÉCHANGE · 15 MINUTES
                </p>
                <h2 className="font-heading font-bold text-[26px] sm:text-[32px] leading-[1.18] text-[#FFFFFF]">
                  Faisons le point sur votre organisation.
                </h2>
                <p className="text-[15px] leading-[1.65] text-slate-300">
                  Un échange direct de 15 minutes entre dirigeants pour évaluer la pertinence d&apos;une Intervention Pilote sur l&apos;une de vos équipes, sans démarche commerciale agressive.
                </p>

                <div className="pt-3">
                  <Link
                    href="/rendez-vous"
                    className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-4 rounded-md bg-[#B88A65] hover:bg-[#A67954] text-[#FFFFFF] text-[14px] font-heading font-semibold tracking-wide transition-colors"
                  >
                    Réserver un créneau de 15 min
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-white/12 space-y-2.5 text-[14px] text-slate-300">
                <div>
                  <span className="text-slate-400">Téléphone : </span>
                  <a href="tel:+33615177702" className="text-[#FFFFFF] font-semibold hover:underline">
                    06 15 17 77 02
                  </a>
                </div>
                <div>
                  <span className="text-slate-400">E-mail : </span>
                  <a
                    href="mailto:contact@briserlesfrontieres.fr"
                    className="text-[#FFFFFF] font-semibold hover:underline"
                  >
                    contact@briserlesfrontieres.fr
                  </a>
                </div>
                <div className="text-[13px] text-slate-400 pt-1">
                  1 Rue Charles Marq, 51100 Reims · SIREN 513 852 020
                </div>
              </div>
            </div>

            {/* Colonne droite : Formulaire minimaliste */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DC] rounded-lg p-8 sm:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#0B192C] text-[#FFFFFF] flex items-center justify-center text-xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-heading font-bold text-[22px] text-[#0B192C]">
                    Demande transmise
                  </h3>
                  <p className="text-[15px] text-[#475569] max-w-md leading-relaxed">
                    Merci {nom}. Je prends connaissance de votre demande et je vous recontacte personnellement sous 24 à 48 heures ouvrées.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-heading font-bold text-[20px] text-[#0B192C]">
                      Demander le programme du format pilote
                    </h3>
                    <p className="text-[14px] text-[#475569] mt-1">
                      Réponse personnelle de Mounir Byar sous 48 h ouvrées.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="blf-nom"
                        className="block text-[13px] font-heading font-semibold text-[#0B192C] mb-1.5"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="blf-nom"
                        type="text"
                        required
                        value={nom}
                        onChange={(e) => setNom(e.target.value)}
                        placeholder="Ex. Jean Dupont"
                        className="w-full px-4 py-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[14px] text-[#0B192C] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B192C]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="blf-entreprise"
                        className="block text-[13px] font-heading font-semibold text-[#0B192C] mb-1.5"
                      >
                        Entreprise / Collectivité *
                      </label>
                      <input
                        id="blf-entreprise"
                        type="text"
                        required
                        value={entreprise}
                        onChange={(e) => setEntreprise(e.target.value)}
                        placeholder="Nom de votre organisation"
                        className="w-full px-4 py-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[14px] text-[#0B192C] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B192C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="blf-effectif"
                        className="block text-[13px] font-heading font-semibold text-[#0B192C] mb-1.5"
                      >
                        Effectif approximatif
                      </label>
                      <select
                        id="blf-effectif"
                        value={effectif}
                        onChange={(e) => setEffectif(e.target.value)}
                        className="w-full px-4 py-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[14px] text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                      >
                        <option value="Moins de 20 salariés">Moins de 20 salariés</option>
                        <option value="20 à 50 salariés">20 à 50 salariés</option>
                        <option value="50 à 150 salariés">50 à 150 salariés</option>
                        <option value="Plus de 150 salariés">Plus de 150 salariés</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="blf-contact"
                        className="block text-[13px] font-heading font-semibold text-[#0B192C] mb-1.5"
                      >
                        Téléphone ou E-mail *
                      </label>
                      <input
                        id="blf-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="06 ... ou prenom@entreprise.fr"
                        className="w-full px-4 py-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[14px] text-[#0B192C] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B192C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="blf-message"
                      className="block text-[13px] font-heading font-semibold text-[#0B192C] mb-1.5"
                    >
                      Message court (facultatif)
                    </label>
                    <textarea
                      id="blf-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Service concerné, contexte, disponibilité souhaitée..."
                      className="w-full px-4 py-3 rounded-md border border-[#CBD5E1] bg-[#FFFFFF] text-[14px] text-[#0B192C] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0B192C]"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-[13px] font-medium text-red-700" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-md bg-[#0B192C] hover:bg-[#172B47] text-[#FFFFFF] text-[14px] font-heading font-semibold tracking-wide transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? "Envoi en cours..." : "Envoyer ma demande"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
