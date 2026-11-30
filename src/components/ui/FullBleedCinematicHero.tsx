"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface HeroSlide {
  src: string;
  alt: string;
  tag: string;
  title: string;
  sub: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/sanctuaire/muslim_intellectual_mounir.jpg",
    alt: "Intellectuel et stratège musulman en réflexion contemplative au bureau",
    tag: "01 // ARCHITECTURE COGNITIVE",
    title: "L'Éveil de la Lucidité",
    sub: "Désengorger le cortex préfrontal et briser définitivement le pilotage automatique.",
  },
  {
    src: "/images/photo_woman_contemplation.jpg",
    alt: "Femme musulmane en contemplation sereine et clarté intellectuelle",
    tag: "02 // CLARTÉ SOMATIQUE & SÉRÉNITÉ",
    title: "La Présence du Cœur",
    sub: "Régulation profonde du cortisol et alignement du corps avec la paix intérieure.",
  },
  {
    src: "/images/sanctuaire/muslim_sujud_light.jpg",
    alt: "Prosternation Sujûd baignée d'une lumière architecturale sacrée",
    tag: "03 // LE PIVOT SACRÉ DU SUJÛD",
    title: "L'Ancre Invariable",
    sub: "La Salât comme point zéro qui synchronise le temps, apaise l'être et restaure le mandat.",
  },
];

export default function FullBleedCinematicHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play du slider toutes les 7 secondes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-between overflow-hidden bg-[#0A1128] text-white border-b border-[var(--border)] select-none">
      
      {/* ═══════════════════════════════════════════════════════════════
          ARRIÈRE-PLAN PLEINE LARGEUR AVEC FONDU CINÉMATIQUE
          ═══════════════════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((item, idx) => (
          <div
            key={item.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
            style={{ transition: "opacity 1.2s ease-in-out, transform 8s ease-out" }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority={idx === 0}
              className="object-cover object-center brightness-[0.78] contrast-[1.05]"
            />
          </div>
        ))}

        {/* Dégradés cinématiques pour contraste absolu du texte */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-[#0A1128]/55 to-[#0A1128]/75 pointer-events-none" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0A1128]/40 to-[#0A1128]/90 pointer-events-none" />
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          CONTENU PRINCIPAL DU HERO (VERSET + TITRE + CTA)
          ═══════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 pt-28 sm:pt-36 pb-12 flex-1 flex flex-col justify-center items-center text-center">
        
        {/* EN-TÊTE STATUTAIRE & RÉFÉRENCE CORANIQUE */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-[#087B53]/50 text-[#34D399] dark:text-[#E2BA6E] shadow-lg mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34D399] animate-pulse" />
          <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.2em]">
            Sourate Al-Hadîd • 57:16 • L&apos;Appel du Créateur
          </span>
        </div>

        {/* VERSET CORANIQUE EN CALLIGRAPHIE ARABE FLOTTANTE */}
        <div className="max-w-3xl my-2 text-center">
          <p
            dir="rtl"
            lang="ar"
            style={{ fontFamily: "'Traditional Arabic', 'Amiri', 'Scheherazade New', 'Times New Roman', serif" }}
            className="text-2xl sm:text-4xl lg:text-[2.75rem] text-[#F9F7F1] leading-[1.9] sm:leading-[2] font-normal tracking-wide drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] select-all"
          >
            أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ
          </p>

          <p className="mt-3 font-serif italic text-sm sm:text-base lg:text-lg text-[#E2BA6E] leading-relaxed max-w-2xl mx-auto drop-shadow-md">
            « Le moment n&apos;est-il pas venu pour ceux qui ont cru, que leurs cœurs s&apos;humilient au rappel d&apos;Allah et devant ce qui est descendu de la Vérité... ? »
          </p>
        </div>

        {/* SÉPARATEUR ÉLÉGANT ET DISCRET */}
        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#E2BA6E]/60 to-transparent my-6 opacity-70" />

        {/* TITRE PRINCIPAL H1 : L'INGÉNIERIE DE LA SOUVERAINETÉ */}
        <div className="max-w-4xl space-y-3">
          <h1 
            style={{ textWrap: "balance" }}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.6rem] text-white tracking-[-0.03em] leading-[1.08] drop-shadow-lg"
          >
            L&apos;Ingénierie de la Souveraineté.
            <span className="block mt-2 font-serif italic font-normal text-[#E2BA6E] text-2xl sm:text-4xl lg:text-[3.15rem] leading-[1.12]">
              Le Retour au Khalifa par la Maîtrise de Soi.
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#D1D5DB] font-sans leading-relaxed max-w-2xl mx-auto font-normal drop-shadow-md">
            Sortez du chaos mental et de la dispersion. Réalignez l&apos;esprit, le corps et le temps autour du pivot sacré de la Salât.
          </p>
        </div>

        {/* DEUX BOUTONS D'ACTION DIRECTE HAUTE CONVERSION */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href="/rendez-vous"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-[0_4px_24px_rgba(8,123,83,0.45)] active:scale-95 text-center cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Prendre Rendez-vous</span>
          </Link>

          <Link
            href="/audit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 hover:border-[#E2BA6E] text-xs sm:text-sm font-heading font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 text-center cursor-pointer"
          >
            <span>Passer l&apos;Audit Gratuit</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════════
          BARRE INFÉRIEURE : NAVIGATION DYNAMIQUE DU SLIDER
          ═══════════════════════════════════════════════════════════════ */}
      <div className="relative z-10 w-full border-t border-white/10 bg-black/40 backdrop-blur-md py-4 sm:py-5">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Tag & Sous-titre du slide actif */}
          <div className="flex items-center gap-3 text-left">
            <span className="text-[11px] font-mono font-bold tracking-[0.16em] uppercase text-[#E2BA6E]">
              {slide.tag}
            </span>
            <span className="text-white/40 hidden sm:inline">•</span>
            <span className="text-xs text-white/90 font-sans hidden sm:inline font-medium">
              {slide.title} — {slide.sub}
            </span>
          </div>

          {/* Pilules interactives de changement de slide */}
          <div className="flex items-center gap-2.5">
            {HERO_SLIDES.map((item, idx) => (
              <button
                key={item.tag}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Aller au slide ${idx + 1} : ${item.title}`}
                className={`h-2 transition-all rounded-full cursor-pointer ${
                  idx === currentSlide
                    ? "w-10 bg-[#E2BA6E] shadow-[0_0_12px_rgba(226,186,110,0.8)]"
                    : "w-5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

        </div>
      </div>

    </section>
  );
}
