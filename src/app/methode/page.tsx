import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMES_PILLARS } from "@/data/comesPillarsData";

export const metadata: Metadata = {
  title: "Méthode opérationnelle C.O.M.E.S. — Clarifier, Organiser, Maîtriser, Énergiser, Stabiliser",
  description:
    "Découvrez en détail les 5 piliers de la méthode opérationnelle C.O.M.E.S. adossée aux référentiels Gollac, Karasek-Johnson & UWES. Données 2024–2026 vérifiées, graphiques et livrables DUERP sous 48 h.",
};

export default function MethodeHubPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      {/* EN-TÊTE HUB MÉTHODE C.O.M.E.S. */}
      <header className="border-b border-[var(--border)] bg-[#F8F7F4] dark:bg-[#0B192C]/60">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-8">
          <div className="space-y-4 max-w-4xl">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F5C45] dark:text-[#34D399]">
              INGÉNIERIE ORGANISATIONNELLE &amp; PRÉVENTION DES RPS · PME &amp; ETI
            </p>
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl leading-[1.06] tracking-tight text-[var(--text-primary)]">
              La méthode opérationnelle C.O.M.E.S. en 5 piliers mesurables.
            </h1>
            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-[66ch]">
              Adossée aux référentiels scientifiques reconnus (<strong>rapport Gollac, modèle Karasek-Johnson SUMER et engagement UWES</strong>) et pilotée par notre <strong>Grille Score 24</strong>, chaque étape transforme le diagnostic en actions concrètes intégrables au DUERP / PAPRIPACT sous 48 h.
            </p>
          </div>

          {/* Barre d'accès rapide aux 5 piliers */}
          <div className="flex flex-wrap gap-2">
            {COMES_PILLARS.map((p) => (
              <Link
                key={p.slug}
                href={`/methode/${p.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-white/5 border border-[var(--border)] hover:border-[#0F5C45] text-xs sm:text-sm font-heading font-bold text-[var(--text-primary)] transition-colors"
              >
                <span className="w-6 h-6 rounded-md bg-[#0B192C] text-[#E2BA6E] flex items-center justify-center text-xs">
                  {p.letter}
                </span>
                <span>{p.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </header>

      {/* LES 5 PILIERS EN CARTES ÉDITORIALES COMPLÈTES */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-8">
        {COMES_PILLARS.map((p, index) => (
          <article
            key={p.slug}
            className="rounded-2xl bg-white dark:bg-[#0F1F35] border border-[var(--border)] overflow-hidden shadow-sm hover:border-[#0F5C45] transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div
                className={`lg:col-span-5 relative min-h-[240px] ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={p.heroImage}
                  alt={p.heroImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B192C]/90 text-white text-xs font-mono font-bold backdrop-blur-sm">
                  <span className="text-[#E2BA6E]">{p.order}</span>
                  <span>·</span>
                  <span>PILIER {p.letter}</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#E2BA6E] font-heading font-black text-lg flex items-center justify-center shrink-0">
                      {p.letter}
                    </div>
                    <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] tracking-tight">
                      {p.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {p.heroLead}
                  </p>

                  {/* 2 chiffres vérifiés clés */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {p.kpis.slice(0, 2).map((k) => (
                      <div
                        key={k.label}
                        className="p-3.5 rounded-xl bg-[#F8F7F4] dark:bg-white/[0.03] border border-[var(--border)]"
                      >
                        <div className="font-heading font-black text-xl text-[#0B192C] dark:text-[#E2BA6E] tabular-nums">
                          {k.value}
                        </div>
                        <p className="text-xs text-[var(--text-primary)] font-medium mt-0.5 leading-snug">
                          {k.label}
                        </p>
                        <p className="text-[10px] font-mono text-slate-500 mt-1">
                          {k.source}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    Graphique 2024–2026 · Protocole 3 étapes · Cas PME
                  </span>
                  <Link
                    href={`/methode/${p.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B192C] hover:bg-[#0F5C45] dark:bg-white dark:text-[#0B192C] text-white text-xs font-heading font-bold transition-colors"
                  >
                    <span>Explorer la page {p.title}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* CTA FINAL SOBRE */}
      <section className="max-w-[1160px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[62ch]">
            <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#E2BA6E]">
              LIVRABLE DIRECTION &amp; CSE SOUS 48 H · ÉLIGIBLE OETH −30 % HT
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Identifiez quel pilier C.O.M.E.S. est prioritaire dans votre PME.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Un échange de cadrage gratuit de 15 minutes permet de définir le périmètre de votre diagnostic pilote (½ à 1 jour, 5 à 10 personnes ou unité complète).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#0F5C45] hover:bg-[#0B4937] text-white text-xs sm:text-sm font-heading font-bold transition-colors"
            >
              Échange de cadrage gratuit (15 min)
            </Link>
            <Link
              href="/observatoire"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-heading font-semibold transition-colors"
            >
              Voir l&apos;Observatoire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
