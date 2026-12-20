"use client";

import { useEffect, useState } from "react";
import { getJson } from "./api";
import { ensureTelemetry } from "./telemetry";

type Settled<T> = { key: string; data?: T; error?: unknown; startedAt: number; durationMs: number };

/**
 * Loads `path` from the API (nothing when it is null). While a new path loads, the previous
 * data stays available so the page doesn't jump; `loading` says it is out of date.
 * `startedAt` (epoch ms) and `durationMs` describe the request that produced `data`.
 */
export function useApi<T>(path: string | null, attempt = 0) {
  const key = path === null ? "" : path + "#" + attempt;
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    if (path === null) return;
    ensureTelemetry();
    const controller = new AbortController();
    const startedAt = Date.now();
    const started = performance.now();
    getJson<T>(path, { signal: controller.signal }).then(
      (data) => setSettled({ key, data, startedAt, durationMs: performance.now() - started }),
      (error) => {
        if (!controller.signal.aborted) setSettled({ key, error, startedAt, durationMs: performance.now() - started });
      },
    );
    return () => controller.abort();
  }, [path, key]);

  const current = settled?.key === key;
  return {
    data: settled?.data,
    error: current ? settled?.error : undefined,
    loading: path !== null && !current,
    startedAt: settled?.startedAt,
    durationMs: settled?.durationMs,
  };
}
