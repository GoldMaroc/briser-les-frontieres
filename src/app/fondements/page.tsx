"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

// ══════════════════════════════════════════════════════════════════════════════
// LA MÉTHODOLOGIE OFFICIELLE C.O.M.E.S. (PROPRIÉTÉ DU CABINET BLF)
// Clarifier • Organiser • Maîtriser • Énergiser • Stabiliser (Exclusif 9M)
// ══════════════════════════════════════════════════════════════════════════════
const COMES_PILLARS = [
  {
    letter: "C",
    num: "01",
    name: "Clarifier",
    tag: "COGNITION & ATTENTION",
    subtitle: "Cartographier les sources de surcharge avant d'agir et désengorger la mémoire de travail.",
    diagnostic:
      "Sans diagnostic rigoureux, toute intervention reste superficielle. La surcharge cognitive accumulée par les micro-décisions, l'entropie administrative et les sollicitations numériques désordonnées sature la mémoire de travail et dissout la volonté.",
    reponse:
      "Cartographie cognitive complète à 360° : questionnaire propriétaire, identification précise des points de friction mentale, fermeture des boucles décisionnelles ouvertes et clarification chirurgicale des priorités réelles.",
    livrable: "Cartographie cognitive complète sous 72 h + matrice des priorités souveraines.",
    deploiement: "Niveaux 1 (30J), 2 (3M) & 3 (9M)",
    metric: "+62% de bande passante libérée",
  },
  {
    letter: "O",
    num: "02",
    name: "Organiser",
    tag: "ARCHITECTURE SPATIALE & TEMPORELLE",
    subtitle: "Restructurer les flux, l'environnement (Tahara 360°) et sanctuariser l'agenda autour de la Salât.",
    diagnostic:
      "L'encombrement physique de l'habitat et la désorganisation de l'agenda sabotent directement la clarté d'esprit et le recueillement. L'éparpillement spatial et les urgences subies transforment la prière en contrainte stressante plutôt qu'en sanctuaire.",
    reponse:
      "L'Architecture de la Tahara 360° : optimisation ergonomique de votre sanctuaire de prière et de votre espace de travail, sanctuarisation de plages de concentration profonde et réalignement invariable du rythme quotidien autour des 5 prières sacrées.",
    livrable: "Plan d'organisation spatiale et temporelle sur-mesure + calendrier sanctuarisé.",
    deploiement: "Niveaux 1 (30J), 2 (3M) & 3 (9M)",
    metric: "5 prières à l'heure sanctuarisées",
  },
  {
    letter: "M",
    num: "03",
    name: "Maîtriser",
    tag: "MÉTACOGNITION & DISCIPLINE DU NAFS",
    subtitle: "Dompter les automatismes, éradiquer la procrastination (At-Taswîf) et maîtriser l'attention numérique.",
    diagnostic:
      "Le multitâche compulsif, la sur-stimulation algorithmique et le report systématique (At-Taswîf) créent une boucle de dépendance dopaminergique. Cette érosion de la volonté installe un sentiment toxique de culpabilité et d'impuissance.",
    reponse:
      "Formation pratique aux mécanismes cérébraux et discipline du Nafs : barrières infranchissables contre les distractions, protocoles de filtrage numérique radical et techniques d'exécution immédiate pour transformer l'intention en acte souverain.",
    livrable: "Guide personnel de maîtrise métacognitive + protocoles d'immunité attentionnelle.",
    deploiement: "Niveaux 2 (3M) & 3 (9M)",
    metric: "Rupture définitive avec At-Taswîf",
  },
  {
    letter: "E",
    num: "04",
    name: "Énergiser",
    tag: "SOMATIQUE & SYSTÈME NERVEUX",
    subtitle: "Réguler le tonus vagal, faire chuter le cortisol et restaurer la vitalité somatique pour habiter le Khuchu'.",
    diagnostic:
      "La volonté sans énergie physiologique s'effondre inévitablement. Le manque de récupération, le stress chronique en mode survie et la respiration superficielle transforment l'adoration en une suite de gestes mécaniques vidés de présence du cœur.",
    reponse:
      "Restauration somatique et métabolique : décompression posturale, synchronisation respiratoire pour stimuler le nerf vague, optimisation des rythmes du sommeil et rééducation de la vitalité pour habiter une présence vivante devant le Créateur.",
    livrable: "Programme d'énergisation somatique sur 8 semaines adapté aux contraintes réelles.",
    deploiement: "Niveaux 2 (3M) & 3 (9M)",
    metric: "-40% de cortisol dès 7 jours",
  },
  {
    letter: "S",
    num: "05",
    name: "Stabiliser",
    tag: "ISTIQAMA & SOUVERAINETÉ (EXCLUSIF MISSION 9 MOIS)",
    subtitle: "Ancrer les nouvelles pratiques dans la durée pour forger une constance inébranlable.",
    diagnostic:
      "Tout changement temporaire sans ancrage systémique finit par régresser. Sans accompagnement dans le temps long, les vieilles habitudes et la charge mentale reprennent le dessus dès que survient une période d'épreuve ou de grande fatigue.",
    reponse:
      "Ce pilier est l'apanage exclusif du Mandat Khalifa sur 9 mois : ancrage définitif de l'Istiqama (constance durable), sanctuarisation pérenne des rituels, tableau de bord de suivi souverain et veille haute fidélité pour que la transformation devienne une seconde nature.",
    livrable: "Tableau de bord de suivi souverain + revues mensuelles + veille continue.",
    deploiement: "Exclusif Mission 9 Mois (Accompagnement Élite)",
    metric: "100% de maintien & Istiqama inébranlable",
  },
];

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
          SECTION 2 : LES 5 PILIERS DÉTAILLÉS DU PROTOCOLE C.O.M.E.S.
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-28 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 border-b border-[var(--border)]">
        
        <div className="mb-14 sm:mb-20">
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            LES 5 PILIERS D&apos;ACTION OPÉRATIONNELLE
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[var(--text-primary)] tracking-tight mt-2">
            L&apos;Architecture Complète du Protocole C.O.M.E.S.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            Chaque pilier s&apos;attaque à un niveau d&apos;entropie précis. La Salât est le sceau divin invariable qui unifie l&apos;ensemble, soutenu par une rigueur scientifique sans compromis.
          </p>
        </div>

        {/* Cartes / Lignes des 5 Piliers C.O.M.E.S. */}
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {COMES_PILLARS.map((p, idx) => (
            <motion.article
              key={p.letter}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start group hover:bg-[var(--surface)]/40 transition-colors px-2 sm:px-6 rounded-2xl"
            >
              {/* COLONNE GAUCHE (LETTRE MONUMENTALE & TAG) */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-4xl sm:text-5xl font-black text-[#087B53] dark:text-[#E2BA6E]">
                    {p.letter}
                  </span>
                  <span className="font-mono text-sm text-[var(--text-secondary)]">
                    // {p.num}
                  </span>
                </div>
                <span className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)] font-semibold">
                  {p.tag}
                </span>
                <span className="inline-block mt-2 px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] text-[10px] font-mono font-bold">
                  {p.metric}
                </span>
                <div className="text-[10px] font-mono text-[var(--text-secondary)] pt-1">
                  Déploiement : <strong className="text-[var(--text-primary)]">{p.deploiement}</strong>
                </div>
              </div>

              {/* COLONNE CENTRALE (NOM & SOUS-TITRE) */}
              <div className="lg:col-span-4 space-y-2">
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors leading-tight">
                  {p.name}
                </h3>
                <p className="text-sm font-sans text-[var(--text-primary)] dark:text-[#E2BA6E] font-medium leading-relaxed">
                  {p.subtitle}
                </p>
              </div>

              {/* COLONNE DROITE (DIAGNOSTIC & RÉPONSE D'INGÉNIERIE) */}
              <div className="lg:col-span-5 space-y-4 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-sans">
                <div>
                  <strong className="text-[var(--text-primary)] block font-semibold mb-1">
                    Le Diagnostic Réel :
                  </strong>
                  <p>{p.diagnostic}</p>
                </div>
                <div className="pt-2 border-t border-[var(--border)]">
                  <strong className="text-[#087B53] dark:text-[#34D399] block font-semibold mb-1">
                    La Réponse du Protocole :
                  </strong>
                  <p>{p.reponse}</p>
                </div>
                <div className="pt-2 border-t border-[var(--border)] font-mono text-[11px] text-[var(--text-primary)]">
                  <span className="text-[#087B53] dark:text-[#E2BA6E] font-bold">Livrable : </span>
                  {p.livrable}
                </div>
              </div>

            </motion.article>
          ))}
        </div>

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
