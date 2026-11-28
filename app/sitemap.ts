import type { MetadataRoute } from "next";
import { type Article, articlePath, readArticles } from "@/lib/articles";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base: URL | undefined = siteUrl;
  if (!base) return [];

  return [
    { url: base.href },
    ...readArticles().map(({ slug }: Article): MetadataRoute.Sitemap[number] => ({
      url: new URL(articlePath(slug), base).href,
    })),
  ];
}
