"use client";

import { Badge, Card, Flex, Link, ScrollArea, Text } from "@radix-ui/themes";
import { Database, MousePointerClick } from "lucide-react";
import { useState } from "react";
import { API_REPO_URL, WEB_REPO_URL } from "@/lib/api";
import { type LogoName, logos } from "@/lib/logos";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Logo } from "./Logo";
import { Section } from "./ui";

type NodeId = "github" | "swa" | "browser" | "api" | "redis" | "upstream" | "keyvault" | "insights";
type Kind = "data" | "cache" | "deploy" | "telemetry" | "secret";

const NODE_W = 216;
const NODE_H = 84;

const nodes: Record<NodeId, { x: number; y: number; title: string; subtitle: string; logo?: LogoName; detail: string }> = {
  github: {
    x: 560, y: 70, title: "GitHub Actions", subtitle: "CI/CD · OIDC to Azure", logo: "githubActions",
    detail: "Builds, tests and deploys both repositories. Signs in to Azure with OIDC, so no password is stored. The API goes to the staging slot, is smoke-tested there, and is swapped into production after an approval.",
  },
  swa: {
    x: 300, y: 210, title: "Static Web Apps", subtitle: "Next.js static export", logo: "staticWebApps",
    detail: "Serves this front end, a Next.js static export, from a global edge on the Free tier. Deployed by GitHub Actions on every push to main.",
  },
  browser: {
    x: 130, y: 380, title: "This page", subtitle: "React 19 · Radix UI", logo: "react",
    detail: "React 19 rendered by Next.js 16 and styled with Radix UI. It calls the API straight from the browser; CORS lets only this site in, with the W3C trace headers that link its calls to the server side.",
  },
  api: {
    x: 560, y: 380, title: "App Service", subtitle: ".NET 10 · prod + staging", logo: "appService",
    detail: "ASP.NET Core on .NET 10, Linux S1, with a production and a staging slot. Reads every upstream page, proves the dataset is complete and aggregates it. It never returns a partial dataset, and it never makes a caller wait for the upstream while a verified one exists.",
  },
  redis: {
    x: 810, y: 250, title: "Managed Redis", subtitle: "Shared verified snapshot", logo: "redis",
    detail: "Azure Managed Redis holds the last verified dataset for both slots and every instance, so a restart or a swap starts warm instead of spending 11 seconds on the upstream. Once the 5-minute freshness ends, the API serves that dataset at once and refreshes it in the background, claiming the refresh in Redis so only one instance calls the upstream. Signs in with managed identity; access keys are off.",
  },
  upstream: {
    x: 985, y: 380, title: "Upstream API", subtitle: "Third party · 5 req / 10 s",
    detail: "The source inventory API: paginated, rate limited to 5 requests per 10 seconds, with inconsistent category spellings and a repeated record on even pages.",
  },
  keyvault: {
    x: 800, y: 550, title: "Key Vault", subtitle: "Upstream API key", logo: "keyVault",
    detail: "Holds the upstream API key. Each slot reads it with its own managed identity through a Key Vault reference, so the key is in neither the code, the app settings nor GitHub.",
  },
  insights: {
    x: 330, y: 550, title: "Application Insights", subtitle: "Traces · logs · alerts", logo: "appInsights",
    detail: "One resource for browser and API telemetry: page views, requests, upstream dependencies, structured logs, an availability test, alerts and release annotations, joined by W3C trace context.",
  },
};

const kinds: Record<Kind, { color: string; label: string }> = {
  data: { color: "var(--flow-data)", label: "Data" },
  cache: { color: "var(--flow-cache)", label: "Cache" },
  deploy: { color: "var(--flow-deploy)", label: "Deployment" },
  telemetry: { color: "var(--flow-telemetry)", label: "Telemetry" },
  secret: { color: "var(--flow-secret)", label: "Secret" },
};

