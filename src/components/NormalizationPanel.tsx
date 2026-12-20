"use client";

import { useState } from "react";
import { type NormalizationResponse, paths } from "@/lib/api";
import { formatCount } from "@/lib/format";
import { useApi } from "@/lib/useApi";
import { ErrorNotice } from "./ErrorNotice";
import { RawSpelling } from "./RawSpelling";
import { Card, Section } from "./Section";

const rules = [
  { name: "Trim", before: "  toys ", after: "toys" },
  { name: "Collapse spaces", before: "home  & kitchen", after: "home & kitchen" },
  { name: "Title case", before: "OFFICE SUPPLIES", after: "Office Supplies" },
];

/**
 * The evidence behind the grouping: every raw spelling the upstream used, mapped to the canonical
 * category it normalises to. `reported` is the set of categories the report shows (those with stock).
 */
export function NormalizationPanel({ reported, selected }: { reported: Set<string> | null; selected: string }) {
  const [attempt, setAttempt] = useState(0);
  const { data, error, loading } = useApi<NormalizationResponse>(paths.normalization, attempt);

  return (
    <Section
      id="normalization"
      title="Normalization"
      description="The upstream spells the same category many ways. The API applies three rules before grouping, so every spelling lands in exactly one canonical category. Dots mark the spaces that get removed."
    >
      <div className="grid gap-3 md:grid-cols-3">
        {rules.map((rule, index) => (
          <Card key={rule.name} className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
              {index + 1}. {rule.name}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
              <RawSpelling spelling={rule.before} />
              <span className="text-zinc-400" aria-hidden>→</span>
              <RawSpelling spelling={rule.after} />
            </p>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        {error ? (
          <ErrorNotice error={error} onRetry={() => setAttempt((n) => n + 1)} />
        ) : !data ? (
          <div className="space-y-3" aria-hidden={!loading}>
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-10 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
            ))}
          </div>
        ) : (
          <>
            <p className="flex flex-wrap items-baseline gap-x-3 text-zinc-900 dark:text-zinc-50">
              <span className="text-5xl font-semibold tabular-nums">{formatCount(data.rawSpellingCount)}</span>
              <span className="text-lg">raw spellings</span>
              <span className="text-3xl text-zinc-400" aria-hidden>→</span>
              <span className="text-5xl font-semibold tabular-nums">{formatCount(data.canonicalCategoryCount)}</span>
              <span className="text-lg">canonical categories</span>
              <span className="text-sm text-zinc-500">across {formatCount(data.totalRecords)} records, including those without stock</span>
            </p>

            <ul className="mt-6 divide-y divide-zinc-100 dark:divide-zinc-800">
              {data.categories.map((category) => {
                const omitted = reported !== null && !reported.has(category.category);
                const highlighted = selected !== "" && selected === category.category;
                return (
                  <li
                    key={category.category}
                    className={`grid gap-3 py-4 md:grid-cols-[1fr_auto_14rem] md:items-center ${highlighted ? "-mx-3 rounded-lg bg-blue-50 px-3 dark:bg-blue-950/40" : ""}`}
                  >
                    <ul className="flex flex-wrap gap-2" aria-label={`Raw spellings of ${category.category}`}>
                      {category.spellings.map((spelling) => (
                        <li key={spelling.spelling} className="flex items-center gap-1">
                          <RawSpelling spelling={spelling.spelling} />
                          <span className="text-xs tabular-nums text-zinc-500">×{spelling.recordCount}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="hidden text-2xl text-zinc-300 md:block dark:text-zinc-600" aria-hidden>→</span>
                    <div className="rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700">
                      <p className="font-semibold text-zinc-900 dark:text-zinc-50">{category.category}</p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        {category.spellings.length} spellings · {formatCount(category.recordCount)} records
                      </p>
                      {omitted && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400">Not in the report: no stock on hand</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Card>
    </Section>
  );
}
