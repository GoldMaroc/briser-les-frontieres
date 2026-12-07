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
    classic: "Gestion du stress renvoyée sur le seul salarié ou demandeur d'emploi.",
    terrain: "Action concrète sur l'environnement, les priorités, les interruptions et les freins organisationnels.",
  },
  {
    classic: "Aucun indicateur mesurable ni traçabilité direction.",
    terrain: "Grille Score 24 avant/après et plan d'actions livré sous 48 h intégrable au DUERP.",
  },
];

const COMES_STEPS = [
  {
    letter: "C",
    title: "Clarifier",
    desc: "Identifier les priorités réelles, les interruptions récurrentes et les zones de flou.",
  },
  {
    letter: "O",
    title: "Organiser",
    desc: "Structurer les flux de travail, les plages de concentration et le poste en télétravail.",
  },
  {
    letter: "M",
    title: "Maîtriser",
    desc: "Poser des règles simples sur les messageries, les urgences et les réunions.",
  },
  {
    letter: "É",
    title: "Énergiser",
    desc: "Rééquilibrer les rythmes opérationnels et l'environnement au poste pour limiter l'usure.",
  },
  {
    letter: "S",
    title: "Stabiliser",
    desc: "Ancrer des repères autonomes et mesurer leur tenue via la Grille Score 24.",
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
          typeRelation: "cadrage_45min",
          formuleAccompagnement: "cadrage_45min",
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
            Reims, Grand Est &amp; France · Entreprises, Insertion &amp; Individuel
          </p>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-[1.1] tracking-[-0.025em] max-w-[22ch]">
            Prévention des RPS, télétravail et sortie de surcharge mentale — concrètement.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-[62ch]">
            J&apos;interviens sur site en entreprise, au domicile des salariés en télétravail, auprès des demandeurs d&apos;emploi de longue durée et en accompagnement individuel (Protocole Life-Reset). Premier échange de diagnostic gratuit de 45 minutes.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-sm font-heading font-bold transition-colors"
            >
              Réserver un échange gratuit (45 min)
            </a>
            <a
              href="#domaines"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Voir mes domaines d&apos;intervention ↓
            </a>
          </div>

          <p className="pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>+15 000 diagnostics terrain</span>
            <span className="text-[#E2BA6E]">·</span>
            <span>Prévention RPS &amp; DUERP (48 h)</span>
            <span className="text-[#E2BA6E]">·</span>
            <span>Éligible OETH −30 % HT</span>
          </p>
        </div>
      </section>

      {/* 2. MES DOMAINES D'EXPERTISE & PUBLICS ACCOMPAGNÉS */}
      <section id="domaines" className="py-20 sm:py-28 bg-slate-50/70 dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1040px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-[62ch]">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
              Mes domaines d&apos;intervention &amp; publics accompagnés
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Une même exigence d&apos;ingénierie du réel déclinée pour les entreprises, les acteurs de l&apos;insertion et les personnes exposées à la surcharge mentale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pôle 1 : Entreprises, RPS & Télétravail */}
            <div id="pilote" className="p-7 rounded-2xl bg-[var(--surface)] border border-[#087B53]/50 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                  Entreprises (B2B) · RPS &amp; Télétravail
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Prévention RPS, équipes &amp; télétravail au domicile
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong>Intervention Pilote</strong> sur site (½ à 1 journée, 5 à 10 personnes) et <strong>intervention chez vos salariés</strong> pour structurer leur poste de télétravail (art. L1222-9). Diagnostic Grille Score 24 anonymisé (RGPD) et plan d&apos;actions sous 48 h intégrable au DUERP (art. L4121-1 à L4121-3).
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Publics : Dirigeants, DRH, DAF, managers, salariés en télétravail · Éligible OETH −30 % HT.
              </p>
            </div>

            {/* Pôle 2 : Demandeurs d'emploi de longue durée */}
            <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B88A65]">
                  Insertion &amp; Retour à l&apos;emploi
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Demandeurs d&apos;emploi de longue durée
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Accompagnement opérationnel pour lever les freins cognitifs, organisationnels et périphériques qui bloquent la reprise d&apos;activité : structuration du quotidien, gestion de la charge administrative et remobilisation concrète avant ou pendant l&apos;entrée en poste.
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Interlocuteurs : Structures d&apos;insertion, opérateurs de l&apos;emploi, collectivités et bénéficiaires.
              </p>
            </div>

            {/* Pôle 3 : Protocole Life-Reset */}
            <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0B192C] dark:text-slate-300">
                  Individuel · Protocole Life-Reset
                </span>
                <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
                  Accompagnement Life-Reset (hors SAP)
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Restructuration complète de l&apos;organisation personnelle, de l&apos;espace de travail et de la charge mentale pour les dirigeants, indépendants, salariés en télétravail et particuliers souhaitant retrouver clarté et autonomie durable.
                </p>
              </div>
              <p className="pt-3 border-t border-[var(--border)] text-xs font-medium text-[var(--text-primary)]">
                Facturation directe transparente sur devis (hors Services à la Personne) · Démarche non clinique.
              </p>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)]">
            Chaque accompagnement débute par un <strong>échange de diagnostic gratuit de 45 minutes</strong> ; la suite se décide librement sur devis (Intervention Pilote ou accompagnement 1 à 3 mois).
          </p>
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

      {/* 4. LA MÉTHODE C.O.M.E.S. + PROTOCOLE LIFE-RESET + APERÇU OETH */}
      <section id="methode" className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12 border-b border-[var(--border)]">
        <div className="space-y-3 max-w-[62ch]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Méthode propriétaire C.O.M.E.S. &amp; Protocole Life-Reset
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Cinq étapes d&apos;ingénierie organisationnelle pour les entreprises et les structures d&apos;insertion, complétées par le <strong>Protocole Life-Reset</strong> pour l&apos;accompagnement individuel et le télétravail.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {COMES_STEPS.map((step) => (
            <div key={step.letter} className="p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#0B192C] text-[#E2BA6E] font-heading font-extrabold text-base flex items-center justify-center">
                {step.letter}
              </div>
              <h3 className="font-heading font-bold text-base text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Encadré sobre OETH (tableau barème réservé à /oeth) */}
        <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[62ch]">
            <h3 className="font-heading font-bold text-xl text-white">
              Éligibilité OETH : 30 % du coût de main-d&apos;œuvre HT déductibles
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Pour les entreprises de 20 salariés et plus (art. D5212-22), les prestations intellectuelles de Briser les Frontières ouvrent droit à une déduction OETH jusqu&apos;à 30 % HT, avec facture ventilée et attestation DSN fournie.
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
      <section id="intervenant" className="py-20 sm:py-28 bg-slate-50/70 dark:bg-white/[0.02] border-b border-[var(--border)]">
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
                Plus de 20 ans en conduite de projets complexes et plus de 15 000 diagnostics de terrain réalisés. J&apos;interviens directement en entreprise, chez les salariés en télétravail et en accompagnement individuel, sans sous-traitance, dans une démarche 100 % organisationnelle et strictement non clinique (ni médecin, ni psychologue).
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.brochurePdfPath}
                  download
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#087B53] dark:text-[#E2BA6E] hover:underline"
                >
                  <span>Télécharger la brochure complète (6 pages · PDF)</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PASSAGE À L'ACTION UNIQUE (45 MINUTES GRATUIT) */}
      <section id="contact" className="max-w-[1040px] mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-10">
        <div className="space-y-3 max-w-[60ch]">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Parlons de votre situation — 45 minutes, sans engagement.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Choisissez un créneau pour un échange de diagnostic gratuit de 45 minutes (entreprise, télétravail, insertion ou Life-Reset) ou contactez-moi directement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Agenda simplifié à 1 seul motif (45 min) */}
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
                  className="font-heading font-bold text-lg text-[var(--text-primary)] hover:text-[#087B53] dark:hover:text-[#E2BA6E]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs font-mono uppercase text-slate-500">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[var(--text-primary)] hover:text-[#087B53] dark:hover:text-[#E2BA6E] break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-mono uppercase text-slate-500">Localisation</p>
                <p className="text-[var(--text-secondary)]">Reims (Marne) · Grand Est &amp; France</p>
              </div>

              <div className="pt-3 border-t border-[var(--border)]">
                <button
                  type="button"
                  onClick={() => setShowMiniForm((v) => !v)}
                  className="text-xs font-semibold text-[#087B53] dark:text-[#E2BA6E] hover:underline cursor-pointer text-left"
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
                  <p className="text-sm font-medium text-[#087B53] dark:text-[#34D399]">
                    Message envoyé. Je vous réponds sous 24 à 48 h ouvrées.
                  </p>
                ) : (
                  <form onSubmit={handleMiniSubmit} className="space-y-3">
                    <input
                      required
                      type="text"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="Nom *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#087B53]"
                    />
                    <input
                      type="text"
                      value={entreprise}
                      onChange={(e) => setEntreprise(e.target.value)}
                      placeholder="Entreprise / Structure / Particulier"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#087B53]"
                    />
                    <input
                      required
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Téléphone ou Email *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#087B53]"
                    />
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Votre situation (RPS, télétravail, insertion ou Life-Reset) *"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-white/20 bg-[var(--bg)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[#087B53]"
                    />
                    {formError && <p className="text-xs text-red-600">{formError}</p>}
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full py-2.5 rounded-full bg-[#0B192C] hover:bg-[#087B53] dark:bg-white dark:text-[#0B192C] text-white text-xs font-heading font-bold transition-colors cursor-pointer disabled:opacity-50"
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
