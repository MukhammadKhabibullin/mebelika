import type { MetadataRoute } from "next";
import { kitchens, projects } from "@/app/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!configuredUrl) return [];

  const baseUrl = configuredUrl.replace(/\/$/, "");
  const routes = [
    "", "/catalog", "/projects", "/about", "/contacts", "/privacy",
    ...kitchens.map((kitchen) => `/catalog/${kitchen.slug}`),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];
  return routes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date(), changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
