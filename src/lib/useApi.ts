"use client";

import { useEffect, useState } from "react";
import { getJson } from "./api";

type Settled<T> = { key: string; data?: T; error?: unknown };

/**
 * Loads `path` from the API (nothing when it is null). While a new path loads, the previous
 * data stays available so the page doesn't jump; `loading` says it is out of date.
 */
export function useApi<T>(path: string | null, attempt = 0) {
  const key = path === null ? "" : `${path}#${attempt}`;
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    if (path === null) return;
    const controller = new AbortController();
    getJson<T>(path, controller.signal).then(
      (data) => setSettled({ key, data }),
      (error) => {
        if (!controller.signal.aborted) setSettled({ key, error });
      },
    );
    return () => controller.abort();
  }, [path, key]);

  const current = settled?.key === key;
  return {
    data: settled?.data,
    error: current ? settled?.error : undefined,
    loading: path !== null && !current,
  };
}
