"use client";

import { API_BASE_URL, API_REPO_URL, API_STAGING_URL, compareVersions, paths } from "@/lib/api";
import { formatClock, formatDuration } from "@/lib/format";
import { type SlotStatus, useSlotStatus } from "@/lib/useSlotStatus";
import { Card, Section } from "./Section";

const pipeline = ["Build & test", "Deploy to staging", "Validate staging", "Swap into production", "Validate production"];

export function ReleasePanel() {
  const production = useSlotStatus(API_BASE_URL);
  const staging = useSlotStatus(API_STAGING_URL);

  return (
    <Section
      id="releases"
      title="Releases"
      description="The API runs in two App Service slots. Each push to main builds a new version, deploys it to staging, validates it, then swaps it into production; the previous release stays in staging as the rollback. This panel checks both slots every 15 seconds."
    >
      <ol className="mb-4 flex flex-wrap items-center gap-2 text-sm">
        {pipeline.map((step, index) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
              <span className="mr-1 text-zinc-400">{index + 1}</span>
              {step}
            </span>
            {index < pipeline.length - 1 && <span className="text-zinc-400" aria-hidden>→</span>}
          </li>
        ))}
        <li>
          <a className="ml-2 text-blue-700 hover:underline dark:text-blue-400" href={`${API_REPO_URL}/actions/workflows/deploy.yml`} target="_blank" rel="noreferrer">
            Pipeline runs on GitHub Actions ↗
          </a>
        </li>
      </ol>

      <div className="grid gap-4 md:grid-cols-2">
        <SlotCard name="Production" baseUrl={API_BASE_URL} status={production} />
        <SlotCard name="Staging" baseUrl={API_STAGING_URL} status={staging} />
      </div>

      <p className="mt-4 text-sm text-zinc-700 dark:text-zinc-300">{describe(production, staging)}</p>
    </Section>
  );
}

function describe(production: SlotStatus | null, staging: SlotStatus | null): string {
  if (!production || !staging) return "Checking both slots...";
  const prod = production.info;
  const stage = staging.info;
  if (!prod) return "Production is not answering.";
  if (!stage) return "Staging is not answering right now; it restarts while a new build is deployed to it.";
  const order = compareVersions(stage.version, prod.version);
  if (order > 0) {
    return `Staging runs v${stage.version}, newer than production's v${prod.version}: a release candidate being validated before the swap.`;
  }
  if (order < 0) {
    return `Staging holds v${stage.version}, the previous release. Swapping the slots again would roll production back to it.`;
  }
  return `Both slots run v${prod.version}.`;
}

function SlotCard({ name, baseUrl, status }: { name: string; baseUrl: string; status: SlotStatus | null }) {
  const info = status?.info;

  return (
    <Card>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{name}</h3>
        {status && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${
              status.healthy
                ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${status.healthy ? "bg-emerald-500" : "bg-red-500"}`} aria-hidden />
            {status.healthy ? "Healthy" : "Not responding"}
          </span>
        )}
      </div>

      {!status ? (
        <div className="mt-4 h-20 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
      ) : info ? (
        <dl className="mt-4 grid grid-cols-[6rem_1fr] gap-y-1.5 text-sm">
          <dt className="text-zinc-500">Version</dt>
          <dd className="font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-50">v{info.version}</dd>
          <dt className="text-zinc-500">Commit</dt>
          <dd className="font-mono">
            {info.commit ? (
              <a className="text-blue-700 hover:underline dark:text-blue-400" href={`${API_REPO_URL}/commit/${info.commit}`} target="_blank" rel="noreferrer">
                {info.commit.slice(0, 7)}
              </a>
            ) : (
              "unknown"
            )}
          </dd>
          <dt className="text-zinc-500">Slot</dt>
          <dd className="font-mono">{info.slot}</dd>
          <dt className="text-zinc-500">Checked</dt>
          <dd className="text-zinc-600 dark:text-zinc-400">
            {formatClock(status.checkedAt)} · {formatDuration(status.durationMs)}
          </dd>
        </dl>
      ) : (
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">No answer from {baseUrl} (last checked {formatClock(status.checkedAt)}).</p>
      )}

      <a className="mt-4 block truncate text-xs text-zinc-500 hover:underline" href={`${baseUrl}${paths.deployment}`} target="_blank" rel="noreferrer">
        {baseUrl}
        {paths.deployment}
      </a>
    </Card>
  );
}
