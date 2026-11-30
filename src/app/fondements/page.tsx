"use client";

import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ComesScrollytelling from "@/components/ui/ComesScrollytelling";

// ══════════════════════════════════════════════════════════════════════════════
// LES 8 LOIS DE LA RÉACTIVATION DE VIE & DE GOUVERNANCE (ISSU DU CONTRAT DU CABINET BLF)
// ══════════════════════════════════════════════════════════════════════════════
const EIGHT_LIFE_LAWS = [
  {
    num: "I",
    title: "Gouvernance Administrative & Logistique",
    desc: "Audit, restructuration et gestion des flux documentaires, optimisation budgétaire et zéro charge mentale administrative.",
  },
  {
    num: "II",
    title: "Management Familial & Éducatif",
    desc: "Ingénierie du rythme du foyer, sécurisation des routines de vie des enfants et préservation de l'harmonie familiale.",
  },
  {
    num: "III",
    title: "Architecture de l'Espace (Tahara 360°)",
    desc: "Optimisation ergonomique du cadre de vie, désencombrement massif et sanctuarisation du lieu de prière.",
  },
  {
    num: "IV",
    title: "Optimisation Nutritionnelle",
    desc: "Planification alimentaire saine, gestion des approvisionnements de qualité et rééducation de l'énergie vitale.",
  },
  {
    num: "V",
    title: "Ingénierie de la Vitalité",
    desc: "Programmation d'activités physiques adaptées, décompression axiale et protocole de remise en mouvement somatique.",
  },
  {
    num: "VI",
    title: "Coaching d'Excellence & Motivation",
    desc: "Programmes de renforcement de l'estime de soi, ancrage de la discipline personnelle et relance de la puissance d'action.",
  },
  {
    num: "VII",
    title: "Hygiène de Vie & Soins du Soi",
    desc: "Restauration des rituels d'hygiène corporelle et mentale comme fondements invariables de la dignité retrouvée.",
  },
  {
    num: "VIII",
    title: "Veille Stratégique & Soutien Psycho-Spirituel",
    desc: "Présence active, soutien confidentiel de haut niveau et accompagnement personnalisé pour briser durablement l'isolement.",
  },
];

export default function Fondements() {
  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-280 overflow-x-clip">
      
      {/* ═══════════════════════════════════════════════════════════════
          SECTION 1 : HERO OFFICIEL DU PROTOCOLE C.O.M.E.S.
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full border-b border-[var(--border)] pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12">
          
          <div className="max-w-4xl">
            {/* Label Badge Statutaire Joaillerie */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/25 text-[#087B53] dark:text-[#34D399] mb-6 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#087B53] dark:bg-[#34D399] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]">
                MÉTHODOLOGIE PROPRIÉTAIRE // CABINET BRISER LES FRONTIÈRES
              </span>
            </div>

            {/* Titre Monumental */}
            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[4rem] text-[var(--text-primary)] tracking-tight leading-[1.06]">
              Le Protocole C.O.M.E.S.
              <span className="block mt-3 font-serif italic font-normal text-[#087B53] dark:text-[#E2BA6E] text-2xl sm:text-4xl lg:text-[3.35rem] leading-[1.12]">
                Clarifier • Organiser • Maîtriser • Énergiser • Stabiliser
              </span>
            </h1>

            {/* Sous-titre chirurgical */}
            <p className="mt-8 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] font-sans leading-relaxed max-w-3xl">
              Une méthode systémique d&apos;ingénierie de la souveraineté, à la croisée des neurosciences cognitives, de l&apos;ergonomie des espaces et de la Révélation divine. Cinq piliers conçus pour diagnostiquer, démanteler et prévenir la surcharge mentale afin de réaligner l&apos;être autour du pivot sacré de la Salât.
            </p>

            {/* Barre de réassurance des 3 niveaux d'intervention */}
            <div className="mt-10 pt-6 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <span className="text-[#087B53] dark:text-[#34D399] font-bold">Niveau 1 :</span>
                <span>Piliers C + O (30 Jours)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#087B53] dark:text-[#34D399] font-bold">Niveau 2 :</span>
                <span>Piliers C + O + M + E (3 Mois)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#087B53] dark:text-[#E2BA6E] font-bold">Niveau 3 :</span>
                <span>Intégralité C.O.M.E.S. avec S (9 Mois)</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2 : LES 5 PILIERS C.O.M.E.S. (SCROLLYTELLING PINNÉ DYNAMIQUE)
          Au scroll : reste sur la section et fait défiler C -> O -> M -> E -> S
          ═══════════════════════════════════════════════════════════════ */}
      <section className="border-b border-[var(--border)] overflow-hidden">
        <ComesScrollytelling />
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3 : LES 8 LOIS DE LA RÉACTIVATION DE VIE & DE GOUVERNANCE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 border-b border-[var(--border)]">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            CADRE D&apos;APPLICATION // CONTRAT DE GOUVERNANCE DU CABINET BLF
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight leading-tight mt-2">
            Les 8 Lois de la Réactivation de Vie.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            La méthode C.O.M.E.S. n&apos;est pas une théorie abstraite. Elle s&apos;applique concrètement à travers les 8 lois fondamentales de votre existence quotidienne pour éliminer toute friction entre votre intention et votre action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EIGHT_LIFE_LAWS.map((pil) => (
            <div
              key={pil.num}
              className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[#087B53] dark:hover:border-[#E2BA6E] transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-xl font-heading font-black text-[#087B53] dark:text-[#E2BA6E]">
                  {pil.num}
                </span>
                <h3 className="font-heading font-bold text-base text-[var(--text-primary)] mt-2 mb-2 leading-snug">
                  {pil.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
                  {pil.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4 : PASSAGE À L'ACTION & RÉSERVATION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            ACCOMPAGNEMENT SUR-MESURE
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-[var(--text-primary)] tracking-tight">
            Activez Votre Protocole C.O.M.E.S.
          </h2>
          <p className="text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            Faites évaluer votre situation par Mounir Byar lors d&apos;un entretien confidentiel de diagnostic (45 min par téléphone à 48,95 € ou immersion à domicile à 96,45 €).
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/rendez-vous"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065f40] text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
            >
              <span>Prendre Rendez-vous en Ligne</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>

            <Link
              href="/audit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--bg)] text-[var(--text-primary)] text-xs sm:text-sm font-heading font-semibold uppercase tracking-wider transition-all cursor-pointer"
            >
              <span>Passer l&apos;Audit Gratuit</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
