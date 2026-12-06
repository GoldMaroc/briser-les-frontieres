import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Politique de confidentialité (RGPD)",
  description:
    "Politique de protection des données personnelles de Briser les Frontières (Mounir Byar, Reims) : formulaire B2B, anonymisation Grille Score 24, hébergement Vercel Inc. (DPF & CCT).",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-[820px] mx-auto space-y-10">
        <div className="border-b border-[var(--border)] pb-8">
          <p className="text-[11px] font-mono font-bold tracking-[0.18em] uppercase text-[#087B53] dark:text-[#E2BA6E] mb-3">
            Protection des données · RGPD
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Politique de confidentialité
          </h1>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Conforme au Règlement (UE) 2016/679 (RGPD) et à la loi Informatique et Libertés.
          </p>
        </div>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            1. Responsable du traitement
          </h2>
          <p>
            Le responsable du traitement est{" "}
            <strong className="text-[var(--text-primary)]">{SITE_CONFIG.founder} — {SITE_CONFIG.brand}</strong> (SIREN {SITE_CONFIG.siren}), {SITE_CONFIG.address}, France. Contact :{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[var(--text-primary)]">
              {SITE_CONFIG.email}
            </a>.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            2. Données collectées et finalités
          </h2>
          <p>
            Les données recueillies via le formulaire de contact et la prise de rendez-vous (nom, prénom, fonction, entreprise, email professionnel, téléphone, message) sont utilisées exclusivement pour organiser votre échange de cadrage gratuit de 15 minutes et préparer un éventuel devis.
          </p>
          <p>
            Lors d&apos;une Intervention Pilote ou d&apos;un accompagnement C.O.M.E.S., les échanges individuels restent strictement confidentiels : la direction reçoit exclusivement des{" "}
            <strong className="text-[var(--text-primary)]">constats collectifs anonymisés</strong> issus de la Grille Score 24. Aucune donnée personnelle n&apos;est vendue ou cédée à des tiers commerciaux.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            3. Hébergement &amp; transferts hors UE
          </h2>
          <p>
            L&apos;infrastructure web est hébergée par <strong className="text-[var(--text-primary)]">Vercel Inc.</strong> (États-Unis). Les transferts de données techniques associés sont encadrés par le{" "}
            <strong className="text-[var(--text-primary)]">EU-US Data Privacy Framework (DPF)</strong> et les{" "}
            <strong className="text-[var(--text-primary)]">Clauses Contractuelles Types (CCT)</strong> de la Commission européenne.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--text-secondary)] leading-relaxed">
          <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
            4. Durée de conservation &amp; exercice de vos droits
          </h2>
          <p>
            Les demandes de contact B2B sont conservées au maximum 3 ans après le dernier échange. Les pièces contractuelles et comptables sont conservées conformément aux délais légaux en vigueur (10 ans).
          </p>
          <p>
            Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition en écrivant à{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline text-[var(--text-primary)]">
              {SITE_CONFIG.email}
            </a>, ainsi que du droit d&apos;introduire une réclamation auprès de la CNIL (https://www.cnil.fr).
          </p>
        </section>

        <div className="pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 text-sm">
          <Link href="/" className="font-semibold text-[#087B53] dark:text-[#34D399] hover:underline">
            ← Retour à l&apos;accueil
          </Link>
          <Link href="/conditions-generales" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline">
            Mentions légales &amp; CGV →
          </Link>
        </div>
      </div>
    </div>
  );
}
