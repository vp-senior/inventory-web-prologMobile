"use client";

import { Badge, Box, Callout, Card, Code, Flex, Grid, Heading, IconButton, Text, Tooltip } from "@radix-ui/themes";
import { Activity, ArrowRight, Bell, Check, Copy, FileCode, Globe, Radar, Server, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { currentOperationId, telemetryEnabled } from "@/lib/telemetry";
import { Logo } from "./Logo";
import { IconTile, Section } from "./ui";

const monitors = [
  { icon: FileCode, title: "Structured logs", text: "Startup, cache refreshes, reports served and failures, as traces with their fields." },
  { icon: Activity, title: "Requests and dependencies", text: "Every API request and each paged upstream call, tagged with version and slot." },
  { icon: Timer, title: "Availability test", text: "Production /healthz every 15 minutes from two regions." },
  { icon: Bell, title: "Alerts", text: "Server errors above 3 in 5 minutes, and any failed availability check." },
  { icon: Radar, title: "Release annotations", text: "Each release is marked on the charts, so a spike lines up with its deployment." },
];

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    });
  };
  return { copied, copy };
}

export function Observability() {
  const [operationId, setOperationId] = useState<string | null>(null);
  const { copied, copy } = useCopy();

  useEffect(() => {
    // Telemetry starts with the first API call; read the id once it exists.
    const timer = setInterval(() => {
      const id = currentOperationId();
      if (id) {
        setOperationId(id);
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, []);

  const query = [
    "union pageViews, dependencies, requests, traces",
    '| where operation_Id == "' + (operationId ?? "<operation id>") + '"',
    "| project timestamp, itemType, cloud_RoleName, name, duration, message",
    "| order by timestamp asc",
  ].join("\n");

  return (
    <Section
      id="observability"
      eyebrow="Observability"
      title="Traced from this browser to the upstream"
      description="The page and the API report to the same Application Insights resource. Each API call carries a W3C traceparent header, so one operation id links the page view, the browser's call, the API's request, its logs and its upstream calls."
    >
      <Grid columns={{ initial: "1", lg: "2" }} gap="4">
        <Card size="3">
          <Flex align="center" gap="2">
            <Logo name="appInsights" size={24} decorative />
            <Heading size="4">Trace this page</Heading>
          </Flex>
          <Flex align="center" gap="2" mt="4" wrap="wrap">
            {[
              { icon: Globe, label: "Browser" },
              { icon: Server, label: "API request" },
              { icon: FileCode, label: "Logs" },
              { icon: Activity, label: "Upstream calls" },
            ].map((step, index, all) => {
              const Icon = step.icon;
              return (
                <Flex key={step.label} align="center" gap="2">
                  <Badge size="2" variant="surface" radius="full">
                    <Icon size={14} /> {step.label}
                  </Badge>
                  {index < all.length - 1 && <ArrowRight size={14} className="text-slate-500" />}
                </Flex>
              );
            })}
          </Flex>

          {telemetryEnabled ? (
            <>
              <Text as="p" size="2" color="gray" mt="5">
                This page&apos;s operation id
              </Text>
              <Flex align="center" gap="2" mt="1">
                <Code size="3" variant="soft" className="truncate">
                  {operationId ?? "starting..."}
                </Code>
                {operationId && (
                  <Tooltip content={copied === "id" ? "Copied" : "Copy operation id"}>
                    <IconButton variant="soft" color="gray" onClick={() => copy("id", operationId)} aria-label="Copy operation id">
                      {copied === "id" ? <Check size={16} /> : <Copy size={16} />}
                    </IconButton>
                  </Tooltip>
                )}
              </Flex>
              <Text as="p" size="2" color="gray" mt="5">
                Paste into Application Insights → Logs:
              </Text>
              <Box className="relative mt-2">
                <pre className="overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-cyan-100">{query}</pre>
                <span className="absolute top-2 right-2">
                  <Tooltip content={copied === "query" ? "Copied" : "Copy query"}>
                    <IconButton size="1" variant="soft" color="gray" onClick={() => copy("query", query)} aria-label="Copy query">
                      {copied === "query" ? <Check size={14} /> : <Copy size={14} />}
                    </IconButton>
                  </Tooltip>
                </span>
              </Box>
            </>
          ) : (
            <Callout.Root mt="5" color="gray" variant="surface">
              <Callout.Text>Browser telemetry is not configured in this build (no Application Insights connection string).</Callout.Text>
            </Callout.Root>
          )}
        </Card>

        <Card size="3">
          <Flex align="center" gap="2">
            <Logo name="openTelemetry" size={22} decorative />
            <Heading size="4">What is monitored</Heading>
          </Flex>
          <ul className="mt-4 space-y-4">
            {monitors.map((monitor) => {
              const Icon = monitor.icon;
              return (
                <li key={monitor.title} className="flex gap-3">
                  <IconTile tone="cyan">
                    <Icon size={16} />
                  </IconTile>
                  <Box>
                    <Text as="p" weight="bold" size="2">
                      {monitor.title}
                    </Text>
                    <Text as="p" size="2" color="gray">
                      {monitor.text}
                    </Text>
                  </Box>
                </li>
              );
            })}
          </ul>
        </Card>
      </Grid>
    </Section>
  );
}
