"use client";

import { Card, Skeleton, Text } from "@radix-ui/themes";
import type { ReactNode } from "react";
import type { CategoriesResponse, NormalizationResponse } from "@/lib/api";
import { formatCount, formatDuration } from "@/lib/format";
import { useCountUp } from "@/lib/useCountUp";
import type { SlotStatus } from "@/lib/useSlotStatus";
import { Logo } from "./Logo";
import { LiveDot } from "./ui";

function Cell({ label, children, logo }: { label: string; children: ReactNode; logo?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 px-5 py-4">
      <span className="flex items-center gap-2 text-xs font-medium tracking-wide text-slate-400 uppercase">
        {logo}
        {label}
      </span>
      <div className="min-h-7 text-lg font-semibold text-white tabular-nums">{children}</div>
    </div>
  );
}

/** The live state of the system, one line: both slots, the dataset and the last answer. */
export function LiveStrip({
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
    <Card size="1" className="glow-card rise">
      <div className="flex items-center gap-2 border-b border-white/5 px-5 py-2.5">
        <LiveDot />
        <Text size="1" color="gray">
          Live system · checked every 15 seconds
        </Text>
      </div>
      <div className="grid grid-cols-2 divide-white/5 md:grid-cols-5 md:divide-x">
        <Cell label="Production" logo={<Logo name="appService" size={14} decorative />}>
          {production?.info ? (
            <span className="font-mono">
              v{production.info.version} <span className={production.healthy ? "text-emerald-400" : "text-rose-400"}>●</span>
            </span>
          ) : production ? (
            <span className="text-rose-300">not answering</span>
          ) : (
            <Skeleton width="90px" height="22px" />
          )}
        </Cell>
        <Cell label="Staging" logo={<Logo name="appService" size={14} decorative />}>
          {staging?.info ? <span className="font-mono">v{staging.info.version}</span> : staging ? <span className="text-slate-400">not answering</span> : <Skeleton width="70px" height="22px" />}
        </Cell>
        <Cell label="Records verified">
          {report ? (
            <>
              {formatCount(Math.round(records))}
              <span className="text-sm font-normal text-slate-400"> / every page</span>
            </>
          ) : (
            <Skeleton width="100px" height="22px" />
          )}
        </Cell>
        <Cell label="Normalization">
          {normalization ? (
            <>
              {Math.round(spellings)} <span className="text-sky-300">→</span> {normalization.canonicalCategoryCount}
              <span className="text-sm font-normal text-slate-400"> categories</span>
            </>
          ) : (
            <Skeleton width="100px" height="22px" />
          )}
        </Cell>
        <Cell label="Last answer">{lastAnswerMs !== undefined ? formatDuration(lastAnswerMs) : <Skeleton width="60px" height="22px" />}</Cell>
      </div>
    </Card>
  );
}
