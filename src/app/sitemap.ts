import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://briserlesfrontieres.fr";

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/methode", priority: 0.9 },
    { path: "/methode/clarifier", priority: 0.85 },
    { path: "/methode/organiser", priority: 0.85 },
    { path: "/methode/maitriser", priority: 0.85 },
    { path: "/methode/energiser", priority: 0.85 },
    { path: "/methode/stabiliser", priority: 0.85 },
    { path: "/observatoire", priority: 0.9 },
    { path: "/oeth", priority: 0.9 },
    { path: "/conditions-generales", priority: 0.4 },
    { path: "/politique-confidentialite", priority: 0.4 },
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));
}
