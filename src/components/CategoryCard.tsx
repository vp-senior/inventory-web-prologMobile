import type { Category } from "@/lib/api";
import { formatCount, formatMoney, formatUtc } from "@/lib/format";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="flex flex-col rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <header className="flex items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{category.category}</h3>
        <span className="text-sm text-zinc-600 dark:text-zinc-400">{formatCount(category.availableRecordCount)} records</span>
      </header>

      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">Total inventory value</p>
      <p className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{formatMoney(category.totalInventoryValue)}</p>

      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
        Most recently updated: <span className="text-zinc-900 dark:text-zinc-100">{category.mostRecentlyUpdated.name}</span>
        <br />
        <span className="text-xs">{formatUtc(category.mostRecentlyUpdated.lastUpdated)}</span>
      </p>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-blue-700 hover:underline dark:text-blue-400">
          Show {category.items.length} items
        </summary>
        <div className="mt-2 max-h-72 overflow-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-white text-xs text-zinc-500 dark:bg-zinc-900">
              <tr>
                <th className="py-1 pr-2 font-medium">Id</th>
                <th className="py-1 pr-2 font-medium">Name</th>
                <th className="py-1 pr-2 text-right font-medium">Price</th>
                <th className="py-1 text-right font-medium">Qty</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {category.items.map((item) => (
                <tr key={item.id} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="py-1 pr-2 text-zinc-500">{item.id}</td>
                  <td className="py-1 pr-2">{item.name}</td>
                  <td className="py-1 pr-2 text-right">{formatMoney(item.price)}</td>
                  <td className="py-1 text-right">{formatCount(item.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </article>
  );
}
