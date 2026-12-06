import { Metadata } from "next";
import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Étude introuvable" };

  return {
    title: `${article.title} | Briser les Frontières`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      publishedTime: article.publishedAt,
      authors: ["Mounir BYAR"],
    },
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <article className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-16 sm:py-24 px-4 sm:px-6 lg:px-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <Link
          href="/articles"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#087B53] dark:text-[#34D399] hover:underline"
        >
          ← Retour aux ressources
        </Link>

        <header className="space-y-4 border-b border-[var(--border)] pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-[#087B53]/10 text-[#087B53] dark:text-[#34D399] font-bold">
              {article.category}
            </span>
            <span className="text-slate-500">Lecture : {article.readTime}</span>
            <span className="text-slate-500">Par Mounir BYAR (Briser les Frontières)</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {article.description}
          </p>
        </header>

        <div
          className="prose prose-slate dark:prose-invert max-w-none space-y-5 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 [&_h2]:font-heading [&_h2]:font-extrabold [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:text-slate-900 dark:[&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="mt-12 p-7 rounded-3xl bg-[#0A1128] text-white border border-white/15 space-y-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#34D399] font-bold">
            PASSER À L&apos;ACTION
          </span>
          <h3 className="font-heading font-extrabold text-xl sm:text-2xl">
            Évaluez votre impact cognitif &amp; votre déduction OETH
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Calculez instantanément votre économie OETH (30 % HT via Art. D5212-22) ou réservez votre audit initial (payant, 100 % déduit en cas de poursuite avec la méthode C.O.M.E.S.).
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/oeth#simulateur"
              className="px-6 py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              Simuler ma déduction OETH
            </Link>
            <Link
              href="/rendez-vous"
              className="px-6 py-3 rounded-full border border-white/25 hover:bg-white/10 text-white text-xs font-heading font-bold uppercase tracking-wider"
            >
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
