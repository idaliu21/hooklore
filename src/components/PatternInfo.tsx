import type { PatternMeta } from "@/lib/types";
import { AFFILIATE_ENABLED, affiliateUrl } from "@/lib/affiliate";

function hasSpecs(meta: PatternMeta): boolean {
  return Boolean(
    meta.difficulty ||
      meta.hookSize ||
      meta.yarnWeight ||
      meta.finishedSize ||
      meta.estimatedTime ||
      (meta.materials && meta.materials.length)
  );
}

/** "At a glance" info block: intro + spec grid + materials + abbreviations. */
export function PatternInfo({ meta }: { meta?: PatternMeta }) {
  if (!meta) return null;
  if (!meta.intro && !hasSpecs(meta) && !meta.abbreviationsUsed?.length) return null;

  // Hook, yarn and size come from the original post. When the designer left one
  // out, say so: readers (and AI assistants) otherwise can't tell "not given"
  // from "missing on this page".
  const specs: { label: string; value?: string; fromDesigner?: boolean }[] = [
    { label: "Difficulty", value: meta.difficulty },
    { label: "Hook", value: meta.hookSize, fromDesigner: true },
    { label: "Yarn", value: meta.yarnWeight, fromDesigner: true },
    { label: "Finished size", value: meta.finishedSize, fromDesigner: true },
    { label: "Time", value: meta.estimatedTime },
  ].filter((s) => s.value || s.fromDesigner);

  return (
    <section className="mt-6 rounded-xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm">
      {meta.intro && (
        <p className="text-stone-700 leading-relaxed">{meta.intro}</p>
      )}

      {specs.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
          {specs.map((s) => (
            <div key={s.label}>
              <dt className="text-[11px] uppercase tracking-wider text-stone-400">
                {s.label}
              </dt>
              {s.value ? (
                <dd className="text-sm font-medium text-stone-800">{s.value}</dd>
              ) : (
                <dd className="text-sm text-stone-500">Not stated by the designer</dd>
              )}
            </div>
          ))}
        </dl>
      )}

      {meta.materials && meta.materials.length > 0 && (
        <div className="mt-4">
          <p className="text-[11px] uppercase tracking-wider text-stone-400 mb-1.5">
            Materials
          </p>
          <ul className="text-sm text-stone-700 space-y-1.5">
            {meta.materials.map((m, i) => (
              <li key={i} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="select-none text-stone-300">
                  •
                </span>
                {AFFILIATE_ENABLED ? (
                  <a
                    href={affiliateUrl(m)}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    className="group inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
                  >
                    <span className="underline decoration-amber-300 underline-offset-2 group-hover:text-amber-800 group-hover:decoration-amber-500">
                      {m}
                    </span>
                    <span className="whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-1.5 py-px text-[10px] font-medium text-amber-700 group-hover:bg-amber-100">
                      Amazon&nbsp;↗
                    </span>
                  </a>
                ) : (
                  m
                )}
              </li>
            ))}
          </ul>
          {AFFILIATE_ENABLED && (
            <p className="mt-2 text-[11px] leading-snug text-stone-400">
              As an Amazon Associate, Hooklore earns from qualifying purchases.
              Links open Amazon — a matching product or search results.
            </p>
          )}
        </div>
      )}

      {meta.abbreviationsUsed && meta.abbreviationsUsed.length > 0 && (
        <p className="mt-4 text-xs text-stone-500">
          <span className="uppercase tracking-wider text-stone-400">Stitches used: </span>
          {meta.abbreviationsUsed.join(", ")}
        </p>
      )}

      {meta.terms?.includes("no_commercial") && (
        <p className="mt-4 text-xs text-stone-500">
          <span className="uppercase tracking-wider text-stone-400">Designer&rsquo;s terms: </span>
          personal use only. Please don&rsquo;t sell items made from this pattern.
        </p>
      )}
    </section>
  );
}
