"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/#constat", label: "Le constat" },
  { href: "/#offre-pilote", label: "L'offre pilote" },
  { href: "/#methode", label: "Méthode & OETH" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E5E2DC]">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        {/* Gauche : Identité typographique sobre */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] rounded"
        >
          <span
            aria-hidden="true"
            className="w-2 h-2 bg-[#B88A65] shrink-0 transition-transform duration-200 group-hover:scale-110"
          />
          <span className="font-heading font-bold text-[13px] sm:text-[14px] tracking-[0.16em] uppercase text-[#0B192C] whitespace-nowrap">
            BRISER LES FRONTIÈRES
          </span>
        </Link>

        {/* Centre : 3 ancres uniquement */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#475569] hover:text-[#0B192C] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Droite : 1 seul bouton CTA clair */}
        <div className="hidden md:flex items-center">
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#0B192C] hover:bg-[#172B47] text-[#FFFFFF] text-[13px] font-heading font-semibold tracking-wide transition-colors whitespace-nowrap"
          >
            Réserver 15 min
          </Link>
        </div>

        {/* Menu Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="md:hidden p-2 rounded-md border border-[#E5E2DC] text-[#0B192C] hover:border-[#0B192C] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Tiroir mobile épuré */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E2DC] bg-[#FFFFFF] px-5 py-5 space-y-4">
          <nav aria-label="Navigation mobile" className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-[15px] font-medium text-[#0B192C] py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E5E2DC]">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-md bg-[#0B192C] text-[#FFFFFF] text-[14px] font-heading font-semibold"
            >
              Réserver 15 min
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
