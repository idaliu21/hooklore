import type { MetadataRoute } from "next";
import { getAllPatterns, getAllTags, getPatternsByTag, isIndexableTagCount } from "@/lib/data";
import { SITE_URL, absoluteUrl } from "@/lib/site";

// Emitted as a file at build time — see the note in robots.ts.
export const dynamic = "force-static";

/** A stable reference date so home/tag lastmod doesn't churn on every build. */
function latestUpdate(patterns: ReturnType<typeof getAllPatterns>): Date {
  let max = 0;
  for (const p of patterns) {
    const t = Date.parse(p.updatedAt || p.createdAt || "");
    if (!Number.isNaN(t) && t > max) max = t;
  }
  return max ? new Date(max) : new Date(0);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const patterns = getAllPatterns();
  const tags = getAllTags().filter((t) => isIndexableTagCount(t.count));
  const siteLastMod = latestUpdate(patterns);

  const patternUrls: MetadataRoute.Sitemap = patterns.map((p) => {
    // Feed product photos to Google Images (visual-traffic goal).
    const images = (p.productPhotos.length ? p.productPhotos : p.allImages)
      .slice(0, 8)
      .map((img) => absoluteUrl(img.full || img.medium));

    return {
      url: absoluteUrl(`/pattern/${p.slug}`),
      lastModified: latestUpdate([p]),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      ...(images.length ? { images } : {}),
    };
  });

  const tagUrls: MetadataRoute.Sitemap = tags.map((t) => ({
    url: absoluteUrl(`/tag/${t.slug}`),
    lastModified: latestUpdate(getPatternsByTag(t.slug)),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: siteLastMod,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/about"),
      lastModified: siteLastMod,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    ...patternUrls,
    ...tagUrls,
  ];
}
