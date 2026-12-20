import { Badge, Card, Flex, Grid, Link, Text } from "@radix-ui/themes";
import { Activity, ArrowDown, Cloud, Database, GitBranch, Globe, KeyRound, Server } from "lucide-react";
import type { ReactNode } from "react";
import { API_REPO_URL, WEB_REPO_URL } from "@/lib/api";
import { IconTile, Section } from "./ui";

function Node({ icon, tone, title, subtitle, children }: { icon: ReactNode; tone: "indigo" | "cyan" | "violet" | "amber" | "green" | "gray"; title: string; subtitle: string; children?: ReactNode }) {
  return (
    <Card size="3" className="lift h-full">
      <Flex align="center" gap="3">
        <IconTile tone={tone}>{icon}</IconTile>
        <div>
          <Text as="p" weight="bold">
            {title}
          </Text>
          <Text as="p" size="1" color="gray">
            {subtitle}
          </Text>
        </div>
      </Flex>
      {children && (
        <Text as="div" size="2" color="gray" mt="3">
          {children}
        </Text>
      )}
    </Card>
  );
}

function Connector({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-1 lg:px-1" aria-hidden>
      <ArrowDown size={18} className="text-slate-500 lg:hidden" />
      <span className="hidden h-0.5 w-14 rounded-full flow-line lg:block" />
      <Text size="1" color="gray" className="text-center whitespace-nowrap">
        {label}
      </Text>
    </div>
  );
}

export function Architecture() {
  return (
    <Section
      id="architecture"
      eyebrow="Architecture"
      title="What serves this page"
      description="Everything except the upstream Inventory API runs in Microsoft Azure, and both repositories deploy themselves through GitHub Actions."
    >
      <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1fr_auto_1.35fr_auto_1fr]">
        <Node icon={<Globe size={18} />} tone="gray" title="Browser" subtitle="React 19 + Radix UI">
          Calls the API directly; CORS allows only this site and the trace headers.
        </Node>
        <Connector label="HTTPS" />
        <Node icon={<Cloud size={18} />} tone="indigo" title="Static Web Apps" subtitle="Next.js 16 static export">
          Free tier, deployed from{" "}
          <Link href={WEB_REPO_URL} target="_blank" rel="noreferrer">
            the web repo
          </Link>
          .
        </Node>
        <Connector label="JSON" />
        <Node icon={<Server size={18} />} tone="indigo" title="App Service" subtitle=".NET 10 Web API · Linux S1">
          <Flex gap="2" mb="2">
            <Badge color="green" variant="soft">
              production
            </Badge>
            <Badge color="violet" variant="soft">
              staging
            </Badge>
          </Flex>
          Pages, verifies, caches for 5 minutes and aggregates. Fails closed: never a partial dataset.
        </Node>
        <Connector label="8 paged calls" />
        <Node icon={<Database size={18} />} tone="amber" title="Upstream API" subtitle="Third party · 5 requests / 10 s">
          Inconsistent category spellings and a repeated record on even pages.
        </Node>
      </div>

      <Grid columns={{ initial: "1", md: "3" }} gap="4" mt="4">
        <Node icon={<KeyRound size={18} />} tone="violet" title="Key Vault" subtitle="Upstream API key">
          Read through each slot&apos;s managed identity. No secret in code, settings or GitHub.
        </Node>
        <Node icon={<Activity size={18} />} tone="cyan" title="Application Insights" subtitle="Azure Monitor · OpenTelemetry">
          Browser and API telemetry in one place: requests, dependencies, logs, availability and alerts.
        </Node>
        <Node icon={<GitBranch size={18} />} tone="green" title="GitHub Actions" subtitle="CI/CD for both repositories">
          Signs in to Azure with OIDC, so no password is stored.{" "}
          <Link href={API_REPO_URL} target="_blank" rel="noreferrer">
            API repo
          </Link>
        </Node>
      </Grid>
    </Section>
  );
}
