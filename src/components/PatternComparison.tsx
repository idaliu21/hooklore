import Link from "next/link";
import type { Pattern } from "@/lib/types";

/** Side-by-side specs for a category page, so readers can pick without opening each pattern. */
export function PatternComparison({
  patterns,
  label,
}: {
  patterns: Pattern[];
  label: string;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold text-stone-900">
        {`Compare ${label} patterns`}
      </h2>
      <p className="mt-1 mb-4 text-sm text-stone-500">
        A dash means the designer did not state it.
      </p>
      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-stone-50 text-xs text-stone-500">
            <tr>
              <th scope="col" className="px-4 py-2 font-medium">Pattern</th>
              <th scope="col" className="px-4 py-2 font-medium">Difficulty</th>
              <th scope="col" className="px-4 py-2 font-medium">Hook</th>
              <th scope="col" className="px-4 py-2 font-medium">Yarn</th>
              <th scope="col" className="px-4 py-2 font-medium">Finished size</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-stone-700">
            {patterns.map((p) => (
              <tr key={p.id} className="align-top">
                <th scope="row" className="px-4 py-2 font-medium">
                  <Link
                    href={`/pattern/${p.slug}`}
                    className="underline decoration-stone-300 underline-offset-2 hover:decoration-stone-500"
                  >
                    {p.title}
                  </Link>
                </th>
                <td className="px-4 py-2">{p.meta?.difficulty || "—"}</td>
                <td className="px-4 py-2">{p.meta?.hookSize || "—"}</td>
                <td className="px-4 py-2">{p.meta?.yarnWeight || "—"}</td>
                <td className="px-4 py-2">{p.meta?.finishedSize || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
