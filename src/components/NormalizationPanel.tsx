"use client";

import { useState } from "react";
import { type NormalizationResponse, paths } from "@/lib/api";
import { formatCount } from "@/lib/format";
import { useApi } from "@/lib/useApi";
import { ErrorNotice } from "./ErrorNotice";
import { RawSpelling } from "./RawSpelling";

/**
 * The evidence behind the grouping: every raw spelling the upstream used, under the canonical
 * category it normalises to. `reported` is the set of categories the report shows (those with stock).
 */
export function NormalizationPanel({ reported }: { reported: Set<string> | null }) {
  const [attempt, setAttempt] = useState(0);
  const { data, error, loading } = useApi<NormalizationResponse>(paths.normalization, attempt);

  return (
    <section aria-labelledby="normalization-heading" className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h2 id="normalization-heading" className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        Normalization detail
      </h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
        The upstream spells categories inconsistently. The API trims them, collapses spaces and applies title case before
        grouping. Dots mark the spaces that get removed.
      </p>

      {error ? (
        <ErrorNotice error={error} onRetry={() => setAttempt((n) => n + 1)} />
      ) : !data ? (
        <p className="mt-4 text-sm text-zinc-500">{loading ? "Loading normalization..." : null}</p>
      ) : (
        <>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-3 text-zinc-900 dark:text-zinc-50">
            <span className="text-4xl font-semibold tabular-nums">{formatCount(data.rawSpellingCount)}</span>
            <span className="text-lg">raw spellings</span>
            <span className="text-2xl text-zinc-400" aria-hidden>&rarr;</span>
            <span className="text-4xl font-semibold tabular-nums">{formatCount(data.canonicalCategoryCount)}</span>
            <span className="text-lg">canonical categories</span>
            <span className="text-sm text-zinc-500">across {formatCount(data.totalRecords)} records</span>
          </p>

          <ul className="mt-5 space-y-4">
            {data.categories.map((category) => {
              const omitted = reported !== null && !reported.has(category.category);
              return (
                <li key={category.category} className="border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">{category.category}</h3>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      {category.spellings.length} spellings, {formatCount(category.recordCount)} records
                    </span>
                    {omitted && (
                      <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                        not in the report: no stock on hand
                      </span>
                    )}
                  </div>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {category.spellings.map((spelling) => (
                      <li key={spelling.spelling} className="flex items-center gap-1">
                        <RawSpelling spelling={spelling.spelling} />
                        <span className="text-xs tabular-nums text-zinc-500">&times;{spelling.recordCount}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
