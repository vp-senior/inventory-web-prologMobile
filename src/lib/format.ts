const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const count = new Intl.NumberFormat("en-US");
const percent = new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 1 });
const dateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});
const clock = new Intl.DateTimeFormat("en-US", { timeStyle: "medium" });

export const formatMoney = (value: number) => money.format(value);
export const formatCount = (value: number) => count.format(value);
export const formatPercent = (value: number) => percent.format(value);
export const formatUtc = (iso: string) => `${dateTime.format(new Date(iso))} UTC`;
export const formatClock = (date: Date) => clock.format(date);

export function formatDuration(ms: number): string {
  return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`;
}

export function formatAge(ms: number): string {
  const seconds = Math.max(0, Math.round(ms / 1000));
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  return `${minutes} min ${seconds % 60} s`;
}

/**
 * Splits a raw spelling into runs of text and runs of spaces, marking the spaces that normalisation
 * removes (leading, trailing, or more than one in a row) so they can be drawn visibly. A single space
 * between words is kept as text: "Home & Kitchen" is already canonical.
 *   "  home  & kitchen " -> [extra "  ", "home", extra "  ", "& kitchen", extra " "]
 */
export function spellingParts(spelling: string): { kind: "text" | "extra"; value: string }[] {
  const runs = spelling.match(/\s+|\S+/g) ?? [];
  const parts: { kind: "text" | "extra"; value: string }[] = [];
  runs.forEach((value, index) => {
    const isSpace = /^\s+$/.test(value);
    const atEdge = index === 0 || index === runs.length - 1;
    const kind = isSpace && (atEdge || value.length > 1) ? "extra" : "text";
    const last = parts[parts.length - 1];
    if (kind === "text" && last?.kind === "text") last.value += value;
    else parts.push({ kind, value });
  });
  return parts;
}
