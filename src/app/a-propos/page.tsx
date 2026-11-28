import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";

export const metadata: Metadata = {
  title: "Mounir Byar — Fondateur du Cabinet Briser les Frontières | Ingénieur de la Souveraineté",
  description:
    "Découvrez le parcours de Mounir Byar, fondateur du Cabinet Briser les Frontières, ingénieur de la souveraineté et stratège comportemental. Paris • Reims • Interventions France & International.",
};

const BOOKS = [
  {
    title: "Les Secrets du Retour vers Allah",
    subtitle: "Reprendre sa prière et restaurer sa souveraineté intérieure",
    desc: "Un guide pratique et spirituel pour reprendre sa prière, briser le cycle de l'inertie et restaurer sa souveraineté intérieure.",
    tag: "Livre Fondateur",
    link: "/livres",
  },
  {
    title: "Ar-Rahman - La Mer sans Rivage",
    subtitle: "L'Ingénierie de la Vie",
    desc: "Une plongée méditative au cœur de la miséricorde divine, conçue pour sortir de l'adoration mécanique et habiter une présence du cœur vivante.",
    tag: "Exégèse Méditative",
    link: "/livres",
  },
  {
    title: "Adam, Père de l'Humanité",
    subtitle: "Décrypter l'origine de notre condition",
    desc: "Un retour aux origines de notre condition humaine pour décrypter notre présent, comprendre notre nature profonde et redonner tout son sens à notre passage sur Terre.",
    tag: "Anthropologie Sacrée",
    link: "/livres",
  },
  {
    title: "La Vie du Prophète Moussa",
    subtitle: "Fermeté, justice et réforme permanente",
    desc: "Une étude approfondie sur le sens de l'action juste, la fermeté face à l'adversité et l'exigence permanente de la réforme de soi.",
    tag: "Modèle de Rectitude",
    link: "/livres",
  },
  {
    title: "Les Prophètes de l'Islam",
    subtitle: "L'École intemporelle du Mandat de Khalifa",
    desc: "Une véritable « école des prophètes », présentant des modèles concrets et intemporels pour incarner pleinement son mandat de Khalifa et maîtriser les clés du succès terrestre et spirituel.",
    tag: "Traité Magistral",
    link: "/livres",
  },
];

