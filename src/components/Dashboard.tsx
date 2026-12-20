"use client";

import { useMemo, useState } from "react";
import { type CategoriesResponse, paths } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { CategoryCard } from "./CategoryCard";
import { ErrorNotice } from "./ErrorNotice";
import { NormalizationPanel } from "./NormalizationPanel";
import { ResponseTiming } from "./ResponseTiming";
import { Section } from "./Section";
import { SummarySkeleton, SummaryTiles } from "./SummaryTiles";
import { ValueChart } from "./ValueChart";

export function Dashboard() {
  const [category, setCategory] = useState("");
  const [attempt, setAttempt] = useState(0);

  // The unfiltered report drives the picker and the chart; a selection asks the API to filter (?category=).
  const all = useApi<CategoriesResponse>(paths.categories(), attempt);
  const filtered = useApi<CategoriesResponse>(category ? paths.categories(category) : null, attempt);
  const shown = category ? filtered : all;

  const reported = useMemo(
    () => (all.data ? new Set(all.data.categories.map((c) => c.category)) : null),
    [all.data],
  );
  const totalValue = useMemo(
    () => (all.data ? all.data.categories.reduce((sum, c) => sum + c.totalInventoryValue, 0) : 0),
    [all.data],
  );

  return (
    <div className="space-y-12">
      <Section
        id="overview"
        title="Overview"
        description="Every page of the upstream Inventory API, verified complete, then aggregated by category. Records with zero quantity are excluded from the figures."
      >
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <label className="flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              disabled={!all.data}
              className="min-w-56 rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            >
              <option value="">All categories</option>
              {all.data?.categories.map((c) => (
                <option key={c.category} value={c.category}>
                  {c.category}
                </option>
              ))}
            </select>
          </label>
          <div aria-live="polite">
            {shown.loading ? (
              <p className="text-sm text-zinc-500">
                {all.data
                  ? "Loading..."
                  : "Reading every page from the upstream API. A fresh read takes about 11 seconds because of its rate limit."}
              </p>
            ) : shown.data && shown.startedAt !== undefined && shown.durationMs !== undefined ? (
              <ResponseTiming retrievedAt={shown.data.summary.retrievedAt} startedAt={shown.startedAt} durationMs={shown.durationMs} />
            ) : null}
          </div>
        </div>

        {shown.error ? (
          <ErrorNotice error={shown.error} onRetry={() => setAttempt((n) => n + 1)} />
        ) : !shown.data ? (
          <SummarySkeleton />
        ) : (
          <div className={shown.loading ? "space-y-6 opacity-60 transition-opacity" : "space-y-6"}>
            <SummaryTiles report={shown.data} />
            {all.data && all.data.categories.length > 0 && (
              <ValueChart categories={all.data.categories} selected={category} onSelect={setCategory} />
            )}
            {shown.data.categories.length === 0 ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">No category with stock matches this selection.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {shown.data.categories.map((c) => (
                  <CategoryCard key={c.category} category={c} totalValue={totalValue} />
                ))}
              </div>
            )}
          </div>
        )}
      </Section>

      <NormalizationPanel reported={reported} selected={category} />
    </div>
  );
}
