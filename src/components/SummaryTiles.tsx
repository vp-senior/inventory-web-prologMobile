import type { CategoriesResponse } from "@/lib/api";
import { formatCount, formatMoney } from "@/lib/format";

export function SummaryTiles({ report }: { report: CategoriesResponse }) {
  const { summary, categories } = report;
  const totalValue = categories.reduce((sum, category) => sum + category.totalInventoryValue, 0);
  const tiles = [
    { label: "Inventory value", value: formatMoney(totalValue), note: "stock on hand at current prices" },
    { label: "Records read", value: formatCount(summary.totalRecords), note: "every page, verified complete" },
    { label: "Available", value: formatCount(summary.availableRecords), note: "quantity above zero" },
    { label: "Excluded", value: formatCount(summary.excludedRecords), note: "zero stock" },
    { label: "Categories", value: formatCount(summary.categoryCount), note: "with stock on hand" },
  ];

  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {tiles.map((tile, index) => (
        <div
          key={tile.label}
          className={`rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 ${index === 0 ? "col-span-2 md:col-span-1" : ""}`}
        >
          <dt className="text-sm text-zinc-600 dark:text-zinc-400">{tile.label}</dt>
          <dd className="mt-1 text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{tile.value}</dd>
          <dd className="mt-1 text-xs text-zinc-500">{tile.note}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SummarySkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5" aria-hidden>
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="h-24 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
      ))}
    </div>
  );
}
