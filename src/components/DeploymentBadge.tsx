"use client";

import { API_BASE_URL, type DeploymentInfo, paths } from "@/lib/api";
import { useApi } from "@/lib/useApi";

/** Which API build answers, from which App Service slot. After a slot swap the version changes here. */
export function DeploymentBadge() {
  const { data, error } = useApi<DeploymentInfo>(paths.deployment);

  if (error) {
    return <span className="text-sm text-zinc-500">API deployment info unavailable</span>;
  }
  if (!data) {
    return <span className="h-7 w-48 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" aria-label="Checking API deployment" />;
  }

  return (
    <a
      href={`${API_BASE_URL}${paths.deployment}`}
      target="_blank"
      rel="noreferrer"
      title={`Environment: ${data.environment}${data.commit ? `, commit ${data.commit}` : ""}`}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-700 shadow-sm hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
    >
      <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
      <span className="font-medium">API</span>
      <span className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">{data.slot}</span>
      <span className="font-mono text-xs">v{data.version}</span>
      {data.commit && <span className="font-mono text-xs text-zinc-500">{data.commit.slice(0, 7)}</span>}
    </a>
  );
}
