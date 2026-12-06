import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales & Conditions Générales — Briser les Frontières",
  description:
    "Mentions légales, SIREN 513 852 020, propriété intellectuelle INPI C.O.M.E.S.® et conditions générales de prestation.",
};

export default function ConditionsGenerales() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-10 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div className="space-y-3 border-b border-[var(--border)] pb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#087B53] dark:text-[#34D399] font-bold">
            CADRE JURIDIQUE &amp; RÉGLEMENTAIRE
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Mentions Légales &amp; Conditions Générales
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            1. Éditeur &amp; Identité Légale
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Enseigne / Raison sociale :</strong> BRISER LES FRONTIÈRES — Mounir BYAR</li>
            <li><strong>Forme juridique :</strong> Entrepreneur individuel (Micro-entreprise)</li>
            <li><strong>SIREN :</strong> 513 852 020</li>
            <li><strong>Siège social :</strong> 1 Rue Charles Marq, 51100 Reims, France</li>
            <li><strong>Téléphone :</strong> 06 15 17 77 02</li>
            <li><strong>Email :</strong> contact@briserlesfrontieres.fr</li>
            <li><strong>Activité :</strong> Conseil en ingénierie cognitive, neuro-ergonomie, prévention des RPS et accompagnement organisationnel (Méthode C.O.M.E.S.® déposée INPI).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            2. Propriété Intellectuelle (INPI)
          </h2>
          <p>
            L&apos;ensemble des contenus, grilles de diagnostic, protocoles opérationnels, Standard Operating Procedures (SOP), la méthodologie propriétaire <strong>C.O.M.E.S.</strong> (déposée à l&apos;INPI) et le Protocole <strong>Life-Reset</strong> sont la propriété exclusive de Mounir BYAR / Briser les Frontières. Toute reproduction ou utilisation commerciale sans autorisation écrite préalable est strictement interdite.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            3. Prestations B2B / OETH &amp; Sécurité URSSAF
          </h2>
          <p>
            Les missions réalisées pour les entreprises tiennent compte des enjeux réglementaires liés à l&apos;OETH (et des dispositifs de déduction auxquels les entreprises peuvent prétendre selon leur situation). Les interventions ergonomiques au domicile des télétravailleurs s&apos;inscrivent dans le cadre légal de l&apos;Article L1222-9 du Code du travail ou du CESU préfinancé.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            4. Audit Initial Payant &amp; Prestations Particuliers (Protocole Life-Reset)
          </h2>
          <p>
            Tout accompagnement (B2B, B2G ou Particulier) débute par un audit initial payant (60 € pour un Audit d&apos;Immersion individuel de 60 minutes, ou chiffrage sur devis pour les organisations). Le montant de cet audit est <strong>intégralement déduit (100 %)</strong> de votre facture si la démarche se poursuit avec la méthode C.O.M.E.S. Les interventions auprès des particuliers dans le cadre du Protocole Life-Reset font l&apos;objet d&apos;une facturation directe transparente (hors dispositif Services à la Personne, l&apos;habilitation SAP n&apos;étant pas activée à ce jour).
          </p>
        </section>
      </div>
    </div>
  );
}
