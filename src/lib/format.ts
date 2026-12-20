const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const count = new Intl.NumberFormat("en-US");
const dateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

export const formatMoney = (value: number) => money.format(value);
export const formatCount = (value: number) => count.format(value);
export const formatUtc = (iso: string) => `${dateTime.format(new Date(iso))} UTC`;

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
