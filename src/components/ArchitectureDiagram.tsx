import type { ReactNode } from "react";
import { API_REPO_URL, WEB_REPO_URL } from "@/lib/api";
import { Section } from "./Section";

function Box({ title, subtitle, children, tone = "default" }: { title: string; subtitle: string; children?: ReactNode; tone?: "default" | "azure" | "external" }) {
  const tones = {
    default: "border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900",
    azure: "border-blue-200 bg-blue-50/60 dark:border-blue-900 dark:bg-blue-950/40",
    external: "border-dashed border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950",
  };
  return (
    <div className={`rounded-xl border p-4 shadow-sm ${tones[tone]}`}>
      <p className="font-semibold text-zinc-900 dark:text-zinc-50">{title}</p>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      {children && <div className="mt-2 text-xs text-zinc-700 dark:text-zinc-300">{children}</div>}
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center px-1 py-1 text-center text-xs text-zinc-500" aria-hidden>
      <span className="text-xl leading-none text-zinc-400 lg:hidden">↓</span>
      <span className="hidden text-xl leading-none text-zinc-400 lg:block">→</span>
      <span>{label}</span>
    </div>
  );
}

export function ArchitectureDiagram() {
  return (
    <Section
      id="architecture"
      title="Architecture"
      description="What serves this page. Everything in blue runs in Microsoft Azure; the upstream Inventory API is a third-party system."
    >
      <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.3fr_auto_1fr]">
        <Box title="Browser" subtitle="React 19 client components">
          Fetches JSON from the API directly; CORS allows only this site.
        </Box>
        <Arrow label="HTTPS" />
        <Box title="Azure Static Web Apps" subtitle="Next.js 16 static export" tone="azure">
          Free tier. Deployed by GitHub Actions from{" "}
          <a className="text-blue-700 hover:underline dark:text-blue-400" href={WEB_REPO_URL} target="_blank" rel="noreferrer">
            the web repo
          </a>
          .
        </Box>
        <Arrow label="JSON over HTTPS" />
        <Box title="Azure App Service" subtitle=".NET 10 Web API, Linux S1" tone="azure">
          <div className="grid grid-cols-2 gap-2">
            <span className="rounded border border-blue-200 bg-white px-2 py-1 text-center dark:border-blue-900 dark:bg-zinc-900">production slot</span>
            <span className="rounded border border-blue-200 bg-white px-2 py-1 text-center dark:border-blue-900 dark:bg-zinc-900">staging slot</span>
          </div>
          <p className="mt-2">Pages, verifies, caches (5 min) and aggregates. Fails closed: never a partial dataset.</p>
        </Box>
        <Arrow label="8 paged calls" />
        <Box title="Upstream Inventory API" subtitle="Third party, paged, 5 requests / 10 s" tone="external">
          Inconsistent category spellings, a repeated record on even pages.
        </Box>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <Box title="Azure Key Vault" subtitle="Upstream API key" tone="azure">
          Read through each slot&apos;s managed identity (Key Vault Secrets User). No secret in code, settings or GitHub.
        </Box>
        <Box title="Application Insights" subtitle="Azure Monitor OpenTelemetry" tone="azure">
          Requests, upstream calls as dependencies, logs and exceptions, tagged with version and slot.
        </Box>
        <Box title="GitHub Actions" subtitle="CI/CD for both repos">
          Signs in to Azure with OIDC: no stored password.{" "}
          <a className="text-blue-700 hover:underline dark:text-blue-400" href={API_REPO_URL} target="_blank" rel="noreferrer">
            API repo
          </a>
        </Box>
      </div>
    </Section>
  );
}
