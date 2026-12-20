"use client";

import { useMemo, useState } from "react";
import { type CategoriesResponse, paths } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { CategoryCard } from "./CategoryCard";
import { ErrorNotice } from "./ErrorNotice";
import { NormalizationPanel } from "./NormalizationPanel";
import { SummaryTiles } from "./SummaryTiles";

export function Dashboard() {
  const [category, setCategory] = useState("");
  const [attempt, setAttempt] = useState(0);

  // The unfiltered report supplies the category list; a selection asks the API to filter (?category=).
  const all = useApi<CategoriesResponse>(paths.categories(), attempt);
  const filtered = useApi<CategoriesResponse>(category ? paths.categories(category) : null, attempt);
  const shown = category ? filtered : all;

  const reported = useMemo(
    () => (all.data ? new Set(all.data.categories.map((c) => c.category)) : null),
    [all.data],
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-sm text-zinc-700 dark:text-zinc-300">
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            disabled={!all.data}
            className="min-w-56 rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <option value="">All categories</option>
            {all.data?.categories.map((c) => (
              <option key={c.category} value={c.category}>
                {c.category}
              </option>
            ))}
          </select>
        </label>
        {shown.loading && (
          <p className="pb-2 text-sm text-zinc-500" aria-live="polite">
            {all.data
              ? "Loading..."
              : "Reading every page from the upstream API. The first load takes about 11 seconds because of its rate limit."}
          </p>
        )}
      </div>

      {shown.error ? (
        <ErrorNotice error={shown.error} onRetry={() => setAttempt((n) => n + 1)} />
      ) : shown.data ? (
        <div className={shown.loading ? "space-y-8 opacity-60 transition-opacity" : "space-y-8"}>
          <SummaryTiles summary={shown.data.summary} />
          <section aria-label="Categories">
            {shown.data.categories.length === 0 ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-400">No category with stock matches this selection.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {shown.data.categories.map((c) => (
                  <CategoryCard key={c.category} category={c} />
                ))}
              </div>
            )}
          </section>
        </div>
      ) : null}

      <NormalizationPanel reported={reported} />
    </div>
  );
}
