import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité (RGPD) — Briser les Frontières",
  description:
    "Politique de protection des données personnelles et conformité RGPD de Briser les Frontières (Mounir BYAR, SIREN 513 852 020).",
};

export default function PolitiqueConfidentialite() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-4xl mx-auto space-y-10 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div className="space-y-3 border-b border-[var(--border)] pb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#087B53] dark:text-[#34D399] font-bold">
            CONFORMITÉ RGPD · SECRET PROFESSIONNEL
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            Politique de Confidentialité
          </h1>
        </div>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            1. Engagement de Secret Professionnel
          </h2>
          <p>
            Briser les Frontières (Mounir BYAR, SIREN 513 852 020, 1 Rue Charles Marq, 51100 Reims) traite l&apos;ensemble des données personnelles collectées dans le strict respect du Règlement Général sur la Protection des Données (RGPD — UE 2016/679). Aucune information privée, organisationnelle, financière ou de santé n&apos;est vendue, cédée ou divulguée à des tiers.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            2. Finalité &amp; Minimisation des Données
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Demandes de devis B2B / B2G &amp; Rendez-vous :</strong> nom, fonction, organisation, coordonnées de contact et éléments de cadrage de la mission.</li>
            <li><strong>Rapports collectifs DRH :</strong> l&apos;ensemble des questionnaires individuels C.O.M.E.S. sont strictement anonymisés avant toute restitution agrégée à la direction.</li>
            <li><strong>Clients Particuliers (Protocole Life-Reset) :</strong> les informations nécessaires à l&apos;audit initial et au suivi des 8 piliers Life-Reset sont isolées, confidentielles et protégées.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
            3. Vos Droits (Accès, Rectification, Effacement)
          </h2>
          <p>
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, de portabilité et d&apos;effacement définitif de vos données dès la fin de notre collaboration (hors obligations légales de conservation comptable). Pour exercer vos droits, écrivez à{" "}
            <a href="mailto:contact@briserlesfrontieres.fr" className="font-bold text-[#087B53] dark:text-[#34D399] underline">
              contact@briserlesfrontieres.fr
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
