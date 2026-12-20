import { Badge, Tooltip } from "@radix-ui/themes";
import { formatAge, formatDuration } from "@/lib/format";

/**
 * How the last answer was produced. The API caches the verified dataset for 5 minutes, so an answer
 * is a fresh read of every upstream page (slow: 5 requests per 10 s) or the cached snapshot (fast).
 * A snapshot retrieved after the request started is a fresh read.
 */
export function ResponseTiming({ retrievedAt, startedAt, durationMs }: { retrievedAt: string; startedAt: number; durationMs: number }) {
  const retrieved = new Date(retrievedAt).getTime();
  const fresh = retrieved >= startedAt - 2000; // allow for clock skew between browser and server

  return (
    <Tooltip content="The API reads all upstream pages at most once every 5 minutes and serves the verified snapshot in between.">
      <Badge size="2" radius="full" variant="surface" color={fresh ? "amber" : "green"}>
        Answered in {formatDuration(durationMs)} · {fresh ? "fresh read of every upstream page" : "cached snapshot, " + formatAge(startedAt - retrieved) + " old"}
      </Badge>
    </Tooltip>
  );
}
