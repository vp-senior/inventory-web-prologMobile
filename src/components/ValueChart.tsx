"use client";

import { Card, Flex, Text, Tooltip } from "@radix-ui/themes";
import type { Category } from "@/lib/api";
import { formatCount, formatMoney, formatPercent } from "@/lib/format";

/**
 * Inventory value by category: horizontal bars from one baseline, one series and so one colour and
 * no legend. The value sits at each bar's tip; the tooltip adds record count and share; the category
 * cards are the table view. Selecting a bar filters the page.
 */
export function ValueChart({ categories, selected, onSelect }: { categories: Category[]; selected: string; onSelect: (category: string) => void }) {
  const total = categories.reduce((sum, category) => sum + category.totalInventoryValue, 0);
  const max = Math.max(0, ...categories.map((category) => category.totalInventoryValue));
  const rows = [...categories].sort((a, b) => b.totalInventoryValue - a.totalInventoryValue);

  return (
    <Card size="3" className="viz">
      <Text as="p" weight="bold" size="3">
        Inventory value by category
      </Text>
      <Text as="p" size="2" color="gray">
        Price × quantity of every record with stock. Select a bar to filter the page.
      </Text>

      <ul className="mt-6 space-y-2.5">
        {rows.map((category) => {
          const value = category.totalInventoryValue;
          const width = max > 0 ? (value / max) * 100 : 0;
          const isSelected = selected === category.category;
          const dimmed = selected !== "" && !isSelected;
          const share = total > 0 ? value / total : 0;

          return (
            <li key={category.category} className="grid grid-cols-[8.5rem_1fr] items-center gap-4">
              <Text size="2" weight={isSelected ? "bold" : "regular"} color={isSelected ? undefined : "gray"} className="truncate">
                {category.category}
              </Text>
              <Tooltip
                content={
                  <Flex direction="column" gap="1" py="1">
                    <Text size="3" weight="bold" className="tabular-nums">
                      {formatMoney(value)}
                    </Text>
                    <Text size="1">{category.category}</Text>
                    <Text size="1">
                      {formatCount(category.availableRecordCount)} records · {formatPercent(share)} of total
                    </Text>
                  </Flex>
                }
              >
                <button
                  type="button"
                  onClick={() => onSelect(isSelected ? "" : category.category)}
                  aria-pressed={isSelected}
                  aria-label={category.category + ": " + formatMoney(value) + ", " + category.availableRecordCount + " records. " + (isSelected ? "Selected; select again to show all." : "Select to filter.")}
                  className="group relative block h-9 w-full cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
                >
                  <span className="absolute inset-y-1 left-0 border-l border-[var(--axis)]" aria-hidden />
                  <span className="absolute inset-y-0 right-28 left-0 flex items-center" aria-hidden>
                    <span
                      className="block h-5 rounded-r-[4px] bg-[var(--series-1)] transition-[opacity,filter] duration-200 group-hover:brightness-125"
                      style={{ width: width + "%", opacity: dimmed ? 0.3 : 1 }}
                    />
                    <span className="ml-2.5 text-sm whitespace-nowrap text-[var(--text-primary)] tabular-nums">{formatMoney(value)}</span>
                  </span>
                </button>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
