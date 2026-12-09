import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-10 space-y-5 text-xs">
        {/* Ligne 1 : Identité, adresse, coordonnées, SIREN */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2.5 text-white font-heading font-bold tracking-wider uppercase">
              <Image
                src="/logo_blf.png"
                alt="Logo Briser les Frontières"
                width={22}
                height={22}
                className="object-contain"
              />
              <span>{SITE_CONFIG.brand}</span>
            </span>
            <span className="text-slate-400">·</span>
            <span>{SITE_CONFIG.founder}</span>
            <span className="text-slate-400">·</span>
            <span>{SITE_CONFIG.zone}</span>
            <span className="text-slate-400">·</span>
            <span>{SITE_CONFIG.address}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={SITE_CONFIG.phoneHref} className="text-white font-semibold hover:text-[#E2BA6E] transition-colors">
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors">
              {SITE_CONFIG.email}
            </a>
            <span className="font-mono text-slate-400">SIREN {SITE_CONFIG.siren}</span>
          </div>
        </div>

        {/* Ligne 2 : Copyright, Brochure B2B (4 p.), Mentions légales, RGPD */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-slate-400">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brand} — Tous droits réservés.</p>
          <nav aria-label="Liens légaux" className="flex flex-wrap items-center gap-6">
            <Link href="/observatoire" className="hover:text-white transition-colors">
              Observatoire &amp; Données
            </Link>
            <a
              href={SITE_CONFIG.brochurePdfPath}
              download
              className="text-[#E2BA6E] hover:text-white transition-colors font-medium"
            >
              Brochure complète (6 p. · PDF)
            </a>
            <Link href="/conditions-generales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-white transition-colors">
              RGPD
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
