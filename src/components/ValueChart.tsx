"use client";

import { useState } from "react";
import type { Category } from "@/lib/api";
import { formatCount, formatMoney, formatPercent } from "@/lib/format";

/**
 * Inventory value by category, as horizontal bars from one baseline. One series, so one colour and
 * no legend; the value sits at each bar's tip, and the tooltip adds record count and share. The
 * category cards below are the table view. Selecting a bar filters the page.
 */
export function ValueChart({
  categories,
  selected,
  onSelect,
}: {
  categories: Category[];
  selected: string;
  onSelect: (category: string) => void;
}) {
  const [active, setActive] = useState<string | null>(null);
  const total = categories.reduce((sum, category) => sum + category.totalInventoryValue, 0);
  const max = Math.max(0, ...categories.map((category) => category.totalInventoryValue));
  const rows = [...categories].sort((a, b) => b.totalInventoryValue - a.totalInventoryValue);

  return (
    <figure className="viz rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <figcaption>
        <span className="block font-semibold text-[var(--text-primary)]">Inventory value by category</span>
        <span className="block text-sm text-[var(--text-secondary)]">
          Price × quantity of every record with stock. Select a bar to filter the page.
        </span>
      </figcaption>

      <ul className="mt-5 space-y-2">
        {rows.map((category) => {
          const value = category.totalInventoryValue;
          const width = max > 0 ? (value / max) * 100 : 0;
          const isSelected = selected === category.category;
          const dimmed = selected !== "" && !isSelected;
          const isActive = active === category.category;
          const share = total > 0 ? value / total : 0;

          return (
            <li key={category.category} className="grid grid-cols-[8.5rem_1fr] items-center gap-3">
              <span className={`truncate text-sm ${isSelected ? "font-semibold text-[var(--text-primary)]" : "text-[var(--text-secondary)]"}`}>
                {category.category}
              </span>
              <button
                type="button"
                onClick={() => onSelect(isSelected ? "" : category.category)}
                onPointerEnter={() => setActive(category.category)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(category.category)}
                onBlur={() => setActive(null)}
                aria-pressed={isSelected}
                aria-label={`${category.category}: ${formatMoney(value)}, ${category.availableRecordCount} records, ${formatPercent(share)} of total. ${isSelected ? "Selected; select again to show all." : "Select to filter."}`}
                className="relative block h-9 w-full cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {/* Baseline, then the bar: square at the baseline, 4px rounded data end. */}
                <span className="absolute inset-y-1 left-0 border-l border-[var(--axis)]" aria-hidden />
                <span className="absolute inset-y-0 left-0 right-28 flex items-center" aria-hidden>
                  <span
                    className="block h-5 rounded-r-[4px] bg-[var(--series-1)] transition-[opacity,filter]"
                    style={{ width: `${width}%`, opacity: dimmed ? 0.3 : 1, filter: isActive ? "brightness(1.12)" : undefined }}
                  />
                  <span className="ml-2 whitespace-nowrap text-sm tabular-nums text-[var(--text-primary)]">{formatMoney(value)}</span>
                </span>

                {isActive && (
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full z-10 mb-1 rounded-md border border-zinc-200 bg-white px-3 py-2 text-left shadow-lg dark:border-zinc-700 dark:bg-zinc-800"
                    style={{ left: `min(${width}%, calc(100% - 13rem))` }}
                  >
                    <span className="block text-base font-semibold tabular-nums text-[var(--text-primary)]">{formatMoney(value)}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <span className="inline-block h-0.5 w-3 rounded bg-[var(--series-1)]" aria-hidden />
                      {category.category}
                    </span>
                    <span className="block text-xs text-[var(--text-secondary)]">
                      {formatCount(category.availableRecordCount)} records · {formatPercent(share)} of total
                    </span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
