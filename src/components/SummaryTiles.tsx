import type { CategoriesResponse } from "@/lib/api";
import { formatCount, formatUtc } from "@/lib/format";

export function SummaryTiles({ summary }: { summary: CategoriesResponse["summary"] }) {
  const tiles = [
    { label: "Records read", value: summary.totalRecords, note: "every page, verified complete" },
    { label: "Available", value: summary.availableRecords, note: "quantity above zero" },
    { label: "Excluded", value: summary.excludedRecords, note: "zero stock" },
    { label: "Categories", value: summary.categoryCount, note: "with stock on hand" },
  ];

  return (
    <section aria-label="Summary">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map((tile) => (
          <div key={tile.label} className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <dt className="text-sm text-zinc-600 dark:text-zinc-400">{tile.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{formatCount(tile.value)}</dd>
            <dd className="mt-1 text-xs text-zinc-500">{tile.note}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-zinc-500">
        Read from the upstream at {formatUtc(summary.retrievedAt)}; the API caches the verified dataset for 5 minutes.
        Available + excluded = records read.
      </p>
    </section>
  );
}
