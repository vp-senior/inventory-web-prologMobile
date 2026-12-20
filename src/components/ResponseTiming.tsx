import { Badge, Tooltip } from "@radix-ui/themes";
import { formatAge, formatDuration } from "@/lib/format";

/**
 * How the last answer was produced. The API keeps the verified dataset in Redis and refreshes it in
 * the background, so an answer is normally the cached snapshot (fast); only when no dataset exists
 * at all is it a fresh read of every upstream page (slow: 5 requests per 10 s).
 * A snapshot retrieved after the request started, on an answer that took seconds, is a fresh read;
 * a fast answer is always the cached snapshot, even one refreshed a moment earlier.
 */
export function ResponseTiming({ retrievedAt, startedAt, durationMs }: { retrievedAt: string; startedAt: number; durationMs: number }) {
  const retrieved = new Date(retrievedAt).getTime();
  const fresh = durationMs >= 3000 && retrieved >= startedAt - 2000; // allow for clock skew between browser and server

  return (
    <Tooltip content="The API serves the verified snapshot from Azure Managed Redis and refreshes it in the background every 5 minutes, so callers don't wait for the upstream.">
      <Badge size="2" radius="full" variant="surface" color={fresh ? "amber" : "green"}>
        Answered in {formatDuration(durationMs)} · {fresh ? "fresh read of every upstream page" : "cached snapshot, " + formatAge(startedAt - retrieved) + " old"}
      </Badge>
    </Tooltip>
  );
}