export default function AProposPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-280 pt-28 pb-32 px-4 sm:px-6 lg:px-12 selection:bg-[#087B53]/20">
      <div className="max-w-[1280px] mx-auto space-y-20 sm:space-y-28 relative z-10">

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 1 : HERO & PRÉSENTATION OFFICIELLE
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b border-[var(--border)] pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Colonne Gauche : Titres, Badges & Localisation */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/25 text-[#087B53] dark:text-[#34D399]">
                  <span className="w-2 h-2 rounded-full bg-[#087B53] animate-pulse" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em]">
                    LE FONDATEUR DU CABINET BLF
                  </span>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Paris • Reims • France &amp; International
                </span>
              </div>

              <div>
                <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.75rem] text-[var(--text-primary)] tracking-tight leading-[1.06]">
                  Mounir Byar
                </h1>
                <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#087B53] dark:text-[#E2BA6E] leading-snug">
                  Fondateur du Cabinet Briser les Frontières <br className="hidden sm:inline" />
                  <span className="font-sans not-italic font-bold text-base sm:text-lg text-[var(--text-primary)] block mt-1">
                    Ingénieur de la Souveraineté &amp; Stratège Comportemental
                  </span>
                </p>
              </div>

              {/* Citation phare monumentale */}
              <div className="p-6 sm:p-7 rounded-2xl bg-[var(--surface)] border-l-4 border-[#087B53] border-y border-r border-[var(--border)] space-y-3 shadow-xs">
                <span className="text-3xl font-serif text-[#087B53] dark:text-[#E2BA6E] leading-none select-none">“</span>
                <p className="font-serif italic text-base sm:text-lg text-[var(--text-primary)] leading-relaxed -mt-3">
                  « On ne guérit pas la dispersion spirituelle ni la surcharge mentale par la culpabilisation. On les résout par l&apos;ingénierie du réel : en réalignant le cerveau, le corps, l&apos;habitat et le temps autour du pivot sacré de la Salât. »
                </p>
                <span className="block text-right text-xs font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399]">
                  — Mounir Byar
                </span>
              </div>

              {/* Badges de crédibilité terrain */}
              <div className="pt-2 flex flex-wrap gap-2.5 text-xs font-mono text-[var(--text-secondary)]">
                <span className="px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)]">
                  🏛️ 20+ ans de synthèse technique &amp; architecture
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)]">
                  🏡 15 000+ foyers audités in situ
                </span>
                <span className="px-3 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[#087B53] font-semibold">
                  📖 5 Ouvrages fondateurs publiés
                </span>
              </div>
            </div>

            {/* Colonne Droite : Photo Executive au bureau avec son livre */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[440px] aspect-[4/3] sm:aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[var(--border)] shadow-xl bg-[#0D1B2A] group">
                <Image
                  src="/images/mounir-bureau-livres.jpg"
                  alt="Mounir Byar au bureau avec son ouvrage Les Secrets du Retour vers Allah"
                  fill
                  className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-[11px] font-mono bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 flex items-center justify-between">
                  <span>Mounir Byar en séance d&apos;étude</span>
                  <span className="text-[#E2BA6E] font-bold">Cabinet BLF</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 2 : LE PARCOURS D'INGÉNIERIE & LES 15 000 FOYERS
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b border-[var(--border)] pb-16 sm:pb-20 space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              HISTOIRE &amp; EXPÉRIENCE TERRAIN
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
              De l&apos;ingénierie des systèmes complexes à l&apos;ingénierie de l&apos;être
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
            <div className="lg:col-span-6 space-y-5">
              <p>
                Avant de fonder le cabinet <strong>Briser les Frontières</strong>, j&apos;ai consacré plus de <strong>20 ans</strong> à la coordination technique, à la synthèse architecturale et au pilotage d&apos;opérations complexes en France et à l&apos;international (notamment en Arabie Saoudite et au Maroc).
              </p>
              <p>
                Mon métier consistait à résoudre des conflits invisibles au sein de structures lourdes pour permettre l&apos;exécution. En parallèle, j&apos;ai franchi le seuil de <strong>plus de 15 000 foyers</strong> lors d&apos;audits techniques et énergétiques de terrain.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p>
                Cette immersion massive dans l&apos;intimité des habitats et des organisations m&apos;a révélé une vérité que la théorie ignore : <em>l&apos;espace dans lequel vous vivez, la surcharge qui sature votre système nerveux et la désorganisation de votre agenda sabotent directement votre recueillement et votre volonté.</em>
              </p>
              <p className="p-4 rounded-xl bg-[var(--surface)] border border-[#087B53]/30 text-[var(--text-primary)] font-medium">
                J&apos;ai fait le choix de mettre fin à ma pratique d&apos;architecte pour dédier cette rigueur d&apos;ingénieur à un chantier bien plus décisif : <strong>la restauration de votre souveraineté cognitive, somatique et spirituelle.</strong>
              </p>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 3 : L'APPROCHE (RÉVÉLATION & NEUROSCIENCES) + C.O.M.E.S.
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b border-[var(--border)] pb-16 sm:pb-20 space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              POSTURE CLINIQUE // DOUBLE EXIGENCE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
              Une approche à la croisée de la Révélation et des neurosciences
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
              Je n&apos;interviens pas comme un prédicateur moralisateur, ni comme un coach en développement personnel déconnecté des réalités de la foi. Mon travail repose sur une double exigence fondamentale :
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Pilier Scientifique */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 hover:border-[#087B53]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] flex items-center justify-center text-xl font-bold">
                🔬
              </div>
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[var(--text-primary)]">
                La rigueur scientifique et spatiale
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                Comprendre les mécanismes de l&apos;attention, de la charge mentale, des rythmes biologiques et de l&apos;ergonomie domestique (l&apos;architecture de la <strong>Tahara 360°</strong>) pour éliminer toute friction physique et cognitive entre votre intention et vos actes.
              </p>
            </div>

            {/* Pilier Révélation */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 hover:border-[#087B53]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] flex items-center justify-center text-xl font-bold">
                🕋
              </div>
              <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[var(--text-primary)]">
                L&apos;ancrage dans la Révélation
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                Replacer la Salât non plus comme une contrainte à caser dans une journée saturée, mais comme <strong>l&apos;ancre architecturale invariable</strong> qui ordonne votre temps, apaise votre système nerveux et active pleinement votre mandat de Khalifa.
              </p>
            </div>

          </div>

          {/* Synthèse : Protocole C.O.M.E.S. */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#087B53]/10 via-[var(--surface)] to-[var(--surface)] border border-[#087B53]/25 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#34D399] font-bold block">
              MÉTHODE PROPRIÉTAIRE // LE PROTOCOLE C.O.M.E.S.
            </span>
            <p className="text-sm sm:text-base text-[var(--text-primary)] font-sans leading-relaxed">
              C&apos;est de cette synthèse qu&apos;est né le <strong>Protocole C.O.M.E.S.</strong> (Cognitif, Organisationnel, Métabolique, Environnemental, et le 5ème pilier <strong>Stabilité sur le temps</strong> exclusif à la mission 9 mois), conçu pour briser définitivement <em>At-Taswîf</em> (la procrastination) et bâtir une <em>Istiqama</em> (constance) inébranlable.
            </p>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 4 : AUTEUR & ÉDITIONS BRISER LES FRONTIÈRES (5 LIVRES)
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b border-[var(--border)] pb-16 sm:pb-20 space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
              BIBLIOTHÈQUE DU CABINET // TRANSMISSION ÉCRITE
            </span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
              Auteur &amp; Éditions Briser les Frontières
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans leading-relaxed">
              Pour prolonger le travail de terrain et offrir une lecture lucide, contemplative et débarrassée de tout dogmatisme aveugle, j&apos;ai rédigé <strong>cinq ouvrages fondateurs</strong> :
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BOOKS.map((book) => (
              <div
                key={book.title}
                className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] hover:border-[#087B53]/50 transition-all flex flex-col justify-between space-y-4 shadow-2xs group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#087B53] dark:text-[#34D399] font-bold bg-[#087B53]/10 px-2.5 py-0.5 rounded-full inline-block">
                    {book.tag}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-[var(--text-primary)] group-hover:text-[#087B53] transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-xs font-mono text-[var(--text-secondary)] font-semibold">
                    {book.subtitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed pt-1">
                    {book.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border)]">
                  <Link
                    href={book.link}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
                  >
                    <span>Découvrir l&apos;ouvrage</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 5 : HOMME DE TERRAIN, TRANSMISSION & ANCRAGE FAMILIAL
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="border-b border-[var(--border)] pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Photo Portrait Officiel */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-3xl overflow-hidden border-2 border-[var(--border)] shadow-xl bg-[#0D1B2A]">
                <Image
                  src="/images/mounir-byar-fondateur.jpg"
                  alt="Mounir Byar — Fondateur du Cabinet Briser les Frontières"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-[11px] font-mono bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 text-center">
                  Mounir Byar • Fondateur Cabinet BLF
                </div>
              </div>
            </div>

            {/* Texte Transmission & Ancrage */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 text-left">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold block">
                RÉALITÉ DU QUOTIDIEN // ZÉRO TOUR D&apos;IVOIRE
              </span>

              <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
                Homme de terrain, transmission &amp; ancrage
              </h2>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] font-sans leading-relaxed">
                La souveraineté ne se théorise pas dans une tour d&apos;ivoire ; elle s&apos;éprouve dans le réel, la famille et l&apos;engagement quotidien.
              </p>

              <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-2">
                <strong className="text-sm font-heading font-bold text-[var(--text-primary)] block">
                  👨‍👩‍👧‍👦 Ancrage familial &amp; épreuve du réel :
                </strong>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                  Marié et père de <strong>quatre enfants</strong>, je connais de l&apos;intérieur les contraintes d&apos;un foyer, la pression professionnelle et la nécessité absolue d&apos;un système fiable pour tenir ses engagements spirituels et temporels sans s&apos;effondrer.
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
                C&apos;est parce que j&apos;affronte chaque jour ces mêmes défis que mes protocoles sont dénués de toute naïveté théorique : ils sont conçus pour tenir dans la vraie vie, au milieu du tumulte moderne.
              </p>
            </div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════════
            SECTION 6 : MON ENGAGEMENT À VOS CÔTÉS & ACTIONS DIRECTES
            ═══════════════════════════════════════════════════════════════════ */}
        <section className="p-8 sm:p-14 rounded-3xl bg-[var(--surface)] border border-[#087B53]/25 text-center space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em]">
              CHARTE D&apos;EXÉCUTION CLINIQUE
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] max-w-2xl mx-auto tracking-tight">
            Mon engagement à vos côtés
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] font-sans max-w-2xl mx-auto leading-relaxed">
            Que ce soit lors d&apos;un <strong>Diagnostic de 45 minutes</strong>, d&apos;une <strong>immersion à votre domicile</strong> pour reconfigurer votre sanctuaire de prière (Tahara 360°), d&apos;un <strong>Protocole 30 Jours</strong> ou d&apos;un <strong>Mandat Khalifa sur 9 mois</strong>, j&apos;interviens personnellement, en toute confidentialité, avec une règle simple :
          </p>

          <div className="py-2 inline-block">
            <span className="text-base sm:text-xl font-heading font-extrabold text-[#087B53] dark:text-[#E2BA6E] tracking-wide bg-[#087B53]/10 px-5 py-2 rounded-full border border-[#087B53]/20">
              ⚡ Zéro blabla • Zéro culpabilisation • 100 % d&apos;exécution concrète
            </span>
          </div>

          {/* Boutons d'action demandés */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/rendez-vous"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white dark:bg-[#E2BA6E] dark:hover:bg-[#F3D28A] dark:text-[#0A1128] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>Réserver une consultation avec Mounir Byar</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>

            <Link
              href="/audit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[var(--bg)] hover:bg-[var(--surface-elevated)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[#087B53] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-xs active:scale-95"
            >
              <span>Passer l&apos;audit gratuit</span>
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
