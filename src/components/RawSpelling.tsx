import { spellingParts } from "@/lib/format";

const SPACE_MARK = "·";

/** A category exactly as the source sent it, with each space drawn as a dot so padding is visible. */
export function RawSpelling({ spelling }: { spelling: string }) {
  return (
    <code
      className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-sm text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
      aria-label={`"${spelling}"`}
    >
      <span className="text-zinc-400">&quot;</span>
      {spellingParts(spelling).map((part, index) =>
        part.kind === "space" ? (
          <span key={index} className="text-amber-600 dark:text-amber-400" aria-hidden>
            {SPACE_MARK.repeat(part.value.length)}
          </span>
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
      <span className="text-zinc-400">&quot;</span>
    </code>
  );
}
