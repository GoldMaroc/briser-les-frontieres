import Link from "next/link";
import Image from "next/image";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { SITE_CONFIG } from "@/lib/siteConfig";

const footerNavigation = [
  { href: "/#constat", label: "Le Constat Terrain" },
  { href: "/#pilote", label: "Intervention Pilote (48 h)" },
  { href: "/#methode", label: "Méthode propriétaire C.O.M.E.S." },
  { href: "/#intervenant", label: "Qui intervient ?" },
];

const footerSolutions = [
  { href: "/oeth", label: "Éligibilité & Simulateur OETH (30 %)" },
  { href: "/rendez-vous", label: "Échange de cadrage gratuit (15 min)" },
  { href: "/contact", label: "Contact direct DAF / DRH" },
  { href: "/conditions-generales", label: "Mentions légales & CGV" },
  { href: "/politique-confidentialite", label: "Confidentialité (RGPD)" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#050914] border-t border-white/10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[900px] h-[260px] rounded-full bg-gradient-to-r from-[#087B53]/45 via-[#34D399]/30 to-[#E2BA6E]/35 blur-[110px]"
      />

      {/* Bandeau institutionnel */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none border-b border-white/10 py-5 overflow-hidden opacity-45"
      >
        <div className="animate-footer-marquee flex items-center gap-12 font-heading font-black text-3xl sm:text-5xl tracking-[-0.04em] uppercase whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white/50 to-white/5">
          <span>BRISER LES FRONTIÈRES</span>
          <span className="text-[#34D399]/60">·</span>
          <span>MÉTHODE PROPRIÉTAIRE C.O.M.E.S.</span>
          <span className="text-[#E2BA6E]/60">·</span>
          <span>ÉLIGIBILITÉ OETH 30 % HT</span>
          <span className="text-[#34D399]/60">·</span>
          <span>PRÉVENTION RPS &amp; DUERP</span>
          <span className="text-[#E2BA6E]/60">·</span>
          <span>BRISER LES FRONTIÈRES</span>
          <span className="text-[#34D399]/60">·</span>
          <span>MÉTHODE PROPRIÉTAIRE C.O.M.E.S.</span>
          <span className="text-[#E2BA6E]/60">·</span>
          <span>ÉLIGIBILITÉ OETH 30 % HT</span>
          <span className="text-[#34D399]/60">·</span>
          <span>PRÉVENTION RPS &amp; DUERP</span>
        </div>
      </div>

      <div className="relative z-10 w-full px-6 lg:px-14 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          {/* Colonne 1 - Marque & Logo Officiel */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/15">
              <Image
                src="/logo_blf.png"
                alt="Logo Briser les Frontières"
                width={28}
                height={28}
                className="object-contain"
              />
              <span className="text-sm font-extrabold font-heading tracking-wider uppercase text-white">
                {SITE_CONFIG.brand}
              </span>
            </div>

            <p className="font-heading font-extrabold text-xl text-white tracking-tight leading-snug">
              Intervention opérationnelle &amp;{" "}
              <span className="text-[#34D399]">prévention RPS en PME</span>
            </p>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Réduction de la surcharge mentale, structuration de l&apos;organisation du travail et conformité DUERP
              (art. L4121-1 à L4121-3). <strong>Méthode propriétaire C.O.M.E.S.</strong> &amp; <strong>Grille Score 24</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#087B53]/25 border border-[#34D399]/30 text-[#34D399] font-semibold">
                Méthode propriétaire C.O.M.E.S.
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">
                SIREN {SITE_CONFIG.siren}
              </span>
            </div>
          </div>

          {/* Colonne 2 - Démarche B2B */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Démarche PME
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors flex items-center gap-2 group py-0.5"
                  >
                    <ArrowIcon className="w-3 h-3 text-[#34D399] transition-transform duration-200 group-hover:translate-x-1" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 - Outils & Cadre Légal */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Outils &amp; Cadre Légal
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {footerSolutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors flex items-center gap-2 group py-0.5"
                  >
                    <ArrowIcon className="w-3 h-3 text-[#34D399] transition-transform duration-200 group-hover:translate-x-1" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 - Contact Direct & Plaquettes PDF */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Contact Direct
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300 font-sans">
              <p>{SITE_CONFIG.address}</p>
              <p>{SITE_CONFIG.zone}</p>
              <p>
                Tél :{" "}
                <a href={SITE_CONFIG.phoneHref} className="text-white font-semibold hover:text-[#34D399]">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                Email :{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="text-white font-semibold hover:text-[#34D399]">
                  {SITE_CONFIG.email}
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/rendez-vous"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-100 text-[#050914] text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Échange gratuit (15 min)</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/oeth#simulateur"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-heading font-semibold uppercase tracking-wider transition-all"
              >
                <span>Simulateur OETH (30 % HT)</span>
              </Link>
              <a
                href={SITE_CONFIG.brochurePdfPath}
                download
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#E2BA6E]/40 bg-[#E2BA6E]/10 hover:bg-[#E2BA6E]/20 text-[#E2BA6E] text-xs font-heading font-bold uppercase tracking-wider transition-all"
              >
                <span>↓ Brochure B2B (4 pages · PDF)</span>
              </a>
              <a
                href={SITE_CONFIG.trifoldPdfPath}
                download
                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full border border-white/15 hover:bg-white/10 text-slate-200 text-[11px] font-mono font-semibold uppercase tracking-wider transition-all"
              >
                <span>↓ Plaquette 3 Volets (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Signature monumentale */}
        <div className="mt-14 pt-6 border-t border-white/10 select-none overflow-hidden">
          <div className="font-heading font-black text-[clamp(2.2rem,9.2vw,8.5rem)] leading-[0.88] tracking-[-0.045em] text-center uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/95 via-white/75 to-white/25">
            BRISER LES FRONTIÈRES
          </div>
        </div>

        {/* Bas de page légal */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} {SITE_CONFIG.brand} ({SITE_CONFIG.founder}) — SIREN {SITE_CONFIG.siren} · Méthode propriétaire C.O.M.E.S. · Tous droits réservés.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/conditions-generales" className="hover:text-white transition-colors">
              Mentions Légales &amp; CGV
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-white transition-colors">
              Confidentialité (RGPD)
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
