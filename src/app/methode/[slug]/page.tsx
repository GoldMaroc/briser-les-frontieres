import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COMES_PILLARS,
  getComesPillarBySlug,
} from "@/data/comesPillarsData";
import ComesPillarView from "@/components/methode/ComesPillarView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COMES_PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getComesPillarBySlug(slug);
  if (!pillar) {
    return {
      title: "Méthode C.O.M.E.S. — Briser les Frontières",
    };
  }
  return {
    title: pillar.seoTitle,
    description: pillar.seoDescription,
    openGraph: {
      title: pillar.seoTitle,
      description: pillar.seoDescription,
      images: [{ url: pillar.heroImage, alt: pillar.heroImageAlt }],
    },
  };
}

export default async function MethodePillarPage({ params }: PageProps) {
  const { slug } = await params;
  const pillar = getComesPillarBySlug(slug);
  if (!pillar) {
    notFound();
  }
  return <ComesPillarView pillar={pillar} />;
}
