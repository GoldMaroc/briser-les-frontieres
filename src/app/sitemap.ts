import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://briserlesfrontieres.fr";

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/oeth", priority: 0.9 },
    { path: "/rendez-vous", priority: 0.9 },
    { path: "/contact", priority: 0.8 },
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
