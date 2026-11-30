"use client";

export default function HeroVerseCard() {
  return (
    <div className="relative w-full max-w-[500px] flex flex-col justify-center text-center lg:text-right py-4 px-2 sm:px-4">
      {/* Halo d'ambiance très doux et diffus */}
      <div 
        aria-hidden="true" 
        className="absolute -top-10 -right-6 w-64 h-64 rounded-full bg-radial from-[#087B53]/15 via-transparent to-transparent blur-3xl pointer-events-none" 
      />

      <div className="relative z-10 space-y-4">
        
        {/* VERSET EN ARABE (CALLIGRAPHIE NOBLE, ÉPURÉE & ARTISTIQUE) */}
        <p 
          dir="rtl"
          lang="ar"
          style={{ fontFamily: "'Traditional Arabic', 'Amiri', 'Scheherazade New', 'Times New Roman', serif" }}
          className="text-2xl sm:text-3xl lg:text-[2.25rem] text-[var(--text-primary)] leading-[2] font-normal tracking-wide select-all"
        >
          أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ
        </p>

        {/* TRADUCTION ÉPURÉE (1 SEULE LIGNE POÉTIQUE) */}
        <p className="font-serif italic text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-md ml-auto">
          « Le moment n&apos;est-il pas venu pour ceux qui ont cru, que leurs cœurs s&apos;humilient au rappel d&apos;Allah... ? »
        </p>

        {/* RÉFÉRENCE DISCRÈTE */}
        <span className="block text-[11px] font-mono text-[#087B53] dark:text-[#E2BA6E] font-bold tracking-wider uppercase opacity-90">
          Sourate Al-Hadîd • 57:16
        </span>

      </div>
    </div>
  );
}
