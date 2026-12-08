import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { articles } from "@/content/blog";
import { towns } from "@/content/towns";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/gum-club`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/firewood-delivery`, changeFrequency: "monthly", priority: 0.8 },
    ...towns.map((t) => ({ url: `${siteUrl}/firewood-delivery/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.6 },
    ...articles.map((a) => ({ url: `${siteUrl}/blog/${a.slug}`, lastModified: a.published, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
