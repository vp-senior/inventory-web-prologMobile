"use client";

import { Flex, Grid, ScrollArea, SegmentedControl, Skeleton, Text } from "@radix-ui/themes";
import { Boxes, CircleCheck, Database, Layers, Package } from "lucide-react";
import type { ReactNode } from "react";
import type { CategoriesResponse } from "@/lib/api";
import { formatCount, formatMoney } from "@/lib/format";
import { useCountUp } from "@/lib/useCountUp";
import { CategoryCard } from "./CategoryCard";
import { ErrorNotice } from "./ErrorNotice";
import { ResponseTiming } from "./ResponseTiming";
import { GlowCard, IconTile, Section } from "./ui";
import { ValueChart } from "./ValueChart";

type Loaded = { data?: CategoriesResponse; error?: unknown; loading: boolean; startedAt?: number; durationMs?: number };

export function Overview({
  all,
  shown,
  category,
  onCategory,
  onRetry,
}: {
  all: Loaded;
  shown: Loaded;
  category: string;
  onCategory: (category: string) => void;
  onRetry: () => void;
}) {
  const totalValue = all.data ? all.data.categories.reduce((sum, c) => sum + c.totalInventoryValue, 0) : 0;

  return (
    <Section
      id="overview"
      eyebrow="Overview"
      title="Inventory by category"
      description="Every page of the upstream Inventory API, verified complete, then aggregated by category. Records with zero quantity are excluded from the figures."
      action={
        shown.data && shown.startedAt !== undefined && shown.durationMs !== undefined && !shown.loading ? (
          <ResponseTiming retrievedAt={shown.data.summary.retrievedAt} startedAt={shown.startedAt} durationMs={shown.durationMs} />
        ) : null
      }
    >
      <ScrollArea type="auto" scrollbars="horizontal" className="mb-6 pb-2">
        <SegmentedControl.Root
          value={category || "all"}
          onValueChange={(value) => onCategory(value === "all" ? "" : value)}
          size="2"
          radius="full"
          aria-label="Filter by category"
        >
          <SegmentedControl.Item value="all">All categories</SegmentedControl.Item>
          {all.data?.categories.map((c) => (
            <SegmentedControl.Item key={c.category} value={c.category}>
              {c.category}
            </SegmentedControl.Item>
          ))}
        </SegmentedControl.Root>
      </ScrollArea>

      {shown.error ? (
        <ErrorNotice error={shown.error} onRetry={onRetry} />
      ) : !shown.data ? (
        <Flex direction="column" gap="4">
          <Text size="2" color="gray">
            Loading the verified snapshot. Only when no snapshot exists yet does the API read every upstream page, which takes about 11 seconds because of its rate limit.
          </Text>
          <Grid columns={{ initial: "2", md: "5" }} gap="3">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} height="112px" style={{ borderRadius: 12 }} />
            ))}
          </Grid>
          <Skeleton height="260px" style={{ borderRadius: 12 }} />
        </Flex>
      ) : (
        <div className={shown.loading ? "opacity-60 transition-opacity" : "transition-opacity"}>
          <Grid columns={{ initial: "2", md: "5" }} gap="3">
            <Kpi icon={<Package size={18} />} tone="indigo" label="Inventory value" value={shown.data.categories.reduce((s, c) => s + c.totalInventoryValue, 0)} format={formatMoney} note="stock on hand at current prices" />
            <Kpi icon={<Database size={18} />} tone="cyan" label="Records read" value={shown.data.summary.totalRecords} format={formatCount} note="every page, verified complete" />
            <Kpi icon={<CircleCheck size={18} />} tone="green" label="Available" value={shown.data.summary.availableRecords} format={formatCount} note="quantity above zero" />
            <Kpi icon={<Layers size={18} />} tone="amber" label="Excluded" value={shown.data.summary.excludedRecords} format={formatCount} note="zero stock" />
            <Kpi icon={<Boxes size={18} />} tone="violet" label="Categories" value={shown.data.summary.categoryCount} format={formatCount} note="with stock on hand" />
          </Grid>

          {all.data && all.data.categories.length > 0 && (
            <div className="mt-4">
              <ValueChart categories={all.data.categories} selected={category} onSelect={onCategory} />
            </div>
          )}

          {shown.data.categories.length === 0 ? (
            <Text as="p" mt="4" color="gray">
              No category with stock matches this selection.
            </Text>
          ) : (
            <Grid columns={{ initial: "1", sm: "2", lg: "3" }} gap="4" mt="4">
              {shown.data.categories.map((c) => (
                <CategoryCard key={c.category} category={c} totalValue={totalValue} />
              ))}
            </Grid>
          )}
        </div>
      )}
    </Section>
  );
}

function Kpi({
  icon,
  tone,
  label,
  value,
  format,
  note,
}: {
  icon: ReactNode;
  tone: "indigo" | "cyan" | "green" | "amber" | "violet";
  label: string;
  value: number;
  format: (value: number) => string;
  note: string;
}) {
  const animated = useCountUp(value);
  const shownValue = Number.isInteger(value) ? Math.round(animated) : animated;
  return (
    <GlowCard size="2">
      <Flex align="center" gap="2">
        <IconTile tone={tone}>{icon}</IconTile>
        <Text size="2" color="gray">
          {label}
        </Text>
      </Flex>
      <Text as="p" size="6" weight="bold" mt="3" className="tabular-nums">
        {format(shownValue)}
      </Text>
      <Text as="p" size="1" color="gray">
        {note}
      </Text>
    </GlowCard>
  );
}
