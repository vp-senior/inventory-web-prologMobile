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
 * Splits a raw spelling into runs of text and runs of spaces, so the spaces can be drawn visibly:
 * " Electronics  " -> [space 1, text "Electronics", space 2].
 */
export function spellingParts(spelling: string): { kind: "text" | "space"; value: string }[] {
  return (spelling.match(/\s+|\S+/g) ?? []).map((value) => ({
    kind: /^\s+$/.test(value) ? "space" : "text",
    value,
  }));
}