const edges: { id: string; from: NodeId; to: NodeId; kind: Kind; d: string; label: string; lx: number; ly: number; anchor: "start" | "middle" | "end" }[] = [
  { id: "e-github-swa", from: "github", to: "swa", kind: "deploy", d: "M 452 70 C 380 70, 310 120, 300 168", label: "deploy", lx: 395, ly: 58, anchor: "middle" },
  { id: "e-github-api", from: "github", to: "api", kind: "deploy", d: "M 560 112 L 560 338", label: "staging → approve → swap", lx: 548, ly: 296, anchor: "end" },
  { id: "e-swa-browser", from: "swa", to: "browser", kind: "data", d: "M 250 252 C 230 300, 150 300, 140 338", label: "HTML + JS", lx: 165, ly: 292, anchor: "end" },
  { id: "e-browser-api", from: "browser", to: "api", kind: "data", d: "M 238 380 L 452 380", label: "GET /api · traceparent", lx: 345, ly: 368, anchor: "middle" },
  { id: "e-api-redis", from: "api", to: "redis", kind: "cache", d: "M 632 338 C 644 290, 664 250, 702 250", label: "snapshot · Entra ID", lx: 664, ly: 318, anchor: "start" },
  { id: "e-api-upstream", from: "api", to: "upstream", kind: "data", d: "M 668 380 L 877 380", label: "8 paged calls", lx: 772, ly: 368, anchor: "middle" },
  { id: "e-keyvault-api", from: "keyvault", to: "api", kind: "secret", d: "M 692 550 C 640 545, 610 490, 600 422", label: "API key · managed identity", lx: 690, ly: 490, anchor: "start" },
  { id: "e-browser-insights", from: "browser", to: "insights", kind: "telemetry", d: "M 140 422 C 145 500, 180 550, 222 550", label: "page views, fetches", lx: 128, ly: 512, anchor: "end" },
  { id: "e-api-insights", from: "api", to: "insights", kind: "telemetry", d: "M 520 422 C 505 500, 480 545, 438 550", label: "requests, logs, dependencies", lx: 498, ly: 470, anchor: "end" },
];

function DiagramNode({ id, active, onActivate }: { id: NodeId; active: boolean; onActivate: (id: NodeId | null) => void }) {
  const node = nodes[id];
  return (
    <g
      transform={"translate(" + (node.x - NODE_W / 2) + " " + (node.y - NODE_H / 2) + ")"}
      tabIndex={0}
      role="button"
      aria-label={node.title + ": " + node.detail}
      aria-pressed={active}
      onMouseEnter={() => onActivate(id)}
      onFocus={() => onActivate(id)}
      onClick={() => onActivate(id)}
      className="cursor-pointer outline-none"
      style={{ filter: active ? "drop-shadow(0 0 14px var(--diagram-glow))" : undefined, transition: "filter 0.2s" }}
    >
      <rect width={NODE_W} height={NODE_H} rx={16} style={{ fill: "var(--diagram-node)", stroke: active ? "var(--diagram-active)" : "var(--diagram-stroke)" }} strokeWidth={active ? 2 : 1} />
      {node.logo ? (
        <image href={logos[node.logo].src} x={16} y={22} width={40} height={40} />
      ) : (
        <>
          <rect x={16} y={22} width={40} height={40} rx={10} fill="rgba(251,191,36,0.18)" />
          <Database x={24} y={30} size={24} color="var(--flow-secret)" />
        </>
      )}
      <text x={68} y={38} fontSize={15} fontWeight={600} style={{ fill: "var(--diagram-title)" }}>
        {node.title}
      </text>
      <text x={68} y={58} fontSize={12} style={{ fill: "var(--diagram-sub)" }}>
        {node.subtitle}
      </text>
    </g>
  );
}

