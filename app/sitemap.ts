import type { MetadataRoute } from "next";
import { projects, activeCategories, categoryInfo } from "@/content/projects";
import { pages } from "@/lib/site";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...pages.map((p) => ({ url: `${base}${p.href}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...activeCategories().map((c) => ({ url: `${base}/projects/category/${categoryInfo[c].slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
