"use client";

import { Badge, Box, Button, Callout, Card, DataList, Flex, Grid, Heading, Link, Skeleton, Text } from "@radix-ui/themes";
import { CircleCheck, ExternalLink, GitBranch, Package, RefreshCw, Rocket, ScanSearch } from "lucide-react";
import { API_BASE_URL, API_REPO_URL, API_STAGING_URL, compareVersions, paths } from "@/lib/api";
import { cx } from "@/lib/cx";
import { formatClock, formatDuration } from "@/lib/format";
import type { SlotStatus } from "@/lib/useSlotStatus";
import { Logo } from "./Logo";
import { LiveDot, Section } from "./ui";

const pipeline = [
  { label: "Build & test", icon: Package },
  { label: "Deploy to staging", icon: Rocket },
  { label: "Validate staging", icon: ScanSearch },
  { label: "Approve & swap", icon: RefreshCw },
  { label: "Validate production", icon: CircleCheck },
];

export function Releases({ production, staging }: { production: SlotStatus | null; staging: SlotStatus | null }) {
  return (
    <Section
      id="releases"
      eyebrow="Releases"
      title="Zero-downtime releases through slots"
      description="Each push to main builds a new version, deploys it to the staging slot and validates it there. After an approval it is swapped into production; the previous release stays in staging as the rollback."
      action={
        <Button variant="soft" asChild>
          <a href={API_REPO_URL + "/actions/workflows/deploy.yml"} target="_blank" rel="noreferrer">
            <GitBranch size={16} /> Pipeline runs <ExternalLink size={14} />
          </a>
        </Button>
      }
    >
      <Card size="3" mb="4">
        <Flex align="center" gap="2" mb="4">
          <Logo name="githubActions" size={18} decorative />
          <Text size="2" weight="medium">
            GitHub Actions · deploy.yml
          </Text>
        </Flex>
        <ol className="grid gap-3 sm:grid-cols-5">
          {pipeline.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.label} className="relative flex items-center gap-3 sm:flex-col sm:text-center">
                {index < pipeline.length - 1 && <span className="absolute top-5 left-[calc(50%+1.75rem)] hidden h-0.5 w-[calc(100%-3.5rem)] flow-line sm:block" aria-hidden />}
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-brand-line bg-brand-soft text-brand-strong">
                  <Icon size={18} />
                </span>
                <Text size="2" weight="medium">
                  {step.label}
                </Text>
              </li>
            );
          })}
        </ol>
      </Card>

      <Grid columns={{ initial: "1", md: "2" }} gap="4">
        <SlotCard name="Production" tone="green" baseUrl={API_BASE_URL} status={production} />
        <SlotCard name="Staging" tone="violet" baseUrl={API_STAGING_URL} status={staging} />
      </Grid>

      <Callout.Root mt="4" variant="surface" color="grass">
        <Callout.Icon>
          <RefreshCw size={16} />
        </Callout.Icon>
        <Callout.Text>{describe(production, staging)}</Callout.Text>
      </Callout.Root>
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
  if (order > 0) return "Staging runs v" + stage.version + ", newer than production's v" + prod.version + ": a release candidate being validated before the swap.";
  if (order < 0) return "Staging holds v" + stage.version + ", the previous release. Swapping the slots again would roll production back to it.";
  return "Both slots run v" + prod.version + ".";
}

function SlotCard({ name, tone, baseUrl, status }: { name: string; tone: "green" | "violet"; baseUrl: string; status: SlotStatus | null }) {
  const info = status?.info;

  return (
    <Card size="3" className={cx("relative overflow-hidden", tone === "green" ? "slot-green" : "slot-violet")}>
      <Flex justify="between" align="center">
        <Flex align="center" gap="2">
          <Logo name="appService" size={24} decorative />
          <Heading size="4">{name}</Heading>
        </Flex>
        {status && (
          <Badge color={status.healthy ? "green" : "red"} variant="soft" radius="full">
            <LiveDot tone={status.healthy ? "green" : "red"} />
            {status.healthy ? "Healthy" : "Not responding"}
          </Badge>
        )}
      </Flex>

      {!status ? (
        <Skeleton height="120px" mt="4" />
      ) : info ? (
        <>
          <Text as="p" mt="4" className={cx("font-mono text-5xl font-semibold tracking-tight", tone === "green" ? "text-emerald-600 dark:text-emerald-300" : "text-violet-600 dark:text-violet-300")}>
            v{info.version}
          </Text>
          <DataList.Root mt="4" size="2">
            <DataList.Item>
              <DataList.Label minWidth="88px">Commit</DataList.Label>
              <DataList.Value>
                {info.commit ? (
                  <Link href={API_REPO_URL + "/commit/" + info.commit} target="_blank" rel="noreferrer" className="font-mono">
                    {info.commit.slice(0, 7)}
                  </Link>
                ) : (
                  "unknown"
                )}
              </DataList.Value>
            </DataList.Item>
            <DataList.Item>
              <DataList.Label minWidth="88px">Slot</DataList.Label>
              <DataList.Value>
                <Badge variant="outline" color="gray" className="font-mono">
                  {info.slot}
                </Badge>
              </DataList.Value>
            </DataList.Item>
            <DataList.Item>
              <DataList.Label minWidth="88px">Checked</DataList.Label>
              <DataList.Value>
                <Text color="gray">
                  {formatClock(status.checkedAt)} · {formatDuration(status.durationMs)}
                </Text>
              </DataList.Value>
            </DataList.Item>
          </DataList.Root>
        </>
      ) : (
        <Text as="p" mt="4" color="gray">
          No answer from this slot (last checked {formatClock(status.checkedAt)}).
        </Text>
      )}

      <Box mt="4">
        <Link href={baseUrl + paths.deployment} target="_blank" rel="noreferrer" size="1" color="gray" className="truncate">
          {baseUrl + paths.deployment}
        </Link>
      </Box>
    </Card>
  );
}
