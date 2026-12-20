import { formatAge, formatDuration } from "@/lib/format";

/**
 * Says how the last answer was produced. The API caches the verified dataset for 5 minutes, so an
 * answer is either a fresh read of every upstream page (slow: the upstream allows 5 requests per 10 s)
 * or the cached snapshot (fast). A snapshot retrieved after the request started is a fresh read.
 */
export function ResponseTiming({
  retrievedAt,
  startedAt,
  durationMs,
}: {
  retrievedAt: string;
  startedAt: number;
  durationMs: number;
}) {
  const retrieved = new Date(retrievedAt).getTime();
  const fresh = retrieved >= startedAt - 2000; // allow for clock skew between browser and server

  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
      <span className={`h-2 w-2 rounded-full ${fresh ? "bg-amber-500" : "bg-emerald-500"}`} aria-hidden />
      <span>
        Answered in <strong className="font-semibold text-zinc-900 dark:text-zinc-100">{formatDuration(durationMs)}</strong>
      </span>
      <span>
        {fresh
          ? "· fresh read of every upstream page"
          : `· cached snapshot, ${formatAge(startedAt - retrieved)} old (refreshed every 5 min)`}
      </span>
    </p>
  );
}
