"use client";

import Link from "next/link";
import Image from "next/image";
import ArrowIcon from "@/components/ui/ArrowIcon";
import OethSimulator from "@/components/ui/OethSimulator";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

const COMES_PREVIEW = [
  {
    letter: "C",
    name: "Clarifier",
    desc: "Cartographier les sources de surcharge cognitive et clore les boucles ouvertes (Zeigarnik) sous 72 h.",
  },
  {
    letter: "O",
    name: "Organiser",
    desc: "Restructurer les flux, le poste de travail et le télétravail (Art. L1222-9) pour alléger la mémoire de travail.",
  },
  {
    letter: "M",
    name: "Maîtriser",
    desc: "Former aux mécanismes cérébraux (Sweller, Kahneman) : priorisation, gestion des interruptions et hygiène numérique.",
  },
  {
    letter: "E",
    name: "Énergiser",
    desc: "Restaurer l'attention dirigée (Théorie ART de Kaplan) et prévenir l'épuisement professionnel (burn-out).",
  },
  {
    letter: "S",
    name: "Stabiliser",
    desc: "Ancrer durablement les pratiques sur 9 mois avec tableaux de bord mensuels et audits QAI (Niveau 3).",
  },
];

export default function SovereigntyCyberneticHero() {
  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] overflow-x-clip">
      
      {/* ═══════════════════════════════════════════════════════════════
          1. HERO — CLARITY PREMIUM B2B / B2G / SAP
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-[var(--border)] bg-gradient-to-b from-slate-50 via-white to-white dark:from-[#0A1128] dark:via-[#0D1B2A] dark:to-[#0A1128]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-[0.16em]">
                  <span className="w-2 h-2 rounded-full bg-[#087B53] dark:bg-[#34D399]" />
                  Ingénierie de la Souveraineté Cognitive
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-600/30 text-amber-800 dark:text-[#E2BA6E] font-mono text-[11px] font-bold uppercase tracking-wider">
                  Consultant TIH · Déduction OETH 30 %
                </span>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] text-slate-900 dark:text-white tracking-tight leading-[1.08]">
                Libérez le potentiel{" "}
                <span className="text-[#087B53] dark:text-[#34D399]">cognitif</span>{" "}
                de vos équipes et de votre organisation.
              </h1>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl font-sans">
                La méthode propriétaire <strong>C.O.M.E.S.</strong> (INPI) réduit la surcharge mentale, prévient les Risques Psychosociaux (RPS) et transforme votre obligation OETH en levier financier concret — jusqu&apos;à <strong>30 % déductibles</strong> de votre contribution AGEFIPH (Art. D5212-22).
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/oeth#simulateur"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-md transition-all hover:-translate-y-0.5"
                >
                  <span>Simuler ma déduction OETH</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/methode"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-300 dark:border-white/20 bg-white dark:bg-white/5 hover:border-[#087B53] text-slate-900 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-all"
                >
                  <span>Découvrir la méthode C.O.M.E.S.</span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold">
                <span>✓ Consultant TIH · RQTH à vie</span>
                <span>✓ Art. D5212-22 &amp; L1222-9</span>
                <span>✓ OSP NOVA (-50 % SAP)</span>
                <span>✓ RGPD Natif</span>
              </div>
            </div>

            {/* COLONNE DROITE : CARTE SYNTHÈSE ROI / STATS */}
            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#34D399] font-bold">
                    DOUBLE ROI MESURABLE
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    B2B · B2G · SAP
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#34D399]">
                      30 %
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                      du montant HT déductible de votre contribution OETH
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#E2BA6E]">
                      −68 %
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                      de surcharge cognitive ressentie sous 90 jours
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                      45 000 €
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                      coût moyen d&apos;un burn-out évité par collaborateur
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-2xl sm:text-3xl font-heading font-extrabold text-[#34D399]">
                      −50 %
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                      Avance Immédiate URSSAF pour les particuliers (SAP)
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#087B53]/20 border border-[#34D399]/30 text-xs text-slate-200 leading-relaxed">
                  <strong className="text-white block mb-1">Fin de l&apos;écrêtement OETH :</strong>
                  Jusqu&apos;à <strong>7 128 € par unité manquante</strong> sur votre DSN. Convertissez cette pénalité en prévention concrète des RPS.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. LE CONSTAT MACROÉCONOMIQUE & COGNITIF
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              LE CONSTAT TERRAIN &amp; RÉGLEMENTAIRE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-2">
              La surcharge cognitive et le choc OETH pèsent directement sur vos résultats.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
              En France, l&apos;absentéisme coûte plus de <strong>120 milliards d&apos;euros par an</strong>. Les politiques QVCT cosmétiques ne suffisent plus : il faut agir sur la matérialité de la charge mentale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="inline-flex px-3 py-1 rounded-full bg-orange-500/10 text-[#C2410C] dark:text-orange-400 text-xs font-mono font-bold">
                36 % des arrêts longs
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                Épidémie de RPS &amp; Burn-out
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Le taux d&apos;absentéisme atteint 5,1 % à 5,8 % (WTW / Mercer). Un seul épuisement professionnel coûte en moyenne <strong>45 000 €</strong> à l&apos;organisation.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="inline-flex px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 dark:text-[#E2BA6E] text-xs font-mono font-bold">
                +28 % de taux d&apos;erreur
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                Saturation de la Mémoire de Travail
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                L&apos;entropie du poste de télétravail, les notifications et les tâches inachevées (Effet Zeigarnik) créent une charge extrinsèque toxique qui dissout la lucidité décisionnelle.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 shadow-sm space-y-3">
              <div className="inline-flex px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] text-xs font-mono font-bold">
                Art. D5212-22 · Fin d&apos;écrêtement
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                Contribution OETH sous-optimisée
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Avec la fin de l&apos;écrêtement OETH, les entreprises assujetties subissent de plein fouet leur contribution AGEFIPH, alors que la sous-traitance TIH permet de déduire <strong>30 % du montant HT</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. LA MÉTHODE C.O.M.E.S. — APERÇU DES 5 PILIERS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
                MÉTHODOLOGIE PROPRIÉTAIRE (INPI)
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
                La Méthode C.O.M.E.S. en 5 Piliers
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                Conçue à la croisée de la neuro-ergonomie (Sweller, Kaplan, Baddeley) et de l&apos;ingénierie opérationnelle sur le terrain.
              </p>
            </div>

            <Link
              href="/methode"
              className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline shrink-0"
            >
              <span>Explorer le protocole complet</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {COMES_PREVIEW.map((p) => (
              <Link
                key={p.letter}
                href="/methode"
                className="group p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 hover:border-[#087B53] dark:hover:border-[#E2BA6E] shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#087B53]/10 text-[#087B53] dark:bg-[#E2BA6E]/15 dark:text-[#E2BA6E] flex items-center justify-center font-heading font-black text-2xl">
                    {p.letter}
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#087B53] dark:text-[#34D399]">
                  En savoir plus →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. SIMULATEUR DE DÉDUCTION OETH EMBARQUÉ
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-22 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              OPTIMISATION FISCALE OETH · STATUT TIH
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
              Transformez votre contribution OETH en performance cognitive.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Estimez en 10 secondes votre économie nette grâce à l&apos;Article D5212-22 du Code du travail (plafond jusqu&apos;à 50 % ou 75 % de votre contribution).
            </p>
          </div>

          <OethSimulator compact />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. NOS 3 PÔLES D'INTERVENTION (B2B · B2G · PARTICULIERS SAP)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-22 border-b border-[var(--border)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              TROIS EXPERTISES COMPLÉMENTAIRES
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
              Une réponse calibrée à chaque besoin.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* B2B */}
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-lg flex flex-col justify-between space-y-6 relative">
              <div className="absolute -top-3 right-6 bg-[#087B53] text-white text-[10px] font-heading font-bold uppercase tracking-wider px-3.5 py-1 rounded-full">
                Déductible OETH 30 %
              </div>
              <div className="space-y-4">
                <span className="text-[11px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">
                  Secteur Privé — B2B
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  Entreprises, ETI &amp; Grands Comptes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Déploiement gradué de la méthode C.O.M.E.S. (Niveaux 1, 2 et 3) pour DRH, DAF, managers et collaborateurs en télétravail (Art. L1222-9 / CESU).
                </p>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <li>✓ Niveau 1 : Audit &amp; Quick Wins (1 mois)</li>
                  <li>✓ Niveau 2 : Exosquelette Logistique (3 mois)</li>
                  <li>✓ Niveau 3 : Programme Premium C-Level + QAI (9 mois)</li>
                  <li>✓ Attestations fiscales DSN fournies</li>
                </ul>
              </div>
              <Link
                href="/services/b2b"
                className="w-full py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all"
              >
                Découvrir l&apos;offre B2B →
              </Link>
            </div>

            {/* B2G */}
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-sm hover:border-[#087B53] transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[11px] font-mono uppercase font-bold text-amber-800 dark:text-[#E2BA6E]">
                  Secteur Public — B2G
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  Institutions &amp; Opérateurs Emploi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Levée des freins cognitifs et périphériques à l&apos;emploi (35 % des demandeurs d&apos;emploi) par cohortes Niveau 1 avant l&apos;entrée en formation qualifiante.
                </p>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <li>✓ France Travail &amp; Conseils Départementaux</li>
                  <li>✓ Missions Locales (jeunes 16-25 ans)</li>
                  <li>✓ Cap Emploi, MDPH &amp; AGEFIPH</li>
                  <li>✓ Facturation par cohortes / Appels à projets</li>
                </ul>
              </div>
              <Link
                href="/services/b2g"
                className="w-full py-3 rounded-full border-2 border-slate-900 dark:border-white/25 hover:bg-slate-900 hover:text-white dark:hover:bg-[#E2BA6E] dark:hover:text-[#0A1128] text-slate-900 dark:text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all"
              >
                Découvrir l&apos;offre B2G →
              </Link>
            </div>

            {/* SAP PARTICULIERS */}
            <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/15 shadow-sm hover:border-[#087B53] transition-all flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[11px] font-mono uppercase font-bold text-[#087B53] dark:text-[#34D399]">
                  Particuliers — SAP (−50 % URSSAF)
                </span>
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  Protocole « Life-Reset » (8 Piliers)
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Accompagnement holistique à domicile (Reims &amp; alentours) pour sortir du burn-out, de la surcharge administrative ou de l&apos;encombrement, avec Avance Immédiate URSSAF (-50 %).
                </p>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <li>✓ Audit Stratégique d&apos;Immersion 60 min offert</li>
                  <li>✓ Restructuration des 8 Piliers de Vie (SAR)</li>
                  <li>✓ Dès 30 € / h net après crédit d&apos;impôt immédiat</li>
                  <li>✓ OSP déclaré NOVA · Veille 06h30 – 01h00</li>
                </ul>
              </div>
              <Link
                href="/particuliers"
                className="w-full py-3 rounded-full border-2 border-[#087B53] text-[#087B53] hover:bg-[#087B53] hover:text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all"
              >
                Découvrir Life-Reset SAP →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          6. LE FONDATEUR — MOUNIR BYAR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-22 bg-slate-50/70 dark:bg-[#0D1B2A]/40 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-sm mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 dark:border-white/15 shadow-xl">
                <Image
                  src="/images/mounir-byar-fondateur.jpg"
                  alt="Mounir BYAR — Fondateur de Briser les Frontières, Consultant TIH"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-[#0A1128]/90 backdrop-blur-md border border-white/15 text-white">
                  <div className="text-xs font-heading font-extrabold">Mounir BYAR</div>
                  <div className="text-[10.5px] font-mono text-[#34D399]">
                    Consultant TIH · RQTH à vie · SIREN 513 852 020
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
                LE FONDATEUR &amp; LA GENÈSE TERRAIN
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white">
                De 20 ans d&apos;ingénierie et 15 000 foyers audités à la souveraineté cognitive.
              </h2>

              <blockquote className="p-5 rounded-2xl bg-white dark:bg-[#0D1B2A] border-l-4 border-[#087B53] text-sm sm:text-base italic text-slate-800 dark:text-slate-200 shadow-xs">
                « La souveraineté cognitive, c&apos;est la capacité à reprendre le contrôle de son attention, de ses décisions et de son énergie mentale — pour soi, et pour son organisation. »
              </blockquote>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Fort de plus de 20 ans de pilotage d&apos;opérations complexes et de plus de <strong>15 000 diagnostics de terrain</strong> (DPE) ayant révélé la corrélation directe entre entropie matérielle et épuisement mental, Mounir BYAR a formalisé la méthode <strong>C.O.M.E.S.</strong> et le protocole <strong>Life-Reset</strong>.
              </p>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Son statut de <strong>Travailleur Indépendant Handicapé (TIH · RQTH à vie)</strong> permet aux entreprises d&apos;allier neuro-ergonomie de pointe et optimisation réglementaire OETH, tout en structurant la <strong>Kosmos Academy</strong> pour former un réseau national d&apos;Ingénieurs de la Souveraineté.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/a-propos"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-[#087B53] dark:bg-[#E2BA6E] dark:text-[#0A1128] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all"
                >
                  <span>Découvrir le parcours &amp; Kosmos Academy</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/audit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-slate-300 dark:border-white/20 hover:border-[#087B53] text-slate-800 dark:text-white text-xs font-heading font-bold uppercase tracking-wider transition-all"
                >
                  <span>Évaluer ma charge cognitive</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          7. PRISE DE RENDEZ-VOUS DIRECTE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-22">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              PREMIER ÉCHANGE OFFERT
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-slate-900 dark:text-white mt-1.5">
              Planifiez votre créneau avec Mounir BYAR
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Entreprise (B2B / OETH), Institution publique (B2G) ou Particulier (Life-Reset SAP) : choisissez votre créneau en 3 clics.
            </p>
          </div>
          <AgendaDoctolib />
        </div>
      </section>
    </div>
  );
}
