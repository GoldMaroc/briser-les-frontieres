"use client";

import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import FullBleedCinematicHero from "@/components/ui/FullBleedCinematicHero";
import TransformationSlider from "@/components/ui/TransformationSlider";
import EditorialBentoGrid from "@/components/ui/EditorialBentoGrid";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

export default function SovereigntyCyberneticHero() {
  return (
    <div className="relative w-full bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-280">

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1 : HERO PLEINE LARGEUR CINÉMATIQUE AVEC LE VERSET SACRÉ (57:16)
          ═══════════════════════════════════════════════════════════════════ */}
      <FullBleedCinematicHero />

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3 : LE FIL CONDUCTEUR EN 3 ACTES (DYNAMIQUE & TACTILE)
          01. Le Chaos Mental -> 02. Le Pivot Sacré -> 03. Le Mandat de Khalifa
          ═══════════════════════════════════════════════════════════════════ */}
      <EditorialBentoGrid />

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4 : SLIDER INTERACTIF AVANT / APRÈS (LA TRANSFORMATION)
          ═══════════════════════════════════════════════════════════════════ */}
      <TransformationSlider />

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 5 : LES FORMULES & PRESTATIONS D'ACCOMPAGNEMENT
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 border-b border-[var(--border)]">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider mb-2.5">
              PRESTATIONS CLINIQUES DU CABINET
            </div>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
              Nos Formules d&apos;Accompagnement.
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] font-sans max-w-xl leading-relaxed">
              Des tarifs clairs et transparents, adaptés à votre besoin immédiat ou à une refonte complète de votre trajectoire.
            </p>
          </div>

          <Link
            href="/prix"
            className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-[#087B53] dark:text-[#E2BA6E] hover:underline"
          >
            <span>Consulter la grille complète des tarifs</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3 CARTES DE PRESTATIONS AUX TARIFS BIEN DISTINCTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* CARTE 1 : ENTRETIEN TÉLÉPHONIQUE & VISIO (48,95 €) */}
          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/10 shadow-md flex flex-col justify-between hover:border-[#087B53] transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#087B53] dark:text-[#34D399] font-bold">
                  Diagnostic Préalable
                </span>
                <span className="text-[10px] font-mono bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] px-2.5 py-0.5 rounded-full font-bold">
                  45 Min
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mb-2">
                Entretien Téléphonique &amp; Visio
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-sans font-medium">
                Analyse chirurgicale de votre charge mentale, de vos déclencheurs de procrastination et remise d&apos;une feuille de route d&apos;urgence.
              </p>
              <div className="mb-6">
                <div className="text-3xl font-heading font-extrabold text-[#087B53] dark:text-[#E2BA6E]">
                  48,95 €
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                  Règlement à la réservation • Déductible d&apos;un protocole
                </span>
              </div>
            </div>
            <Link
              href="/rendez-vous"
              className="w-full py-3 rounded-full border-2 border-[#087B53] hover:bg-[#087B53] text-[#087B53] hover:text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-xs"
            >
              Réserver par Téléphone
            </Link>
          </div>

          {/* CARTE 2 : CONSULTATION PRÉSENTIELLE À DOMICILE (96,45 €) */}
          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-xl flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 bg-[#087B53] text-white text-[10px] font-heading font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
              Déplacement à Domicile
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#087B53] dark:text-[#34D399] font-bold">
                  Audit Somatique &amp; Spatial
                </span>
                <span className="text-[10px] font-mono bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] px-2.5 py-0.5 rounded-full font-bold">
                  1h15
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mb-2">
                Consultation à Domicile
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-sans font-medium">
                Mounir Byar se déplace personnellement chez vous. Audit physique de l&apos;habitat, sanctuarisation de l&apos;espace de prière (Tahara 360°) et diagnostic des 8 piliers.
              </p>
              <div className="mb-6">
                <div className="text-3xl font-heading font-extrabold text-[#087B53] dark:text-[#E2BA6E]">
                  96,45 €
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                  Mounir Byar se déplace chez vous
                </span>
              </div>
            </div>
            <Link
              href="/rendez-vous"
              className="w-full py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Réserver la Visite à Domicile
            </Link>
          </div>

          {/* CARTE 3 : PROTOCOLE IMMERSION 30 JOURS (612,70 €) */}
          <div className="p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-300 dark:border-white/10 shadow-md flex flex-col justify-between hover:border-[#087B53] transition-all">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#087B53] dark:text-[#34D399] font-bold">
                  Accompagnement Intensif
                </span>
                <span className="text-[10px] font-mono bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] px-2.5 py-0.5 rounded-full font-bold">
                  30 Jours
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white mb-2">
                Protocole Immersion 30J
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-sans font-medium">
                4 séances individuelles, messagerie privée 5j/7 et mise en place des ancrages environnementaux pour ne plus jamais manquer une prière.
              </p>
              <div className="mb-6">
                <div className="text-3xl font-heading font-extrabold text-slate-900 dark:text-[#E2BA6E]">
                  612,70 €
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono font-medium">
                  ou 3x 204,23 € sans frais
                </span>
              </div>
            </div>
            <Link
              href="/offres"
              className="w-full py-3 rounded-full bg-slate-900 hover:bg-[#087B53] text-white text-center text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md"
            >
              Rejoindre le Protocole 30J
            </Link>
          </div>

        </div>

        {/* AGENDA DIRECT EMBARQUÉ SANS REDIRECTION BRUSQUE */}
        <div className="mt-14 pt-12 border-t-2 border-slate-200 dark:border-white/10">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-extrabold">
              RÉSERVATION IMMÉDIATE EN LIGNE
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Choisissez votre créneau avec Mounir Byar
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 font-medium">
              Du lundi au samedi (9h - 18h, vendredi matin 9h - 12h).
            </p>
          </div>
          <AgendaDoctolib />
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 6 : LA LIBRAIRIE FONDATRICE (TRAITÉS ÉCRITS)
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-18 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 border-b border-[var(--border)]">
        <div className="p-8 sm:p-12 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#087B53] dark:text-[#E2BA6E] font-bold">
              TRAITÉS FONDATEURS DU CABINET
            </span>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)]">
              Vous préférez débuter par l&apos;étude autonome ?
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans leading-relaxed">
              Découvrez les 3 ouvrages majeurs de Mounir Byar : <em>« Les Secrets de la Prière »</em>, <em>« Ar-Rahmân »</em> et <em>« Adam et la Science Moderne »</em>. 
              Les 10 premières pages sont en libre consultation gratuite et immédiate sur le site.
            </p>
          </div>

          <Link
            href="/livres"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--text-primary)] hover:bg-[#087B53] text-[var(--bg)] hover:text-white text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md shrink-0 whitespace-nowrap"
          >
            <span>Feuilleter les Livres (Gratuit)</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 7 : TÉMOIGNAGES CLIENTS & PREUVE SOCIALE
          (82% à 5 étoiles ★★★★★, 18% à 4.5/4 étoiles, avec femmes et pseudos)
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 border-b border-[var(--border)]">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold">
            RÉSULTATS CLINIQUES CONCRETS &bull; 82% D&apos;AVIS 5 ÉTOILES
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[var(--text-primary)] mt-1">
            Ils ont restauré leur souveraineté.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* TÉMOIGNAGE 1 : FEMME / MÈRE & CADRE (5 ÉTOILES) */}
          <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 shadow-xs hover:border-[#087B53] transition-all">
            <div className="flex items-center justify-between">
              <strong className="text-sm font-heading font-bold text-[var(--text-primary)]">Sarah L.</strong>
              <span className="text-xs font-mono text-[#087B53] dark:text-[#34D399] font-semibold bg-[#087B53]/10 px-2.5 py-0.5 rounded-full">
                Audit : 88%
              </span>
            </div>
            <div className="text-[#087B53] dark:text-[#E2BA6E] text-xs font-bold tracking-wider">
              ★★★★★ <span className="text-[11px] text-[var(--text-secondary)] font-mono font-normal ml-1">5.0</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed italic">
              « Entre la direction de mon équipe et mes trois enfants, ma charge mentale était explosive. Je culpabilisais constamment sur ma prière. Mounir m&apos;a apporté un cadre neurobiologique bienveillant, sans dogmatisme accusateur. En 3 semaines, mes ruminations nocturnes ont cessé. »
            </p>
            <span className="block text-[11px] font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border)]">
              Consultation Téléphonique • Cadre dirigeante &amp; Mère de famille
            </span>
          </div>

          {/* TÉMOIGNAGE 2 : MÉDECIN (5 ÉTOILES) */}
          <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 shadow-xs hover:border-[#087B53] transition-all">
            <div className="flex items-center justify-between">
              <strong className="text-sm font-heading font-bold text-[var(--text-primary)]">Dr. Hicham T.</strong>
              <span className="text-xs font-mono text-[#087B53] dark:text-[#34D399] font-semibold bg-[#087B53]/10 px-2.5 py-0.5 rounded-full">
                Audit : 94%
              </span>
            </div>
            <div className="text-[#087B53] dark:text-[#E2BA6E] text-xs font-bold tracking-wider">
              ★★★★★ <span className="text-[11px] text-[var(--text-secondary)] font-mono font-normal ml-1">5.0</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed italic">
              « Travaillant en horaires décalés, mon rythme circadien et ma Salât étaient complètement déstructurés. Le protocole C.O.M.E.S. a réaligné mon sommeil, ma sécrétion de cortisol et mon recueillement avec une précision chirurgicale. »
            </p>
            <span className="block text-[11px] font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border)]">
              Protocole 30 Jours • Médecin urgentiste
            </span>
          </div>

          {/* TÉMOIGNAGE 3 : PSEUDO / AUDIT EN PRÉSENTIEL (4.5 ÉTOILES) */}
          <div className="p-7 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-4 shadow-xs hover:border-[#087B53] transition-all">
            <div className="flex items-center justify-between">
              <strong className="text-sm font-heading font-bold text-[var(--text-primary)]">Amine B. (alias Souverain34)</strong>
              <span className="text-xs font-mono text-[#087B53] dark:text-[#34D399] font-semibold bg-[#087B53]/10 px-2.5 py-0.5 rounded-full">
                Audit : 91%
              </span>
            </div>
            <div className="text-[#087B53] dark:text-[#E2BA6E] text-xs font-bold tracking-wider">
              ★★★★½ <span className="text-[11px] text-[var(--text-secondary)] font-mono font-normal ml-1">4.5</span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed italic">
              « La sanctuarisation de mon bureau et de mon coin de prière par Mounir a supprimé toutes les micro-frictions. Seul bémol : le niveau d&apos;exigence au démarrage demande une vraie discipline, mais les résultats sur la clarté mentale sont incomparables. »
            </p>
            <span className="block text-[11px] font-mono text-[var(--text-secondary)] pt-2 border-t border-[var(--border)]">
              Consultation Domicile • Consultant Tech
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 8 : BANNIÈRE D'APPEL À L'ACTION FINALE
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="p-8 sm:p-14 rounded-2xl bg-[var(--surface)] border border-[#087B53]/25 text-center shadow-xs">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#087B53] dark:text-[#E2BA6E] font-bold mb-3">
            PASSER À L&apos;ACTION DÈS AUJOURD&apos;HUI
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] max-w-xl mx-auto tracking-tight">
            Prêt à restaurer votre souveraineté mentale et spirituelle ?
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
            Commencez par notre audit gratuit pour cartographier vos zones de rupture cognitive ou réservez directement votre consultation confidentielle.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/rendez-vous"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white dark:bg-[#E2BA6E] dark:hover:bg-[#F3D28A] dark:text-[#0A1128] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-md active:scale-95"
            >
              <span>Prendre Rendez-vous</span>
            </Link>
            <Link
              href="/audit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--surface-elevated)] hover:bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[#087B53] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-xs active:scale-95"
            >
              <span>Passer l&apos;audit gratuit</span>
              <ArrowIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
