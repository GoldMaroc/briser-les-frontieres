import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, OETH_ELIGIBILITY_STATEMENT } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Mentions légales & Conditions générales B2B",
  description:
    "Mentions légales de Briser les Frontières (Mounir Byar, SIREN 513 852 020, Reims), hébergement Vercel Inc., Méthode propriétaire C.O.M.E.S. et conditions B2B.",
};

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-[820px] mx-auto space-y-10">
        <div className="border-b border-[var(--border)] pb-8">
          <p className="text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-[#087B53] dark:text-[#E2BA6E] mb-3">
            Cadre réglementaire &amp; LCEN
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Mentions légales &amp; Conditions générales
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique (LCEN).
          </p>
        </div>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            1. Éditeur du site
          </h2>
          <p>
            Le site <strong className="text-[var(--text-primary)]">{SITE_CONFIG.url}</strong> est édité par{" "}
            <strong className="text-[var(--text-primary)]">{SITE_CONFIG.founder}</strong>, fondateur et dirigeant de{" "}
            <strong className="text-[var(--text-primary)]">{SITE_CONFIG.brand}</strong>.
          </p>
          <ul className="space-y-1.5 pl-4 list-disc">
            <li><strong className="text-[var(--text-primary)]">SIREN :</strong> {SITE_CONFIG.siren}</li>
            <li><strong className="text-[var(--text-primary)]">Adresse professionnelle :</strong> {SITE_CONFIG.address}, France</li>
            <li><strong className="text-[var(--text-primary)]">Directeur de la publication :</strong> {SITE_CONFIG.founder}</li>
            <li><strong className="text-[var(--text-primary)]">Téléphone :</strong> {SITE_CONFIG.phoneDisplay}</li>
            <li><strong className="text-[var(--text-primary)]">Courriel :</strong> {SITE_CONFIG.email}</li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            2. Hébergement &amp; localisation des données
          </h2>
          <p>
            Le site est hébergé par <strong className="text-[var(--text-primary)]">Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (site : https://vercel.com).
          </p>
          <p>
            Les transferts de données techniques hors Union européenne sont encadrés par l&apos;adhésion de l&apos;hébergeur au{" "}
            <strong className="text-[var(--text-primary)]">EU-US Data Privacy Framework (DPF)</strong> et par les{" "}
            <strong className="text-[var(--text-primary)]">Clauses Contractuelles Types (CCT)</strong> adoptées par la Commission européenne, conformément aux articles 44 et suivants du RGPD.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            3. Propriété intellectuelle
          </h2>
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes, structure, méthodologies, livrables, outil{" "}
            <strong className="text-[var(--text-primary)]">Grille Score 24</strong> et{" "}
            <strong className="text-[var(--text-primary)]">Méthode propriétaire C.O.M.E.S.</strong>) relève de la propriété exclusive de {SITE_CONFIG.founder} / {SITE_CONFIG.brand}. Toute reproduction, représentation ou exploitation sans autorisation écrite préalable est interdite.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            4. Nature des prestations &amp; cadre non clinique
          </h2>
          <p>
            Les prestations de {SITE_CONFIG.brand} relèvent exclusivement du conseil en organisation du travail, de l&apos;ergonomie opérationnelle, de l&apos;hygiène numérique et de la prévention organisationnelle des risques psychosociaux (articles L4121-1 à L4121-3 et L1222-9 du Code du travail).
          </p>
          <p>
            Elles ne constituent en aucun cas un acte médical, psychologique, psychiatrique ou paramédical, et ne se substituent pas à la médecine du travail ni à un suivi de santé individuel.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            5. Conditions commerciales B2B &amp; Éligibilité OETH
          </h2>
          <p>
            Tout engagement débute par un <strong className="text-[var(--text-primary)]">échange de cadrage gratuit de 15 minutes</strong> (sans engagement). L&apos;Intervention Pilote sur site, les interventions télétravail au domicile des salariés (art. L1222-9), l&apos;accompagnement &amp; ancrage 1 à 3 mois ainsi que les autres cadres d&apos;intervention sur demande (ateliers insertion, accompagnement individuel hors SAP) font l&apos;objet d&apos;un devis écrit préalable précisant le périmètre, la durée, les livrables et les conditions financières.
          </p>
          <p>{OETH_ELIGIBILITY_STATEMENT}</p>
        </section>

        <div className="pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link href="/" className="font-semibold text-[#087B53] dark:text-[#34D399] hover:underline">
            ← Retour à l&apos;accueil
          </Link>
          <Link href="/politique-confidentialite" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline">
            Politique de confidentialité (RGPD) →
          </Link>
        </div>
      </div>
    </div>
  );
}
