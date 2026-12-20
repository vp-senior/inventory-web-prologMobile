"use client";

import { Flex, Link, Separator, Text } from "@radix-ui/themes";
import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL, API_REPO_URL, API_STAGING_URL, type CategoriesResponse, type NormalizationResponse, WEB_REPO_URL, paths } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useSlotStatus } from "@/lib/useSlotStatus";
import { Architecture } from "./Architecture";
import { Hero } from "./Hero";
import { LiveStrip } from "./LiveStrip";
import { Logo } from "./Logo";
import { LogoMarquee } from "./LogoMarquee";
import { Normalization } from "./Normalization";
import { Observability } from "./Observability";
import { Overview } from "./Overview";
import { Releases } from "./Releases";
import { Stack } from "./Stack";
import { TopBar } from "./TopBar";

/** Moves the light on .spotlight cards to wherever the pointer is. */
function useSpotlight() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - box.left + "px");
      card.style.setProperty("--my", event.clientY - box.top + "px");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
}

export function App() {
  const [category, setCategory] = useState("");
  const [attempt, setAttempt] = useState(0);
  useSpotlight();

  // The unfiltered report drives the filter, the chart and the live strip; a selection asks the API to filter.
  const all = useApi<CategoriesResponse>(paths.categories(), attempt);
  const filtered = useApi<CategoriesResponse>(category ? paths.categories(category) : null, attempt);
  const normalization = useApi<NormalizationResponse>(paths.normalization, attempt);
  const production = useSlotStatus(API_BASE_URL);
  const staging = useSlotStatus(API_STAGING_URL);
  const shown = category ? filtered : all;

  const reported = useMemo(() => (all.data ? new Set(all.data.categories.map((c) => c.category)) : null), [all.data]);
  const retry = () => setAttempt((n) => n + 1);

  return (
    <>
      <div className="app-backdrop" aria-hidden />
      <div className="app-grid" aria-hidden />
      <TopBar production={production} />

      <main className="mx-auto max-w-7xl px-6">
        <Hero />
        <LiveStrip report={all.data} normalization={normalization.data} production={production} staging={staging} lastAnswerMs={shown.durationMs} />
        <LogoMarquee />
        <Overview all={all} shown={shown} category={category} onCategory={setCategory} onRetry={retry} />
        <Normalization data={normalization.data} error={normalization.error} onRetry={retry} reported={reported} selected={category} />
        <Releases production={production} staging={staging} />
        <Observability />
        <Architecture />
        <Stack />
      </main>

      <footer className="mx-auto max-w-7xl px-6 pb-12">
        <Separator size="4" mb="5" />
        <Flex justify="between" wrap="wrap" gap="3" align="center">
          <Flex align="center" gap="2">
            <Logo name="microsoft" size={14} decorative />
            <Text size="1" color="gray">
              Runs on Microsoft Azure · API: <Link href={API_BASE_URL + "/api/inventory/categories"}>{API_BASE_URL}</Link>
            </Text>
          </Flex>
          <Flex gap="4" align="center">
            <Logo name="github" size={14} decorative />
            <Link size="1" color="gray" href={API_REPO_URL}>
              API source
            </Link>
            <Link size="1" color="gray" href={WEB_REPO_URL}>
              Web source
            </Link>
          </Flex>
        </Flex>
        <Text as="p" size="1" color="gray" mt="3" className="opacity-60">
          Product names and logos are trademarks of their owners and are shown only to name the technology used.
        </Text>
      </footer>
    </>
  );
}
