"use client";

import { Button, Card, DataList, Flex, Heading, Skeleton, Text } from "@radix-ui/themes";
import { ArrowRight, Sparkles } from "lucide-react";
import type { CategoriesResponse, NormalizationResponse } from "@/lib/api";
import { formatCount, formatDuration } from "@/lib/format";
import { useCountUp } from "@/lib/useCountUp";
import type { SlotStatus } from "@/lib/useSlotStatus";
import { LiveDot, TechBadge } from "./ui";

const stack = [".NET 10", "Next.js 16", "React 19", "Radix UI", "App Service", "Static Web Apps", "Key Vault", "Application Insights"];

export function Hero({
  report,
  normalization,
  production,
  staging,
  lastAnswerMs,
}: {
  report?: CategoriesResponse;
  normalization?: NormalizationResponse;
  production: SlotStatus | null;
  staging: SlotStatus | null;
  lastAnswerMs?: number;
}) {
  const records = useCountUp(report?.summary.totalRecords ?? 0);
  const spellings = useCountUp(normalization?.rawSpellingCount ?? 0);

  return (
    <section id="top" className="grid items-center gap-12 pt-16 pb-10 lg:grid-cols-[1.25fr_1fr] lg:pt-24">
      <div className="rise">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-200">
          <Sparkles size={14} /> Live on Microsoft Azure
        </span>
        <h1 className="mt-6 text-4xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
          Many inconsistent sources in.
          <br />
          <span className="text-gradient">One verified report out.</span>
        </h1>
        <Text as="p" size="4" color="gray" mt="5" className="max-w-xl leading-relaxed">
          A .NET 10 API reads every page of a rate-limited upstream, proves the dataset is complete,
          normalizes its category spellings and serves the report to this React front end. It is
          released through App Service staging slots, keeps its secret in Key Vault and is traced end
          to end in Application Insights.
        </Text>
        <Flex gap="3" mt="7" wrap="wrap">
          <Button size="3" asChild>
            <a href="#overview">
              Explore the data <ArrowRight size={16} />
            </a>
          </Button>
          <Button size="3" variant="soft" color="gray" asChild>
            <a href="#architecture">How it is built</a>
          </Button>
        </Flex>
        <Flex gap="2" mt="7" wrap="wrap">
          {stack.map((item) => (
            <TechBadge key={item}>{item}</TechBadge>
          ))}
        </Flex>
      </div>

      <Card size="3" className="rise glow-card">
        <Flex align="center" justify="between" mb="4">
          <Heading size="4">Live system</Heading>
          <Flex align="center" gap="2">
            <LiveDot />
            <Text size="1" color="gray">
              updates every 15 s
            </Text>
          </Flex>
        </Flex>
        <DataList.Root size="2">
          <DataList.Item>
            <DataList.Label minWidth="130px">Production API</DataList.Label>
            <DataList.Value>
              {production?.info ? (
                <Text className="font-mono" weight="bold">
                  v{production.info.version} <Text color={production.healthy ? "green" : "red"}>{production.healthy ? "healthy" : "down"}</Text>
                </Text>
              ) : (
                <Skeleton width="120px" height="18px" />
              )}
            </DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label minWidth="130px">Staging slot</DataList.Label>
            <DataList.Value>
              {staging?.info ? (
                <Text className="font-mono">v{staging.info.version}</Text>
              ) : staging ? (
                <Text color="gray">not answering</Text>
              ) : (
                <Skeleton width="80px" height="18px" />
              )}
            </DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label minWidth="130px">Records verified</DataList.Label>
            <DataList.Value>
              {report ? (
                <Text weight="bold" className="tabular-nums">
                  {formatCount(Math.round(records))} <Text color="gray">of {formatCount(report.summary.totalRecords)}, every page</Text>
                </Text>
              ) : (
                <Skeleton width="140px" height="18px" />
              )}
            </DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label minWidth="130px">Normalization</DataList.Label>
            <DataList.Value>
              {normalization ? (
                <Text weight="bold" className="tabular-nums">
                  {Math.round(spellings)} spellings → {normalization.canonicalCategoryCount} categories
                </Text>
              ) : (
                <Skeleton width="160px" height="18px" />
              )}
            </DataList.Value>
          </DataList.Item>
          <DataList.Item>
            <DataList.Label minWidth="130px">Last answer</DataList.Label>
            <DataList.Value>
              {lastAnswerMs !== undefined ? <Text className="tabular-nums">{formatDuration(lastAnswerMs)}</Text> : <Skeleton width="60px" height="18px" />}
            </DataList.Value>
          </DataList.Item>
        </DataList.Root>
      </Card>
    </section>
  );
}
