import { Metadata } from "next";
import AgendaDoctolib from "@/components/ui/AgendaDoctolib";

export const metadata: Metadata = {
  title: "Prendre Rendez-vous — Mounir BYAR | Cabinet BLF",
  description:
    "Réservez votre consultation individuelle ou audit à domicile avec Mounir Byar. Téléphone/visio (48,95 € - 45 min) ou audit in situ (96,45 € - 1h15).",
};

export default function RendezVousPage() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text-primary)] transition-colors duration-280 pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 selection:bg-[#087B53]/20">
      
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* EN-TÊTE STATUTAIRE ÉPURÉ (ZÉRO CHARGE MENTALE) */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/25 text-[#087B53] dark:text-[#34D399]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#087B53] dark:bg-[#34D399] animate-pulse" />
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]">
              CABINET BLF • PRISE DE RENDEZ-VOUS
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-[var(--text-primary)] tracking-tight">
            Consultation avec Mounir Byar
          </h1>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-sans max-w-xl mx-auto leading-relaxed">
            Sélectionnez votre formule ci-dessous. Entretien individuel confidentiel par <strong>téléphone/visio (48,95 €)</strong> ou <strong>audit in situ à domicile (96,45 €)</strong>.
          </p>

          <div className="pt-1 flex flex-wrap justify-center items-center gap-3 text-[11px] font-mono text-[var(--text-secondary)]">
            <span>📞 Secrétariat : <strong>06 77 55 95 72</strong></span>
            <span>•</span>
            <span className="text-[#087B53] dark:text-[#34D399] font-semibold">✓ 0% Riba • Garantie de Sérieux</span>
          </div>
        </div>

        {/* CALENDRIER CAL.COM INTERACTIF EN 3 ÉTAPES IN SITU SANS SCROLL */}
        <div className="relative">
          <AgendaDoctolib />
        </div>

        {/* VOLET D'INFORMATIONS THÉRAPEUTIQUES DÉPLIABLE (AÉRÉ & DISCRET) */}
        <div className="pt-4">
          <details className="group border border-[var(--border)] rounded-2xl bg-[var(--surface)] transition-all overflow-hidden">
            <summary className="p-4 sm:p-5 font-heading font-bold text-xs sm:text-sm text-[var(--text-primary)] cursor-pointer flex items-center justify-between hover:bg-[var(--surface-elevated)] transition-colors select-none">
              <span className="flex items-center gap-2">
                <span>📋</span>
                <span>Cadre thérapeutique, indications cliniques &amp; tarif solidaire (cliquez pour afficher)</span>
              </span>
              <span className="text-xs text-[var(--text-secondary)] font-mono group-open:rotate-180 transition-transform">
                ▼
              </span>
            </summary>

            <div className="p-6 sm:p-8 border-t border-[var(--border)] space-y-8 text-xs font-sans text-[var(--text-secondary)] leading-relaxed bg-[var(--surface-elevated)]">
              
              {/* QUAND PRENDRE RDV */}
              <div className="space-y-3">
                <h3 className="font-heading font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                  <span>🎯</span>
                  <span>Quand prendre rendez-vous ?</span>
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5">
                    <strong className="text-[var(--text-primary)] block">Équilibre mental &amp; émotionnel</strong>
                    <p>Stress, anxiété d&apos;anticipation, charge mentale, surmenage, hypersensibilité, culpabilité paralysante, ruminations et pensées intrusives (Waswas).</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5">
                    <strong className="text-[var(--text-primary)] block">Mieux se connaître &amp; Mandat de Khalifa</strong>
                    <p>Estime ontologique, alignement valeurs/actions, dépassement du perfectionnisme paralysant (At-Taswîf), liberté face au regard des autres.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5">
                    <strong className="text-[var(--text-primary)] block">Soutien face aux épreuves de vie</strong>
                    <p>Traversée du deuil (Sabr Jamil), maladie, changements d&apos;existence majeurs et sas de sécurité dans les périodes de vulnérabilité.</p>
                  </div>
                </div>
              </div>

              {/* DÉONTOLOGIE */}
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <strong className="text-amber-900 dark:text-amber-200 block font-heading">
                  ⚠️ Périmètre &amp; Limites Déontologiques
                </strong>
                <p className="text-amber-800 dark:text-amber-300">
                  Mon accompagnement relève de l&apos;ingénierie comportementale et de la psychoéducation. Il ne se substitue pas à un suivi médical ou psychiatrique (dépressions sévères, troubles psychotiques, addictions chimiques lourdes, TOC ou TCA sévères). En cas de besoin, je vous orienterai avec bienveillance vers nos confrères spécialisés.
                </p>
              </div>

              {/* APPROCHES & HADITH */}
              <div className="space-y-3">
                <strong className="text-[var(--text-primary)] block font-heading">
                  Approches &amp; Méthodes BLF
                </strong>
                <p>
                  Une alliance rigoureuse entre psychoéducation neurobiologique (régulation vagale, désamorçage de l&apos;amygdale), psychologie islamique classique (Tazkiyat An-Nafs, Al-Balkhi, Ibn al-Qayyim), médecine prophétique du rythme circadien et sanctuarisation spatiale (Tahara 360°).
                </p>

                <div className="p-4 rounded-xl bg-[#087B53]/10 border-l-4 border-[#087B53] space-y-1">
                  <p className="font-serif italic text-[var(--text-primary)] text-xs">
                    « Le Prophète (ﷺ) a dit : &ldquo;Celui qui soulage un croyant d&apos;une affliction de ce bas-monde, Allah le soulagera d&apos;une affliction au Jour du Jugement ; et celui qui facilite les choses à une personne en difficulté, Allah lui facilitera les choses dans ce monde et dans l&apos;Au-delà.&rdquo; »
                  </p>
                  <span className="block text-[10px] font-mono font-bold text-[#087B53] dark:text-[#34D399]">
                    — Rapporté par l&apos;Imam Muslim
                  </span>
                </div>
              </div>

              {/* MODALITÉS & TARIF SOLIDAIRE */}
              <div className="pt-2 border-t border-[var(--border)] grid grid-cols-1 md:grid-cols-2 gap-4 text-[11.5px]">
                <div>
                  <strong className="text-[var(--text-primary)] block mb-1">Modalités pratiques</strong>
                  <p>Séances de 45 min en visio/téléphone ou 1h15 à domicile. Prise de rendez-vous en ligne ou par téléphone au <strong>06 77 55 95 72</strong> (Lun-Ven 9h30 - 18h30).</p>
                </div>
                <div>
                  <strong className="text-[var(--text-primary)] block mb-1">Tarif solidaire</strong>
                  <p>Un quota mensuel de consultations à tarif social est réservé pour les étudiants et personnes en fragilité financière. N&apos;hésitez pas à nous en faire part préalablement.</p>
                </div>
              </div>

            </div>
          </details>
        </div>

      </div>
    </div>
  );
}
