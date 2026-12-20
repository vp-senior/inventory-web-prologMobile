"use client";

import { ApplicationInsights, DistributedTracingModes } from "@microsoft/applicationinsights-web";
import { API_BASE_URL, API_STAGING_URL } from "./api";

/**
 * Browser telemetry to the same Application Insights resource as the API. Fetch calls to the API get
 * a W3C traceparent header, so the page view, the browser's API call, the API's request and its
 * upstream calls all share one operation id.
 */
const connectionString = process.env.NEXT_PUBLIC_APPINSIGHTS_CONNECTION_STRING;

export const telemetryEnabled = Boolean(connectionString);

let instance: ApplicationInsights | null = null;

/** Starts telemetry once, before the first API call, so that call is already correlated. */
export function ensureTelemetry(): void {
  if (instance || !connectionString || typeof window === "undefined") return;

  const apiHosts = [API_BASE_URL, API_STAGING_URL].map((url) => new URL(url).host);
  instance = new ApplicationInsights({
    config: {
      connectionString,
      distributedTracingMode: DistributedTracingModes.W3C,
      enableCorsCorrelation: true,
      correlationHeaderDomains: apiHosts,
      disableCookiesUsage: true,
      enableAutoRouteTracking: false,
    },
  });
  instance.loadAppInsights();
  instance.addTelemetryInitializer((item) => {
    item.tags = item.tags ?? {};
    item.tags["ai.cloud.role"] = "inventory-web";
  });
  instance.trackPageView();
}

/** The operation id this page's telemetry and API calls share, once telemetry has started. */
export function currentOperationId(): string | null {
  return instance?.context?.telemetryTrace?.traceID ?? null;
}
