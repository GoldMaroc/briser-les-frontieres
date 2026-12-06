"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navSteps = [
  { href: "/#pilote", label: "Intervention Pilote" },
  { href: "/#methode", label: "Méthode" },
  { href: "/observatoire", label: "Observatoire" },
  { href: "/oeth", label: "OETH −30 %" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-[80] w-full bg-[var(--bg)]/95 backdrop-blur-xl border-b border-[var(--border)] transition-colors duration-200">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* 1. LOGO À GAUCHE */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087B53] rounded-full py-1 shrink-0"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#087B53]/35 dark:border-[#E2BA6E]/50 bg-[var(--surface)] flex items-center justify-center shrink-0">
            <Image
              src="/logo_blf.png"
              alt="Logo Briser les Frontières"
              fill
              sizes="36px"
              priority
              className="object-contain p-1"
            />
          </div>
          <span className="font-heading font-extrabold text-[13px] sm:text-[14px] tracking-[0.14em] uppercase text-[var(--text-primary)] group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors">
            BRISER LES FRONTIÈRES
          </span>
        </Link>

        {/* 2. TROIS LIENS AU CENTRE */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-8">
          {navSteps.map((step) => {
            const isActive = pathname === step.href;
            return (
              <Link
                key={step.href}
                href={step.href}
                className={`text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#087B53] dark:text-[#E2BA6E] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {step.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. UN SEUL CTA À DROITE */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#0B192C] hover:bg-[#087B53] dark:bg-white dark:text-[#0B192C] dark:hover:bg-slate-200 text-white text-[12px] font-heading font-bold tracking-wide transition-colors whitespace-nowrap"
          >
            Échange gratuit 15 min
          </Link>
        </div>

        {/* MOBILE TOGGLE */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* MENU MOBILE SOBRE */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-4">
              {navSteps.map((step) => (
                <Link
                  key={step.href}
                  href={step.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold text-[var(--text-primary)] py-1"
                >
                  {step.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#0B192C] dark:bg-white dark:text-[#0B192C] text-white text-xs font-heading font-bold tracking-wide"
              >
                Échange gratuit 15 min
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
