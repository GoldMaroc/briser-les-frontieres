import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions Légales & Conditions d'Intervention",
  description:
    "Mentions légales de Briser les Frontières (Mounir Byar, SIREN 513 852 020, Reims), hébergement, propriété intellectuelle (Méthode propriétaire C.O.M.E.S.) et cadre non clinique des interventions en entreprise.",
};

export default function ConditionsGenerales() {
  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0B192C] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-[820px] mx-auto space-y-12 text-[15px] leading-[1.7] text-[#475569]">
        <header className="space-y-3 border-b border-[#E5E2DC] pb-8">
          <p className="text-[12px] font-heading font-semibold uppercase tracking-[0.18em] text-[#B88A65]">
            CADRE JURIDIQUE &amp; RÉGLEMENTAIRE
          </p>
          <h1 className="font-heading font-bold text-[30px] sm:text-[38px] leading-[1.15] text-[#0B192C]">
            Mentions Légales &amp; Conditions d&apos;Intervention
          </h1>
        </header>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            1. Éditeur du site
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-[#0B192C]">Enseigne :</strong> Briser les Frontières — Mounir Byar
            </li>
            <li>
              <strong className="text-[#0B192C]">Forme juridique :</strong> Entrepreneur individuel
            </li>
            <li>
              <strong className="text-[#0B192C]">SIREN :</strong> 513 852 020
            </li>
            <li>
              <strong className="text-[#0B192C]">Siège social :</strong> 1 Rue Charles Marq, 51100 Reims, France
            </li>
            <li>
              <strong className="text-[#0B192C]">Directeur de la publication :</strong> Mounir Byar
            </li>
            <li>
              <strong className="text-[#0B192C]">Téléphone :</strong>{" "}
              <a href="tel:+33615177702" className="text-[#0B192C] font-medium hover:underline">
                06 15 17 77 02
              </a>
            </li>
            <li>
              <strong className="text-[#0B192C]">E-mail :</strong>{" "}
              <a
                href="mailto:contact@briserlesfrontieres.fr"
                className="text-[#0B192C] font-medium hover:underline"
              >
                contact@briserlesfrontieres.fr
              </a>
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            2. Hébergement
          </h2>
          <p>
            Le site <strong className="text-[#0B192C]">briserlesfrontieres.fr</strong> est hébergé par{" "}
            <strong className="text-[#0B192C]">Vercel Inc.</strong>, 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (infrastructure cloud sécurisée HTTPS).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            3. Propriété intellectuelle
          </h2>
          <p>
            L&apos;ensemble des contenus rédactionnels, structures méthodologiques, grilles d&apos;évaluation (dont la{" "}
            <strong className="text-[#0B192C]">Grille Score 24</strong>) et la méthode propriétaire{" "}
            <strong className="text-[#0B192C]">Méthode propriétaire C.O.M.E.S.</strong> sont la propriété exclusive de Mounir Byar / Briser les Frontières. Toute reproduction, représentation ou exploitation sans autorisation écrite préalable est interdite.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            4. Nature des prestations &amp; cadre non clinique
          </h2>
          <p>
            Les interventions réalisées par Briser les Frontières relèvent exclusivement du conseil en organisation opérationnelle, de l&apos;amélioration des conditions de travail et de la prévention primaire des risques psychosociaux (articles L4121-1 à L4121-3 du Code du travail — intégration DUERP). Elles ne constituent en aucun cas un acte médical, psychologique, clinique ou thérapeutique.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            5. Devis, Intervention Pilote &amp; enjeux OETH
          </h2>
          <p>
            Chaque Intervention Pilote ou mission C.O.M.E.S. fait l&apos;objet d&apos;un devis écrit préalable précisant le périmètre, la durée et les livrables. L&apos;Intervention Pilote est facturée sur devis et son montant est intégralement déduit (100 %) si l&apos;entreprise décide de poursuivre avec un déploiement C.O.M.E.S. Le cadrage tient compte des enjeux réglementaires OETH / DOETH (articles L5212-2 et D5212-22 du Code du travail) auxquels les entreprises assujetties peuvent prétendre selon leur situation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-bold text-[20px] text-[#0B192C]">
            6. Données personnelles
          </h2>
          <p>
            Pour connaître les modalités de traitement de vos données personnelles et exercer vos droits conformément au RGPD, consultez la{" "}
            <Link
              href="/politique-confidentialite"
              className="text-[#0B192C] font-semibold underline decoration-[#B88A65] underline-offset-4"
            >
              Politique de confidentialité
            </Link>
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
