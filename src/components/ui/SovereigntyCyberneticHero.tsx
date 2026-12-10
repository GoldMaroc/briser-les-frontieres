"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";
import { SITE_CONFIG } from "@/lib/siteConfig";

const NATIONAL_FIGURES = [
  {
    value: "53 %",
    label:
      "des managers ont eu au moins un arrêt maladie en 2025 — et 63,8 % des journées d'absence viennent de seulement 9,4 % d'arrêts longs (> 60 jours).",
    source: "Malakoff Humanis, Étude Absentéisme 2026",
  },
  {
    value: "47 s",
    label:
      "Durée moyenne d'attention continue sur un écran avant bascule (vs 2 min 30 en 2004). En France, 73 % des cadres sont interrompus par des tâches imprévues.",
    source: "Pr Gloria Mark (UC Irvine) ; DARES",
  },
  {
    value: "65 %",
    label:
      "des salariés cachent ou minimisent leur surcharge psychologique au travail — alors que les troubles psy sont la 1re cause d'arrêts > 30 jours (37,8 % ; > 44 % chez les cadres).",
    source: "Empreinte Humaine / Ipsos BVA (déc. 2026) ; Malakoff Humanis (2026)",
  },
];

const COMPARISON_ROWS = [
  {
    classic: "Webinaires génériques sans effet durable au poste ni en télétravail.",
    terrain: "Observation directe des postes (sur site et au domicile en télétravail), des flux et des outils.",
  },
  {
    classic: "Gestion du stress renvoyée sur le seul salarié ou manager.",
    terrain: "Action concrète sur l'environnement, les priorités, les interruptions et les freins organisationnels.",
  },
  {
    classic: "Aucun indicateur mesurable ni traçabilité direction.",
    terrain: "Diagnostic structuré (référentiels Gollac, Karasek-Johnson & UWES) et plan d'actions C.O.M.E.S. livré sous 48 h intégrable au DUERP.",
  },
];

const COMES_STEPS = [
  {
    slug: "clarifier",
    letter: "C",
    title: "Clarifier",
    desc: "Identifier les priorités réelles, les interruptions récurrentes et les zones de flou.",
  },
  {
    slug: "organiser",
    letter: "O",
    title: "Organiser",
    desc: "Structurer les flux de travail, les plages de concentration et le poste en télétravail.",
  },
  {
    slug: "maitriser",
    letter: "M",
    title: "Maîtriser",
    desc: "Poser des règles simples sur les messageries, les urgences et les réunions.",
  },
  {
    slug: "energiser",
    letter: "É",
    title: "Énergiser",
    desc: "Rééquilibrer les rythmes opérationnels et l'environnement au poste pour limiter l'usure.",
  },
  {
    slug: "stabiliser",
    letter: "S",
    title: "Stabiliser",
    desc: "Ancrer des repères autonomes et re-mesurer les écarts à J+90 (référentiels Gollac/Karasek & Grille Score 24).",
  },
];

