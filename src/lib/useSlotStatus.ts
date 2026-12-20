"use client";

import { useEffect, useState } from "react";
import { type DeploymentInfo, getJson, paths } from "./api";
import { ensureTelemetry } from "./telemetry";

export type SlotStatus = {
  checkedAt: Date;
  info: DeploymentInfo | null;
  healthy: boolean;
  durationMs: number;
};

/** Polls one App Service slot: which build it runs (/api/deployment) and whether it is alive (/healthz). */
export function useSlotStatus(baseUrl: string, intervalMs = 15000) {
  const [status, setStatus] = useState<SlotStatus | null>(null);

  useEffect(() => {
    ensureTelemetry();
    const controller = new AbortController();
    const { signal } = controller;

    async function check() {
      const started = performance.now();
      const [info, health] = await Promise.allSettled([
        getJson<DeploymentInfo>(paths.deployment, { base: baseUrl, signal }),
        fetch(baseUrl + paths.health, { signal }).then((response) => response.ok),
      ]);
      if (signal.aborted) return;
      setStatus({
        checkedAt: new Date(),
        info: info.status === "fulfilled" ? info.value : null,
        healthy: health.status === "fulfilled" && health.value,
        durationMs: performance.now() - started,
      });
    }

    void check();
    const timer = setInterval(() => void check(), intervalMs);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [baseUrl, intervalMs]);

  return status;
}