export function Architecture() {
  const [active, setActive] = useState<NodeId | null>(null);
  const reduced = useReducedMotion();
  const selected = active ? nodes[active] : null;

  return (
    <Section
      id="architecture"
      eyebrow="Architecture"
      title="What serves this page"
      description="Everything except the upstream Inventory API runs in Microsoft Azure, and both repositories deploy themselves through GitHub Actions. Hover or tap a component to follow its connections."
    >
      <Card size="3" className="overflow-hidden">
        <Flex gap="4" wrap="wrap" mb="3" justify="between" align="center">
          <Flex gap="4" wrap="wrap">
            {(Object.keys(kinds) as Kind[]).map((kind) => (
              <Flex key={kind} align="center" gap="2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: kinds[kind].color }} aria-hidden />
                <Text size="1" color="gray">
                  {kinds[kind].label}
                </Text>
              </Flex>
            ))}
          </Flex>
          <Flex align="center" gap="2">
            <Logo name="microsoft" size={14} decorative />
            <Text size="1" color="gray">
              Microsoft Azure · rg-inventory-demo
            </Text>
          </Flex>
        </Flex>

        <ScrollArea type="auto" scrollbars="horizontal">
          <svg viewBox="0 0 1120 610" className="block w-full min-w-[860px]" role="group" aria-label="Architecture diagram" onMouseLeave={() => setActive(null)}>
            <defs>
              <radialGradient id="azure-zone" cx="60%" cy="55%" r="60%">
                <stop offset="0" stopColor="rgba(56,189,248,0.10)" />
                <stop offset="1" stopColor="rgba(56,189,248,0)" />
              </radialGradient>
            </defs>
            <rect x={190} y={150} width={740} height={450} rx={28} fill="url(#azure-zone)" stroke="rgba(56,189,248,0.18)" strokeDasharray="4 6" />
            <image href={logos.azure.src} x={808} y={164} width={18} height={18} />
            <text x={832} y={178} fontSize={12} style={{ fill: "var(--zone-label)" }}>
              Microsoft Azure
            </text>

            {edges.map((edge) => {
              const touches = active === null || edge.from === active || edge.to === active;
              const color = kinds[edge.kind].color;
              return (
                <g key={edge.id} style={{ opacity: touches ? 1 : 0.12, transition: "opacity 0.25s" }}>
                  <path id={edge.id} d={edge.d} fill="none" style={{ stroke: color }} strokeOpacity={0.55} strokeWidth={2} strokeDasharray={edge.kind === "deploy" ? "6 6" : undefined} />
                  <text x={edge.lx} y={edge.ly} fontSize={12} textAnchor={edge.anchor} paintOrder="stroke" strokeWidth={5} style={{ fill: "var(--diagram-label)", stroke: "var(--diagram-halo)" }}>
                    {edge.label}
                  </text>
                  {!reduced &&
                    [0, 1].map((k) => (
                      <circle key={k} r={4} style={{ fill: color, filter: "drop-shadow(0 0 4px " + color + ")" }}>
                        <animateMotion dur="2.8s" begin={"-" + k * 1.4 + "s"} repeatCount="indefinite">
                          <mpath href={"#" + edge.id} />
                        </animateMotion>
                      </circle>
                    ))}
                </g>
              );
            })}

            {(Object.keys(nodes) as NodeId[]).map((id) => (
              <DiagramNode key={id} id={id} active={active === id} onActivate={setActive} />
            ))}
          </svg>
        </ScrollArea>

        <div className="mt-2 min-h-[92px] rounded-xl border border-line-soft bg-subtle p-4" aria-live="polite">
          {selected ? (
            <Flex gap="3" align="start">
              {selected.logo ? <Logo name={selected.logo} size={32} decorative /> : <Database size={28} className="text-amber-600 dark:text-amber-300" />}
              <div>
                <Text as="p" weight="bold">
                  {selected.title} <Badge variant="soft" color="gray" ml="1">{selected.subtitle}</Badge>
                </Text>
                <Text as="p" size="2" color="gray" mt="1">
                  {selected.detail}
                </Text>
              </div>
            </Flex>
          ) : (
            <Flex gap="3" align="center" className="h-full">
              <MousePointerClick size={20} className="text-brand-strong" />
              <Text size="2" color="gray">
                Hover, focus or tap a component to see what it does. Source:{" "}
                <Link href={API_REPO_URL} target="_blank" rel="noreferrer">
                  API
                </Link>{" "}
                ·{" "}
                <Link href={WEB_REPO_URL} target="_blank" rel="noreferrer">
                  web
                </Link>
              </Text>
            </Flex>
          )}
        </div>
      </Card>
    </Section>
  );
}
