import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0B192C] text-[#FFFFFF] border-t border-white/10">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="w-2 h-2 bg-[#B88A65]" />
              <span className="font-heading font-bold text-[13px] tracking-[0.16em] uppercase text-[#FFFFFF]">
                BRISER LES FRONTIÈRES
              </span>
            </div>
            <p className="text-[14px] text-slate-300">
              Mounir Byar — Reims (Marne, Grand Est) · SIREN 513 852 020
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[13px] text-slate-300">
            <a href="tel:+33615177702" className="hover:text-[#FFFFFF] transition-colors">
              06 15 17 77 02
            </a>
            <a
              href="mailto:contact@briserlesfrontieres.fr"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              contact@briserlesfrontieres.fr
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-slate-400">
          <p>© {new Date().getFullYear()} Briser les Frontières — Tous droits réservés.</p>
          <nav aria-label="Liens légaux et documents" className="flex flex-wrap items-center gap-6">
            <a
              href="/downloads/Briser-les-Frontieres-Brochure-2026-2027.pdf"
              download
              className="text-[#B88A65] hover:text-[#FFFFFF] transition-colors"
            >
              Brochure B2B (PDF · 4 p.)
            </a>
            <a
              href="/downloads/Briser-les-Frontieres-Plaquette-3-Volets-2026-2027.pdf"
              download
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Plaquette 3 volets (PDF)
            </a>
            <Link href="/conditions-generales" className="hover:text-[#FFFFFF] transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-[#FFFFFF] transition-colors">
              Politique de confidentialité (RGPD)
            </Link>
            <Link href="/oeth" className="hover:text-[#FFFFFF] transition-colors">
              Simulateur OETH
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
