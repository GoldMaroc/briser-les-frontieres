import { MetadataRoute } from "next";
import { articles } from "@/data/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://briserlesfrontieres.fr";

  const staticRoutes = [
    "",
    "/methode",
    "/science",
    "/services/b2b",
    "/services/b2g",
    "/oeth",
    "/particuliers",
    "/a-propos",
    "/offres",
    "/prix",
    "/audit",
    "/rendez-vous",
    "/temoignages",
    "/articles",
    "/contact",
    "/conditions-generales",
    "/politique-confidentialite",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : route === "/oeth" || route === "/methode" ? 0.9 : 0.8,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...articleRoutes];
}
