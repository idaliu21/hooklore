import type { Pattern, TagInfo } from "./types";
import patternsJson from "@/content/patterns.json";

const patterns: Pattern[] = patternsJson as Pattern[];

export function getAllPatterns(): Pattern[] {
  return patterns;
}

export function getPatternBySlug(slug: string): Pattern | undefined {
  return patterns.find((p) => p.slug === slug);
}

export function getPatternsByTag(tag: string): Pattern[] {
  return patterns.filter((p) => p.tags.includes(tag));
}

export function getAllTags(): TagInfo[] {
  const tagCounts = new Map<string, number>();
  for (const p of patterns) {
    for (const t of p.tags) {
      tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
    }
  }
  return Array.from(tagCounts.entries())
    .map(([slug, count]) => ({
      slug,
      label: slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" "),
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Tag pages with fewer than this many patterns are kept crawlable (links pass
 * equity) but `noindex` — a 1–2 item listing is near-duplicate thin content that
 * would otherwise bloat the index. Raise/lower to tune what gets indexed. The
 * sitemap uses the same cut-off, so it never lists a noindexed URL.
 */
const MIN_INDEXABLE_TAG_COUNT = 3;

export function isIndexableTagCount(count: number): boolean {
  return count >= MIN_INDEXABLE_TAG_COUNT;
}

export function getAllSlugs(): string[] {
  return patterns.map((p) => p.slug);
}

/**
 * Patterns most related to the given one, ranked by number of shared tags.
 * Falls back to most-recent patterns when the source has no tags, so the
 * "Related patterns" internal-linking block is never empty.
 */
export function getRelatedPatterns(slug: string, limit = 6): Pattern[] {
  const source = getPatternBySlug(slug);
  if (!source) return [];

  const sourceTags = new Set(source.tags);
  const scored = patterns
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      pattern: p,
      shared: p.tags.filter((t) => sourceTags.has(t)).length,
    }));

  const related = scored
    .filter((s) => s.shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .map((s) => s.pattern);

  if (related.length >= limit) return related.slice(0, limit);

  // Top up with other patterns so the section always has content.
  const fillers = patterns.filter(
    (p) => p.slug !== slug && !related.includes(p)
  );
  return [...related, ...fillers].slice(0, limit);
}
