"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ArrowIcon from "@/components/ui/ArrowIcon";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navSteps = [
  { href: "/methode", label: "La Méthode" },
  { href: "/services/b2b", label: "Entreprises" },
  { href: "/services/b2g", label: "Institutions" },
  { href: "/oeth", label: "Déduction OETH" },
  { href: "/particuliers", label: "Particuliers" },
  { href: "/a-propos", label: "À propos" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-[80] w-full bg-[var(--bg)]/90 backdrop-blur-xl border-b border-[var(--border)] shadow-[0_4px_20px_rgba(10,17,40,0.04)] transition-colors duration-280">
      <div className="w-full px-4 sm:px-8 lg:px-14 h-[72px] sm:h-[76px] flex items-center justify-between gap-3 sm:gap-6">
        
        {/* GAUCHE : Logo Médaillon + Baseline Officielle */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087B53] dark:focus-visible:ring-[#E2BA6E] rounded-full py-1 shrink min-w-0"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#087B53]/40 dark:border-[#E2BA6E]/60 bg-[var(--surface)] flex items-center justify-center shrink-0 shadow-xs group-hover:border-[#087B53] dark:group-hover:border-[#E2BA6E] transition-all duration-300">
            <Image
              src="/logo_blf.png"
              alt="Logo Briser les Frontières"
              fill
              sizes="40px"
              priority
              className="object-contain p-1"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-extrabold text-[11.5px] sm:text-[13.5px] tracking-[0.10em] sm:tracking-[0.14em] uppercase text-[var(--text-primary)] group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors leading-none truncate">
              BRISER LES FRONTIÈRES
            </span>
            <span className="text-[8.5px] sm:text-[10px] font-mono tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#087B53] dark:text-[#E2BA6E] font-bold leading-none mt-1 sm:mt-1.5">
              <span className="sm:hidden">Souveraineté Cognitive</span>
              <span className="hidden sm:inline">Ingénierie de la Souveraineté Cognitive</span>
            </span>
          </div>
        </Link>

        {/* CENTRE : Navigation Principale Desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden xl:flex items-center gap-6 shrink-0"
        >
          {navSteps.map((step) => {
            const isActive =
              pathname === step.href ||
              (step.href === "/methode" && (pathname === "/fondements" || pathname === "/protocole"));
            return (
              <Link
                key={step.href}
                href={step.href}
                className={`relative text-[12px] tracking-wider uppercase transition-colors duration-200 py-1 font-heading whitespace-nowrap ${
                  isActive
                    ? "text-[#087B53] dark:text-[#E2BA6E] font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-semibold"
                }`}
              >
                {step.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavStep"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#087B53] dark:bg-[#E2BA6E]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* DROITE : Actions Desktop */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <ThemeToggle />

          <Link
            href="/rendez-vous"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:border-[#087B53] text-[var(--text-primary)] text-[11px] font-heading font-bold uppercase tracking-wider transition-all duration-200 shadow-xs whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#087B53] dark:bg-[#34D399]" />
            <span>Prendre RDV</span>
          </Link>

          <Link
            href="/oeth#simulateur"
            className="group inline-flex items-center gap-1 select-none active:scale-[0.97] transition-transform duration-200 whitespace-nowrap"
          >
            <span className="h-[38px] px-4 rounded-full bg-[#087B53] group-hover:bg-[#065F41] text-white dark:bg-white dark:text-[#050914] dark:group-hover:bg-slate-100 text-[11px] font-heading font-bold uppercase tracking-wider inline-flex items-center transition-colors shadow-sm">
              Simuler OETH
            </span>
            <span
              aria-hidden="true"
              className="relative w-[38px] h-[38px] rounded-full bg-[#087B53] group-hover:bg-[#065F41] text-white dark:bg-white dark:text-[#050914] inline-flex items-center justify-center overflow-hidden shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 shadow-sm"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[150%] group-hover:-translate-y-[150%]">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </Link>
        </div>

        {/* CONTROLES MOBILE & TABLETTE */}
        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 sm:p-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[#087B53] transition-colors focus:outline-none focus:ring-2 focus:ring-[#087B53] flex items-center justify-center shadow-xs"
            aria-label={mobileMenuOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="xl:hidden border-b border-[var(--border)] bg-[var(--bg)] px-5 py-6 space-y-4 shadow-2xl overflow-hidden"
          >
            <nav className="flex flex-col space-y-1.5 font-heading uppercase text-xs tracking-wider">
              {navSteps.map((step) => {
                const isActive = pathname === step.href;
                return (
                  <Link
                    key={step.href}
                    href={step.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2.5 px-3.5 rounded-xl transition-all ${
                      isActive
                        ? "bg-[#087B53]/15 text-[#087B53] dark:text-[#E2BA6E] font-bold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] font-semibold"
                    }`}
                  >
                    {step.label}
                  </Link>
                );
              })}
              <Link
                href="/audit"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] font-semibold"
              >
                Auto-Évaluation Cognitive
              </Link>
              <Link
                href="/articles"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface)] hover:text-[var(--text-primary)] font-semibold"
              >
                Ressources & Études
              </Link>
            </nav>

            <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2.5">
              <Link
                href="/rendez-vous"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full border-2 border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] text-center text-xs font-heading font-bold uppercase tracking-wider shadow-xs"
              >
                Prendre Rendez-vous
              </Link>
              <Link
                href="/oeth#simulateur"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white dark:bg-[#E2BA6E] dark:text-[#0A1128] text-center text-xs font-heading font-bold uppercase tracking-wider shadow-md"
              >
                Simuler ma Déduction OETH →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
