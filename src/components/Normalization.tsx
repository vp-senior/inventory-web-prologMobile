"use client";

import { Badge, Box, Card, Flex, Grid, Skeleton, Text } from "@radix-ui/themes";
import { ArrowRight } from "lucide-react";
import type { NormalizationResponse } from "@/lib/api";
import { cx } from "@/lib/cx";
import { formatCount } from "@/lib/format";
import { ErrorNotice } from "./ErrorNotice";
import { RawSpelling } from "./RawSpelling";
import { GlowCard, Section } from "./ui";

const rules = [
  { name: "Trim", detail: "Leading and trailing spaces go.", before: "  toys ", after: "toys" },
  { name: "Collapse spaces", detail: "Runs of spaces become one.", before: "home  & kitchen", after: "home & kitchen" },
  { name: "Title case", detail: "Every word is capitalised.", before: "OFFICE SUPPLIES", after: "Office Supplies" },
];

export function Normalization({
  data,
  error,
  onRetry,
  reported,
  selected,
}: {
  data?: NormalizationResponse;
  error?: unknown;
  onRetry: () => void;
  reported: Set<string> | null;
  selected: string;
}) {
  return (
    <Section
      id="normalization"
      eyebrow="Normalization"
      title="Every spelling lands in exactly one category"
      description="The upstream spells the same category many ways. Three rules run before grouping. Amber dots mark the spaces that get removed."
    >
      <Grid columns={{ initial: "1", md: "3" }} gap="4">
        {rules.map((rule, index) => (
          <GlowCard key={rule.name} size="3">
            <Flex align="center" gap="3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-bold text-white">
                {index + 1}
              </span>
              <Box>
                <Text as="p" weight="bold">
                  {rule.name}
                </Text>
                <Text as="p" size="1" color="gray">
                  {rule.detail}
                </Text>
              </Box>
            </Flex>
            <Flex align="center" gap="2" mt="4" wrap="wrap">
              <RawSpelling spelling={rule.before} />
              <ArrowRight size={14} className="text-slate-500" />
              <RawSpelling spelling={rule.after} tone="indigo" />
            </Flex>
          </GlowCard>
        ))}
      </Grid>

      <Card size="4" mt="4">
        {error ? (
          <ErrorNotice error={error} onRetry={onRetry} />
        ) : !data ? (
          <Flex direction="column" gap="3">
            {Array.from({ length: 5 }, (_, index) => (
              <Skeleton key={index} height="44px" />
            ))}
          </Flex>
        ) : (
          <>
            <Flex align="baseline" gap="4" wrap="wrap">
              <span className="text-6xl font-semibold tracking-tight text-white tabular-nums">{formatCount(data.rawSpellingCount)}</span>
              <Text size="4" color="gray">
                raw spellings
              </Text>
              <ArrowRight size={32} className="self-center text-indigo-400" />
              <span className="text-gradient text-6xl font-semibold tracking-tight tabular-nums">{formatCount(data.canonicalCategoryCount)}</span>
              <Text size="4" color="gray">
                canonical categories
              </Text>
              <Text size="2" color="gray">
                across {formatCount(data.totalRecords)} records, including those without stock
              </Text>
            </Flex>

            <ul className="mt-8 space-y-3">
              {data.categories.map((category) => {
                const omitted = reported !== null && !reported.has(category.category);
                const highlighted = selected !== "" && selected === category.category;
                return (
                  <li
                    key={category.category}
                    className={cx(
                      "grid gap-4 rounded-xl border p-4 transition-colors md:grid-cols-[1fr_5rem_15rem] md:items-center",
                      highlighted ? "border-indigo-400/50 bg-indigo-500/10" : "border-white/5 bg-white/[0.015] hover:border-white/10",
                    )}
                  >
                    <ul className="flex flex-wrap gap-2" aria-label={"Raw spellings of " + category.category}>
                      {category.spellings.map((spelling) => (
                        <li key={spelling.spelling} className="flex items-center gap-1">
                          <RawSpelling spelling={spelling.spelling} />
                          <Text size="1" color="gray" className="tabular-nums">
                            ×{spelling.recordCount}
                          </Text>
                        </li>
                      ))}
                    </ul>
                    <div className="hidden h-0.5 w-full rounded-full flow-line md:block" aria-hidden />
                    <div className="rounded-lg border border-indigo-400/20 bg-indigo-500/10 px-4 py-3">
                      <Flex justify="between" align="center" gap="2">
                        <Text weight="bold">{category.category}</Text>
                        {omitted ? (
                          <Badge color="amber" variant="soft">
                            no stock
                          </Badge>
                        ) : (
                          <Badge color="green" variant="soft">
                            in report
                          </Badge>
                        )}
                      </Flex>
                      <Text as="p" size="1" color="gray" mt="1">
                        {category.spellings.length} spellings · {formatCount(category.recordCount)} records
                      </Text>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </Card>
    </Section>
  );
}
