import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Services Institutions Publiques (B2G) — Levée des Freins Cognitifs à l'Emploi",
  description:
    "Dispositifs B2G pour France Travail, Missions Locales, Conseils Départementaux, Cap Emploi et MDPH. Levée des freins périphériques et surcharge cognitive par cohortes Niveau 1.",
};

const PARTNERS = [
  { name: "France Travail", desc: "Remobilisation et levée des freins cognitifs des demandeurs d'emploi." },
  { name: "Conseils Départementaux", desc: "Accompagnement par cohortes des allocataires du RSA." },
  { name: "Missions Locales", desc: "Parcours C.O.M.E.S. adaptés aux jeunes 16-25 ans (NEETs)." },
  { name: "Cap Emploi & MDPH", desc: "Aménagements cognitifs et accompagnement des publics RQTH." },
  { name: "AGEFIPH & Régions", desc: "Appels à projets inclusion, FSE+ et sécurisation de parcours." },
  { name: "Agents & Conseillers", desc: "Prévention de l'épuisement professionnel des équipes de terrain." },
];

export default function ServicesB2GPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] pb-24">
      
      {/* HERO B2G PLEINE LARGEUR PHOTO */}
      <section className="relative w-full min-h-[440px] flex items-end overflow-hidden bg-[#050914] text-white border-b border-white/10">
        <Image
          src="/images/blf-hero-studio.jpg"
          alt="Services Institutions Publiques B2G — Briser les Frontières"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#050914]/55 to-transparent" />
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 py-14 sm:py-18 space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-600/90 text-white text-[11px] font-mono font-bold uppercase tracking-wider">
            Secteur Public B2G · France Travail, RSA &amp; Missions Locales
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.015em] max-w-4xl leading-[1.08]">
            Lever le{" "}
            <span className="text-[#34D399] inline-block pr-1.5">verrou cognitif</span>{" "}
            avant l&apos;emploi.
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            35 % des demandeurs d&apos;emploi bloqués par des freins périphériques · Cohortes Niveau 1 (800 – 1 500 € HT/pers.).
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/rendez-vous"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#050914] text-xs font-heading font-bold uppercase tracking-wider shadow-md"
            >
              <span>Proposer un partenariat / AAP</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/methode"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              <span>Méthode C.O.M.E.S.</span>
            </Link>
          </div>
        </div>
      </section>

      {/* DISPOSITIF COHORTES NIVEAU 1 */}
      <section className="py-16 border-b border-[var(--border)]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              INTERVENTION COUP DE POING — NIVEAU 1
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              Rompre le « tunnel cognitif » par les piliers Clarifier &amp; Organiser
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Sous précarité et accumulation de dossiers non résolus (Effet Zeigarnik), le cerveau entre en mode survie et perd sa capacité de projection. Notre intervention d&apos;amorçage assainit d&apos;abord l&apos;administratif, l&apos;environnement quotidien et les priorités du bénéficiaire.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li>✓ <strong>Publics DELD (+12 mois) &amp; allocataires RSA</strong> : diagnostic individuel et clôture du chaos administratif.</li>
              <li>✓ <strong>Jeunes 16–25 ans (Missions Locales)</strong> : ateliers collectifs (6 à 10) + structuration des routines.</li>
              <li>✓ <strong>Publics RQTH (Cap Emploi / MDPH)</strong> : évaluation des aménagements cognitifs et passerelle employeurs OETH.</li>
              <li>✓ <strong>Rapport de fin de parcours</strong> transmis au conseiller référent pour sécuriser l&apos;étape suivante.</li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-3xl bg-[#0A1128] text-white border border-white/15 shadow-xl space-y-5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#E2BA6E] font-bold">
                MODÉLISATION COMMANDE PUBLIQUE
              </span>
              <h3 className="font-heading font-extrabold text-2xl">
                Facturation en lots par cohortes
              </h3>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="text-2xl font-heading font-extrabold text-[#34D399]">
                  800 € – 1 500 € HT
                </div>
                <div className="text-xs text-slate-300 font-mono">
                  par bénéficiaire (Niveau 1 : Piliers C &amp; O)
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>Exemple de lot :</strong> Cohorte de 50 bénéficiaires RSA pour la levée des freins périphériques → enveloppe forfaitaire de <strong>50 000 € à 75 000 €</strong>, finançable via marchés publics, FSE+ ou appels à projets régionaux.
              </p>
              <Link
                href="/contact"
                className="block w-full py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-center text-xs font-heading font-bold uppercase tracking-wider"
              >
                Demander le dossier de candidature B2G
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OPÉRATEURS PARTENAIRES */}
      <section className="py-16 bg-slate-50/70 dark:bg-[#0D1B2A]/40">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              ÉCOSYSTÈME INSTITUTIONNEL
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Acteurs publics &amp; modalités de conventionnement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PARTNERS.map((p) => (
              <div key={p.name} className="p-6 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 space-y-2">
                <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white">{p.name}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