export default function SovereigntyCyberneticHero() {
  const [showMiniForm, setShowMiniForm] = useState(false);
  const [nom, setNom] = useState("");
  const [entreprise, setEntreprise] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");

  const handleMiniSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom || !contactInfo || !message) {
      setFormError("Merci de renseigner votre nom, un contact et votre message.");
      return;
    }
    setSending(true);
    setFormError("");
    const isEmail = contactInfo.includes("@");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nom,
          prenom: "",
          email: isEmail ? contactInfo : SITE_CONFIG.email,
          telephone: isEmail ? "Non renseigné" : contactInfo,
          adresse: entreprise || "Non précisé",
          codePostal: "00000",
          ville: "France",
          typeRelation: "cadrage_15min",
          formuleAccompagnement: "cadrage_15min",
          livreSelection: "aucun",
          message: `[Contact: ${contactInfo}] ${message}`,
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setFormError(`Envoi impossible. Appelez le ${SITE_CONFIG.phoneDisplay}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--text-primary)]">
      {/* 1. HERO */}
      <section className="bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-8">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#E2BA6E]">
            PME &amp; ETI (20 À 250 SALARIÉS) · REIMS, GRAND EST &amp; ÎLE-DE-FRANCE
          </p>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-[1.1] tracking-[-0.025em] max-w-3xl">
            Réduisez la surcharge mentale et l&apos;absentéisme de vos équipes — concrètement.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Diagnostic terrain sur site et en télétravail (art. L1222-9), basé sur les référentiels Gollac, Karasek et UWES. Plan d&apos;actions opérationnel livré sous 48 h, directement intégrable à votre DUERP.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#0F5C45] hover:bg-[#0B4937] text-white text-sm font-heading font-bold transition-colors"
            >
              Échange de cadrage gratuit (15 min)
            </a>
            <a
              href="#domaines"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Voir les formats d&apos;intervention ↓
            </a>
          </div>

          <p className="pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>20 ans de coordination terrain (+15 000 visites)</span>
            <span className="text-[#E2BA6E]">·</span>
            <span>Livrable DUERP sous 48 h</span>
            <span className="text-[#E2BA6E]">·</span>
            <span>Éligible OETH −30 % HT</span>
          </p>
        </div>
      </section>

      {/* 2. LES 3 FORMATS D'INTERVENTION ENTREPRISE */}
      <section id="domaines" className="py-20 sm:py-28 bg-[#F8F7F4] dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-[64ch]">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
              Trois formats d&apos;intervention conçus pour les PME &amp; ETI
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Une démarche 100 % organisationnelle, factuelle et non clinique : diagnostic structuré (référentiels Gollac, Karasek-Johnson &amp; UWES) et méthode opérationnelle C.O.M.E.S.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Format 1 : Intervention Pilote sur site */}
            <div id="pilote" className="p-7 rounded-2xl bg-[var(--surface)] border border-[#0F5C45]/50 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0F5C45] dark:text-[#34D399]">
                  Format 01 · Diagnostic Express
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Intervention Pilote sur site (½ à 1 jour · 5 à 10 personnes)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Diagnostic Flash des frictions opérationnelles, interruptions et zones de surcharge, suivi d&apos;une restitution CODIR et d&apos;un plan d&apos;actions intégrable au DUERP et au PAPRIPACT livré sous 48 h (art. L4121-1 à L4121-3-1).
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Idéal pour tester la démarche sur une équipe pilote · Éligible OETH −30 % HT.
              </p>
            </div>

            {/* Format 2 : Télétravail & postes au domicile */}
            <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B88A65]">
                  Format 02 · Travail Hybride (Art. L1222-9)
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Télétravail &amp; postes au domicile (art. L1222-9)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Intervention directe au domicile des salariés volontaires pour réguler la charge de travail, clarifier la séparation vie professionnelle / vie personnelle et instaurer une hygiène numérique durable.
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Encadré B2B (art. L1222-9), sécurisé URSSAF · Plan d&apos;actions livré sous 48 h.
              </p>
            </div>

            {/* Format 3 : Accompagnement & Ancrage */}
            <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B192C] dark:text-slate-300">
                  Format 03 · Transformation Mesurable
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Accompagnement &amp; Ancrage (1 à 3 mois)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Déploiement sur mesure de la méthode opérationnelle C.O.M.E.S. auprès des équipes et managers, accompagnement des rituels de travail et re-mesure objective avant/après à J+90.
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Suivi CODIR &amp; CSE anonymisé (RGPD n ≥ 5) · Éligible OETH −30 % HT.
              </p>
            </div>
          </div>

          {/* Encadré conformité légale DUERP / PAPRIPACT & ligne de démarcation déontologique */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-[var(--border)] border-l-4 border-l-[#0B192C] space-y-1.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B192C] dark:text-[#E2BA6E]">
                Cadre légal · DUERP &amp; PAPRIPACT (Code du travail)
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                <strong className="text-[var(--text-primary)]">11 à 49 salariés :</strong> mise à jour annuelle du DUERP et liste d&apos;actions de prévention consignée (art. L4121-3).{" "}
                <strong className="text-[var(--text-primary)]">50 salariés et plus :</strong> PAPRIPACT annuel obligatoire distinct du DUERP, chiffré et présenté au CSE (art. L4121-3-1), conforme aux principes généraux de prévention (art. L4121-2) et à l&apos;archivage DUERP sur 40 ans.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-white/[0.03] border border-[var(--border)] border-l-4 border-l-[#0F5C45] space-y-1.5">
              <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0F5C45] dark:text-[#34D399]">
                Ligne de démarcation déontologique (DRH &amp; CSE)
              </p>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Intervention strictement <strong className="text-[var(--text-primary)]">organisationnelle, factuelle et non clinique</strong> : Briser les Frontières n&apos;est ni médecin ni psychologue. En cas de détresse clinique identifiée, une orientation vers un professionnel de santé externe est proposée uniquement à la demande du salarié.
              </p>
            </div>
          </div>

          {/* Bandeau discret 1 ligne pour autres cadres sans diluer le Hero */}
          <div className="px-5 py-3.5 rounded-xl bg-white dark:bg-white/[0.03] border border-[var(--border)] text-xs sm:text-sm text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Autres cadres d&apos;intervention sur demande :</strong> ateliers collectifs pour structures d&apos;insertion &amp; accompagnement individuel de dirigeants/indépendants (hors SAP, démarche non clinique).
          </div>
        </div>
      </section>

      {/* 3. LE CONSTAT TERRAIN */}
      <section id="constat" className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-[60ch]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Ce que la surcharge organisationnelle coûte au quotidien
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            L&apos;accumulation d&apos;interruptions, de boucles ouvertes et de frictions matérielles ou numériques épuise la lucidité bien avant la compétence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {NATIONAL_FIGURES.map((item) => (
            <div key={item.value} className="space-y-2 border-l-2 border-[#087B53] dark:border-[#E2BA6E] pl-5">
              <div className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
                {item.value}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.label}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                {item.source}
              </p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="px-6 py-4 font-heading font-semibold text-[var(--text-secondary)] w-1/2">
                  Approches théoriques classiques
                </th>
                <th className="px-6 py-4 font-heading font-semibold text-white bg-[#0B192C] w-1/2">
                  Approche terrain Briser les Frontières
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.classic}>
                  <td className="px-6 py-4 text-[var(--text-secondary)]">{row.classic}</td>
                  <td className="px-6 py-4 text-[var(--text-primary)] font-medium">{row.terrain}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <Link
            href="/observatoire"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087B53] dark:text-[#E2BA6E] hover:underline"
          >
            <span>Explorer les données &amp; l&apos;observatoire →</span>
          </Link>
        </div>
      </section>

      {/* 4. DIAGNOSTIC STRUCTURÉ, MÉTHODE C.O.M.E.S. & LIVRABLES 48 H + OETH */}
      <section id="methode" className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-[66ch]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Diagnostic structuré (Gollac, Karasek-Johnson &amp; UWES) et méthode opérationnelle C.O.M.E.S.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Nos évaluations reposent sur les référentiels scientifiques reconnus en prévention des RPS (rapport Gollac, modèle Karasek-Johnson SUMER et engagement UWES), complétés par notre outil interne de suivi (Grille Score 24) et traduits en plan d&apos;actions opérationnel en 5 piliers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMES_STEPS.map((step) => (
            <Link
              key={step.slug}
              href={`/methode/${step.slug}`}
              className="group p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[#0F5C45] hover:shadow-md transition-all flex flex-col justify-between space-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C45]"
            >
              <div className="space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#0B192C] group-hover:bg-[#0F5C45] text-[#E2BA6E] group-hover:text-white font-heading font-extrabold text-base flex items-center justify-center transition-colors">
                  {step.letter}
                </div>
                <h3 className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#0F5C45] dark:group-hover:text-[#E2BA6E] transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-heading font-bold text-[#0F5C45] dark:text-[#E2BA6E] pt-1">
                <span>Voir la page complète</span>
                <span aria-hidden="true" className="group-hover:translate-x-0.5 transition-transform">→</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-secondary)]">
            Cliquez sur un pilier pour consulter ses données vérifiées (2024–2026), son graphique et son protocole terrain.
          </p>
          <Link
            href="/methode"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#087B53] dark:text-[#E2BA6E] hover:underline"
          >
            <span>Découvrir la vue complète C.O.M.E.S. →</span>
          </Link>
        </div>

        {/* BLOC VISUEL SOBRE : CE QUE VOUS RECEVEZ SOUS 48 H */}
        <div className="rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.02] border border-[var(--border)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1.5 max-w-[62ch]">
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F5C45] dark:text-[#34D399]">
                Livrable direction &amp; CSE
              </p>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-primary)] tracking-tight">
                Ce que vous recevez sous 48 h
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Un rapport de restitution anonyme (seuil RGPD n ≥ 5) directement exploitable en CODIR, partageable au CSE et annexable au DUERP.
              </p>
            </div>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
              Extrait anonymisé du rapport de restitution (14 pages)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="space-y-2.5">
              <div className="relative aspect-[1190/1684] w-full rounded-xl overflow-hidden border border-slate-300 dark:border-white/15 bg-white shadow-sm">
                <Image
                  src="/images/livrable-codir-extrait.jpg"
                  alt="Extrait anonymisé du rapport de restitution (14 pages) — Tableau de bord CODIR"
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain bg-white"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-secondary)] flex items-center justify-between gap-2">
                <strong className="text-[var(--text-primary)]">Tableau de bord CODIR (p. 3)</strong>
                <span className="font-mono text-[11px] text-slate-500">Extrait anonymisé (14 p.)</span>
              </figcaption>
            </figure>

            <figure className="space-y-2.5">
              <div className="relative aspect-[1190/1684] w-full rounded-xl overflow-hidden border border-slate-300 dark:border-white/15 bg-white shadow-sm">
                <Image
                  src="/images/livrable-duerp-comes-extrait.jpg"
                  alt="Extrait anonymisé du rapport de restitution (14 pages) — Plan d'actions DUERP C.O.M.E.S."
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain bg-white"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-secondary)] flex items-center justify-between gap-2">
                <strong className="text-[var(--text-primary)]">Plan d&apos;actions DUERP C.O.M.E.S. (p. 13)</strong>
                <span className="font-mono text-[11px] text-slate-500">Extrait anonymisé (14 p.)</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Encadré sobre OETH sécurisé juridiquement */}
        <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[64ch]">
            <h3 className="font-heading font-bold text-xl text-white">
              Éligibilité OETH : 30 % du coût de main-d&apos;œuvre HT déductibles
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Au titre des prestations éligibles visées par l&apos;article D5212-22 du Code du travail, les entreprises assujetties (≥ 20 salariés) bénéficient d&apos;une déduction égale à 30 % du coût de main-d&apos;œuvre HT, systématiquement accompagnée d&apos;une facture ventilée et de l&apos;attestation annuelle officielle exploitable en DSN d&apos;avril.
            </p>
          </div>
          <Link
            href="/oeth#simulateur"
            className="shrink-0 inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#0B192C] text-xs sm:text-sm font-heading font-bold transition-colors w-fit"
          >
            Simuler ma déduction OETH →
          </Link>
        </div>
      </section>

      {/* 5. QUI INTERVIENT ? */}
      <section id="intervenant" className="py-20 sm:py-28 bg-[#F8F7F4] dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-56 sm:w-64 aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--border)]">
                <Image
                  src="/images/mounir-byar-studio.jpg"
                  alt="Mounir Byar — Fondateur de Briser les Frontières"
                  fill
                  sizes="256px"
                  className="object-cover object-[50%_15%]"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
                {SITE_CONFIG.founder} — Fondateur
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[58ch]">
                Plus de 20 ans de coordination terrain et plus de 15 000 visites et diagnostics réalisés. J&apos;interviens directement en entreprise et au domicile des salariés en télétravail, sans sous-traitance, dans une démarche 100 % organisationnelle et strictement non clinique (ni médecin, ni psychologue).
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.brochurePdfPath}
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C45] dark:text-[#E2BA6E] hover:underline"
                >
                  <span>Télécharger la brochure complète (6 pages · PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PASSAGE À L'ACTION UNIQUE (15 MINUTES GRATUIT) */}
      <section id="contact" className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-10">
        <div className="space-y-3 max-w-[60ch]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Échange de cadrage gratuit (15 min) — sans engagement.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Choisissez un créneau de 15 minutes pour faire le point sur vos enjeux (équipe pilote, télétravail art. L1222-9, DUERP ou déduction OETH) ou contactez-moi directement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Agenda dynamique sur les 3 prochains mois ouvrés */}
          <div className="lg:col-span-8">
            <AgendaDoctolib />
          </div>

          {/* Coordonnées directes + bascule mini-formulaire 4 champs */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 text-sm">
              <div>
                <p className="text-xs font-mono uppercase text-slate-500">Téléphone direct</p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-heading font-bold text-lg text-[var(--text-primary)] hover:text-[#0F5C45] dark:hover:text-[#E2BA6E]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs font-mono uppercase text-slate-500">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[var(--text-primary)] hover:text-[#0F5C45] dark:hover:text-[#E2BA6E] break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-mono uppercase text-slate-500">Zone d&apos;intervention</p>
                <p className="text-[var(--text-secondary)]">Reims (Marne) · Grand Est &amp; Île-de-France</p>
              </div>

              <div className="pt-3 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => setShowMiniForm((v) => !v)}
                  className="text-xs font-semibold text-[#0F5C45] dark:text-[#E2BA6E] hover:underline cursor-pointer text-left"
                >
                  {showMiniForm
                    ? "Masquer le formulaire écrit"
                    : "Préférez-vous écrire un message plutôt que choisir un créneau ? →"}
                </button>
              </div>
            </div>

            {showMiniForm && (
              <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                {sent ? (
                  <p className="text-sm font-medium text-[#0F5C45] dark:text-[#34D399]">
                    Message envoyé. Je vous réponds sous 24 à 48 h ouvrées.
                  </p>
                ) : (
                  <form onSubmit={handleMiniSubmit} className="space-y-3">
                    <input
                      required
                      type="text"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="Nom & prénom *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#0F5C45]"
                    />
                    <input
                      type="text"
                      value={entreprise}
                      onChange={(e) => setEntreprise(e.target.value)}
                      placeholder="Entreprise & fonction"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#0F5C45]"
                    />
                    <input
                      required
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Téléphone ou Email professionnel *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#0F5C45]"
                    />
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Votre besoin (équipe pilote, télétravail, DUERP ou OETH) *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#0F5C45]"
                    />
                    {formError && <p className="text-xs text-red-600">{formError}</p>}
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-2.5 rounded-full bg-[#0B192C] hover:bg-[#0F5C45] dark:bg-white dark:text-[#0B192C] text-white text-xs font-heading font-bold transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {sending ? "Envoi..." : "Envoyer"}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
