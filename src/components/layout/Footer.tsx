import Link from "next/link";
import Image from "next/image";
import ArrowIcon from "@/components/ui/ArrowIcon";

const footerMethode = [
  { href: "/methode", label: "La Méthode C.O.M.E.S." },
  { href: "/science", label: "Socle Scientifique" },
  { href: "/audit", label: "Diagnostic Cognitif" },
  { href: "/articles", label: "Ressources & Études" },
  { href: "/a-propos", label: "Mounir BYAR & Kosmos Academy" },
];

const footerServices = [
  { href: "/services/b2b", label: "Entreprises (B2B)" },
  { href: "/services/b2g", label: "Institutions (B2G)" },
  { href: "/oeth", label: "Simulateur OETH (30 %)" },
  { href: "/particuliers", label: "Particuliers (Life-Reset SAP)" },
  { href: "/prix", label: "Tarifs & Modélisation" },
  { href: "/temoignages", label: "Retours & Impact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1128] border-t border-white/10 text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-start">
          
          {/* Colonne 1 - Marque & Statut Officiel */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/15">
              <Image src="/logo_blf.png" alt="Logo Briser les Frontières" width={28} height={28} className="object-contain" />
              <span className="text-sm font-extrabold font-heading tracking-wider uppercase text-white">
                Briser les Frontières
              </span>
            </div>

            <p className="font-heading font-extrabold text-xl text-white tracking-tight leading-snug">
              L&apos;Ingénierie de la{" "}
              <span className="text-[#34D399]">Souveraineté Cognitive</span>
            </p>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Ergonomie cognitive, prévention des Risques Psychosociaux (RPS) et réactivation organisationnelle.
              Méthode propriétaire <strong>C.O.M.E.S.</strong> (INPI) &amp; Protocole <strong>Life-Reset</strong>.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#087B53]/25 border border-[#34D399]/30 text-[#34D399] font-semibold">
                Consultant TIH · RQTH à vie
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/15 text-slate-300">
                SIREN 513 852 020
              </span>
            </div>
          </div>

          {/* Colonne 2 - La Méthode */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Méthodologie
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {footerMethode.map((item) => (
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

          {/* Colonne 3 - Services B2B / B2G / SAP */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Solutions &amp; Offres
            </h4>
            <ul className="space-y-2.5 text-xs font-sans">
              {footerServices.map((item) => (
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

          {/* Colonne 4 - Contact & Simulateur */}
          <div className="space-y-4">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E2BA6E] font-bold mb-5 font-mono">
              Contact Direct
            </h4>
            <div className="space-y-1.5 text-xs text-slate-300 font-sans">
              <p>1 Rue Charles Marq, 51100 Reims</p>
              <p>Interventions France entière (B2B / B2G)</p>
              <p>
                Tél :{" "}
                <a href="tel:+33615177702" className="text-white font-semibold hover:text-[#34D399]">
                  06 15 17 77 02
                </a>
              </p>
              <p>
                Email :{" "}
                <a href="mailto:contact@briserlesfrontieres.fr" className="text-white font-semibold hover:text-[#34D399]">
                  contact@briserlesfrontieres.fr
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-2.5 pt-2">
              <Link
                href="/oeth#simulateur"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Simuler ma Déduction OETH</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/rendez-vous"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-heading font-semibold uppercase tracking-wider transition-all"
              >
                <span>Prendre Rendez-vous</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bas de page légal */}
        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-400">
          <div>
            © {new Date().getFullYear()} Briser les Frontières (Mounir BYAR) — SIREN 513 852 020 · OSP NOVA · Tous droits réservés.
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
