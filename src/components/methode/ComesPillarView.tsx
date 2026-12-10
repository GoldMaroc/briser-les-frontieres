import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  COMES_PILLARS,
  getAdjacentPillars,
  type ComesPillarData,
} from "@/data/comesPillarsData";
import ComesPillarChart from "@/components/methode/ComesPillarChart";

const TONE_HEX: Record<string, string> = {
  navy: "#0B192C",
  emerald: "#0F5C45",
  copper: "#B88A65",
  brick: "#D94826",
};

interface ComesPillarViewProps {
  pillar: ComesPillarData;
}

export default function ComesPillarView({ pillar }: ComesPillarViewProps) {
  const { prev, next } = getAdjacentPillars(pillar.slug);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      {/* BARRE DE NAVIGATION INTER-PILIERS C.O.M.E.S. */}
      <div className="border-b border-[var(--border)] bg-[#F8F7F4] dark:bg-[#0B192C]/80">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/methode" className="hover:text-[var(--text-primary)] transition-colors">
              Méthode C.O.M.E.S.
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[var(--text-primary)]">
              {pillar.letter} · {pillar.title}
            </span>
          </div>

          <nav
            aria-label="Navigation des 5 piliers C.O.M.E.S."
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
          >
            {COMES_PILLARS.map((item) => {
              const active = item.slug === pillar.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/methode/${item.slug}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-heading font-bold transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#0B192C] text-[#E2BA6E] dark:bg-white dark:text-[#0B192C]"
                      : "bg-white dark:bg-white/5 border border-[var(--border)] text-[var(--text-secondary)] hover:border-[#0F5C45] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.letter}</span>
                  <span className="hidden sm:inline">· {item.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* HERO ÉDITORIAL SPLIT (TEXTE + PHOTO HAUTE RÉSOLUTION) */}
      <header className="border-b border-[var(--border)] bg-[var(--bg)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#E2BA6E] font-heading font-black text-xl flex items-center justify-center shrink-0">
                  {pillar.letter}
                </div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F5C45] dark:text-[#34D399]">
                  {pillar.heroEyebrow}
                </p>
              </div>

              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-[var(--text-primary)]">
                {pillar.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[60ch]">
                {pillar.heroLead}
              </p>

              {/* Axes Gollac rattachés */}
              <div className="flex flex-wrap gap-2 pt-1">
                {pillar.gollacAxes.map((ax) => (
                  <span
                    key={ax}
                    className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#F8F7F4] dark:bg-white/5 border border-[var(--border)] text-[var(--text-secondary)]"
                  >
                    {ax}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#0B192C] hover:bg-[#0F5C45] dark:bg-white dark:text-[#0B192C] dark:hover:bg-slate-200 text-white text-xs sm:text-sm font-heading font-bold tracking-wide transition-colors"
                >
                  Échange de cadrage gratuit (15 min)
                </Link>
                <Link
                  href="/observatoire"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-[var(--border)] hover:border-[#0B192C] text-[var(--text-primary)] text-xs sm:text-sm font-heading font-semibold transition-colors"
                >
                  Voir tout l&apos;Observatoire →
                </Link>
              </div>
            </div>

            {/* Photo éditoriale principale */}
            <figure className="lg:col-span-5 space-y-2.5">
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-[var(--border)] shadow-sm bg-[#0B192C]">
                <Image
                  src={pillar.heroImage}
                  alt={pillar.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <figcaption className="text-xs text-[var(--text-secondary)] leading-snug">
                {pillar.heroImageCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </header>

      {/* BANDEAU 4 CHIFFRES VÉRIFIÉS 2024–2026 */}
      <section className="bg-[#F8F7F4] dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border)] bg-white dark:bg-[#0F1F35]">
            {pillar.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className="p-6 border-r border-b border-[var(--border)] flex flex-col justify-between space-y-3"
              >
                <div
                  className="font-heading font-black text-3xl sm:text-4xl tracking-tighter tabular-nums leading-none"
                  style={{ color: TONE_HEX[kpi.tone] }}
                >
                  {kpi.value}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-heading font-bold text-[var(--text-primary)] leading-snug">
                    {kpi.label}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-snug">
                    {kpi.sublabel}
                  </p>
                </div>
                <p className="text-[10.5px] font-mono text-slate-500 pt-2 border-t border-[var(--border)]">
                  {kpi.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1 : GRAPHIQUE INTERACTIF + ANCRAGE SCIENTIFIQUE & JURIDIQUE */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10 border-b border-[var(--border)]">
        <div className="space-y-2 max-w-[68ch]">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#B88A65]">
            01 · PREUVES CHIFFRÉES &amp; FONDEMENTS
          </p>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Données vérifiées et cadre scientifique du pilier « {pillar.title} »
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {pillar.score24Weight}. Chaque action recommandée s&apos;appuie sur des données publiques vérifiées et sur le Code du travail.
          </p>
        </div>

        <ComesPillarChart
          slug={pillar.slug}
          title={pillar.chartTitle}
          subtitle={pillar.chartSubtitle}
          source={pillar.chartSource}
        />

        {/* Bloc scientifique + Articles Code du travail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.02] border border-[var(--border)] space-y-3">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0F5C45] dark:text-[#34D399]">
              Ancrage scientifique
            </p>
            <h3 className="font-heading font-bold text-lg text-[var(--text-primary)]">
              {pillar.scientificAnchor.researchers}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {pillar.scientificAnchor.summary}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillar.scientificAnchor.legalRefs.map((ref) => (
              <div
                key={ref.code}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] space-y-2"
              >
                <span className="inline-block px-2.5 py-1 rounded bg-[#0B192C] text-[#E2BA6E] font-mono text-[11px] font-bold">
                  {ref.code}
                </span>
                <h4 className="font-heading font-bold text-sm text-[var(--text-primary)]">
                  {ref.title}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {ref.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 : SIGNAUX D'ALERTE TERRAIN (CODIR / DRH / CSE) */}
      <section className="bg-[#F8F7F4] dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10">
          <div className="space-y-2 max-w-[66ch]">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#D94826]">
              02 · SIGNAUX D&apos;ALERTE EN ENTREPRISE
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
              Comment repérer qu&apos;il faut agir sur le pilier « {pillar.title} » ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {pillar.warningSignals.map((sig, idx) => (
              <div
                key={sig.title}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#D94826]/10 text-[#D94826] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading font-bold text-base text-[var(--text-primary)]">
                    {sig.title}
                  </h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {sig.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 : PROTOCOLE D'INTERVENTION TERRAIN + PHOTO SECONDAIRE / LIVRABLE */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12 border-b border-[var(--border)]">
        <div className="space-y-2 max-w-[66ch]">
          <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F5C45] dark:text-[#34D399]">
            03 · PROTOCOLE OPÉRATIONNEL SUR SITE &amp; EN TÉLÉTRAVAIL
          </p>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
            Déploiement concret en 3 étapes mesurables
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 3 étapes */}
          <div className="lg:col-span-7 space-y-4">
            {pillar.protocolSteps.map((st) => (
              <div
                key={st.num}
                className="p-6 rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#0B192C] text-[#E2BA6E] font-mono text-xs font-bold">
                      ÉTAPE {st.num}
                    </span>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-primary)]">
                      {st.title}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0F5C45] dark:text-[#34D399]">
                    {st.duration}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {st.description}
                </p>
                <div className="pt-2 border-t border-[var(--border)] text-xs text-[var(--text-primary)]">
                  <strong className="text-[#0F5C45] dark:text-[#34D399]">Livrable étape :</strong>{" "}
                  {st.output}
                </div>
              </div>
            ))}
          </div>

          {/* Photo secondaire / Extrait livrable + Liste livrables 48h */}
          <div className="lg:col-span-5 space-y-6">
            <figure className="space-y-2.5">
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-white shadow-sm">
                <Image
                  src={pillar.secondaryImage}
                  alt={pillar.secondaryImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className={
                    pillar.secondaryImage.includes("livrable")
                      ? "object-contain bg-white p-2"
                      : "object-cover"
                  }
                />
              </div>
              <figcaption className="text-xs text-[var(--text-secondary)] leading-snug">
                {pillar.secondaryImageCaption}
              </figcaption>
            </figure>

            <div className="p-6 rounded-2xl bg-[#F8F7F4] dark:bg-white/[0.02] border border-[var(--border)] space-y-3">
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#0F5C45] dark:text-[#34D399]">
                Ce que vous recevez sous 48 h
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                {pillar.deliverables48h.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <span className="text-[#0F5C45] dark:text-[#34D399] font-bold mt-0.5">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 : ÉTUDE DE CAS ANONYMISÉE PME + FAQ */}
      <section className="bg-[#F8F7F4] dark:bg-white/[0.02] border-b border-[var(--border)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-12">
          {/* Cas terrain */}
          <div className="rounded-2xl bg-[#0B192C] text-white p-7 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#E2BA6E]">
                  04 · CAS TERRAIN ANONYMISÉ (MODÈLE PME)
                </p>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mt-1">
                  {pillar.caseStudy.context}
                </h2>
              </div>
              <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/10 text-slate-200">
                Pilier {pillar.letter} · {pillar.title}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Situation initiale (T0)
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed mt-1">
                    {pillar.caseStudy.before}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    Actions déployées
                  </p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-200">
                    {pillar.caseStudy.actions.map((ac) => (
                      <li key={ac} className="flex items-start gap-2.5">
                        <span className="text-[#E2BA6E] font-bold">→</span>
                        <span>{ac}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-3">
                {pillar.caseStudy.afterMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-white/[0.06] border border-white/10 flex flex-col justify-center"
                  >
                    <span className="text-xs text-slate-300">{m.label}</span>
                    <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#34D399] mt-0.5">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ + Délimitation déontologique */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-heading font-extrabold text-xl text-[var(--text-primary)]">
                Questions fréquentes (Direction, DRH &amp; CSE)
              </h3>
              {pillar.faqs.map((f) => (
                <div
                  key={f.q}
                  className="p-5 rounded-xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] space-y-2"
                >
                  <h4 className="font-heading font-bold text-sm sm:text-base text-[var(--text-primary)]">
                    {f.q}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] space-y-3">
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#B88A65]">
                  Délimitation déontologique &amp; OETH
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong>Briser les Frontières</strong> (code APE 70.22Z) intervient exclusivement en ingénierie organisationnelle et prévention primaire des RPS : démarche strictement non clinique (ni médecin, ni psychologue, ni IPRP enregistré DREETS). L&apos;employeur conserve la responsabilité légale de son DUERP/PAPRIPACT (art. L. 4121-1).
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pt-2 border-t border-[var(--border)]">
                  <strong>Éligibilité OETH (−30 % HT) :</strong> au titre de l&apos;article D. 5212-22 du Code du travail, les entreprises de 20 salariés et plus reçoivent systématiquement la facture ventilée et l&apos;attestation annuelle exploitable en DSN d&apos;avril.
                </p>
                <Link
                  href="/oeth#simulateur"
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#0F5C45] dark:text-[#34D399] hover:underline pt-1"
                >
                  Simuler ma déduction OETH →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NAVIGATION PILIER PRÉCÉDENT / SUIVANT + CTA FINAL */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {prev ? (
            <Link
              href={`/methode/${prev.slug}`}
              className="group p-5 rounded-2xl border border-[var(--border)] bg-white dark:bg-[#0F1F35] hover:border-[#0F5C45] transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-mono uppercase text-[var(--text-secondary)]">
                  ← Pilier précédent
                </p>
                <p className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#0F5C45] mt-0.5">
                  {prev.letter} · {prev.title}
                </p>
              </div>
              <span className="w-9 h-9 rounded-lg bg-[#F8F7F4] dark:bg-white/10 font-heading font-extrabold text-sm flex items-center justify-center">
                {prev.letter}
              </span>
            </Link>
          ) : (
            <Link
              href="/methode"
              className="group p-5 rounded-2xl border border-[var(--border)] bg-white dark:bg-[#0F1F35] hover:border-[#0F5C45] transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-mono uppercase text-[var(--text-secondary)]">
                  ← Vue d&apos;ensemble
                </p>
                <p className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#0F5C45] mt-0.5">
                  Toute la méthode C.O.M.E.S.
                </p>
              </div>
            </Link>
          )}

          {next ? (
            <Link
              href={`/methode/${next.slug}`}
              className="group p-5 rounded-2xl border border-[var(--border)] bg-white dark:bg-[#0F1F35] hover:border-[#0F5C45] transition-colors flex items-center justify-between gap-4 sm:text-right sm:flex-row-reverse"
            >
              <div>
                <p className="text-[11px] font-mono uppercase text-[var(--text-secondary)]">
                  Pilier suivant →
                </p>
                <p className="font-heading font-bold text-base text-[var(--text-primary)] group-hover:text-[#0F5C45] mt-0.5">
                  {next.letter} · {next.title}
                </p>
              </div>
              <span className="w-9 h-9 rounded-lg bg-[#0B192C] text-[#E2BA6E] font-heading font-extrabold text-sm flex items-center justify-center">
                {next.letter}
              </span>
            </Link>
          ) : (
            <Link
              href="/#contact"
              className="group p-5 rounded-2xl bg-[#0F5C45] hover:bg-[#0B4937] text-white transition-colors flex items-center justify-between gap-4"
            >
              <div>
                <p className="text-[11px] font-mono uppercase text-emerald-200">
                  Passer à l&apos;action →
                </p>
                <p className="font-heading font-bold text-base text-white mt-0.5">
                  Planifier votre échange de cadrage gratuit (15 min)
                </p>
              </div>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
