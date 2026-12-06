import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de Confidentialité (RGPD)",
  description:
    "Politique de protection des données personnelles (RGPD) de Briser les Frontières — Mounir Byar (SIREN 513 852 020, Reims).",
};

export default function PolitiqueConfidentialite() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0B192C] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-[820px] mx-auto space-y-12 text-[15px] leading-[1.7] text-[#475569]">
        <header className="space-y-3 border-b border-[#E5E2DC] pb-8">
          <p className="text-[12px] font-heading font-semibold uppercase tracking-[0.18em] text-[#B88A65]">
            CONFORMITÉ RGPD · SECRET PROFESSIONNEL
          </p>
          <h1 className="font-heading font-bold text-[30px] sm:text-[38px] leading-[1.15] text-[#0B192C]">
            Politique de Confidentialité
          </h1>
        </header>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            1. Responsable du traitement
          </h2>
          <p>
            Briser les Frontières (Mounir Byar, SIREN 513 852 020, 1 Rue Charles Marq, 51100 Reims) traite les données personnelles collectées via ce site dans le strict respect du Règlement Général sur la Protection des Données (RGPD — UE 2016/679) et de la loi Informatique et Libertés. Aucune donnée n&apos;est vendue, louée ou cédée à des tiers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            2. Finalités et minimisation des données
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#0B192C]">Prise de contact &amp; demande d&apos;Intervention Pilote :</strong> nom, entreprise, effectif indicatif, téléphone ou e-mail et message, utilisés uniquement pour répondre à votre demande et organiser un échange.
            </li>
            <li>
              <strong className="text-[#0B192C]">Diagnostics terrain (Grille Score 24) :</strong> les observations et réponses individuelles recueillies lors d&apos;une intervention en entreprise sont strictement anonymisées avant toute restitution agrégée à la direction.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            3. Durée de conservation et exercice de vos droits
          </h2>
          <p>
            Les données issues du formulaire de contact sont conservées au maximum 3 ans après le dernier échange (hors obligations légales de conservation comptable en cas de prestation facturée). Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;opposition et d&apos;effacement en écrivant à{" "}
            <a
              href="mailto:contact@briserlesfrontieres.fr"
              className="text-[#0B192C] font-semibold underline decoration-[#B88A65] underline-offset-4"
            >
              contact@briserlesfrontieres.fr
            </a>
            .
          </p>
        </section>

        <div className="pt-6 border-t border-[#E5E2DC]">
          <Link
            href="/"
            className="text-[14px] font-heading font-semibold text-[#0B192C] hover:text-[#B88A65] transition-colors"
          >
            ← Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </main>
  );
}
