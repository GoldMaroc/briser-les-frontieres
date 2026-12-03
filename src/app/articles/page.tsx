import { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Ressources & Études — Neuro-Ergonomie, C.O.M.E.S. & OETH",
  description:
    "Analyses scientifiques et guides pratiques : fin de l'écrêtement OETH (Art. D5212-22), théorie de la charge cognitive (Sweller), Kaplan ART, insertion B2G et Protocole Life-Reset SAP.",
};

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-[1280px] mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-[#087B53]/10 border border-[#087B53]/30 text-[#087B53] dark:text-[#34D399] font-mono text-[11px] font-bold uppercase tracking-wider">
            RESSOURCES &amp; ANALYSES SCIENTIFIQUES
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 dark:text-white tracking-tight">
            Études, Neuro-Ergonomie &amp; Ingénierie OETH
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Décryptages réglementaires (OETH, Art. D5212-22, Art. L1222-9) et fondements cognitifs pour DRH, DAF, institutions publiques et particuliers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              href={`/articles/${article.slug}`}
              key={article.slug}
              className="group p-7 rounded-2xl bg-white dark:bg-[#0D1B2A] border-2 border-slate-200 dark:border-white/10 hover:border-[#087B53] dark:hover:border-[#E2BA6E] transition-all shadow-xs hover:shadow-md flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] font-bold">
                    {article.category}
                  </span>
                  <span className="text-slate-500">{article.readTime}</span>
                </div>

                <h2 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-[#087B53] dark:group-hover:text-[#E2BA6E] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {article.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between text-xs font-mono font-bold text-[#087B53] dark:text-[#E2BA6E]">
                <span>Lire l&apos;étude</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
