import { Card, Flex, Grid, Heading, Text } from "@radix-ui/themes";
import type { LogoName } from "@/lib/logos";
import { logos } from "@/lib/logos";
import { Logo, LogoTile } from "./Logo";
import { GlowCard, Section } from "./ui";

const azure: { name: LogoName; role: string }[] = [
  { name: "appService", role: "The API, with production and staging slots, Always On and swap warm-up" },
  { name: "staticWebApps", role: "This front end, served from a global edge" },
  { name: "redis", role: "The verified dataset shared by both slots, so no caller waits 11 s" },
  { name: "keyVault", role: "The upstream key, read through managed identity" },
  { name: "appInsights", role: "Browser-to-upstream traces, logs, availability and alerts" },
];

const tools: { name: LogoName; role: string }[] = [
  { name: "dotnet", role: "ASP.NET Core API, Polly resilience, TimeProvider, 231 xUnit tests" },
  { name: "react", role: "Client components and hooks for live data and slot polling" },
  { name: "nextjs", role: "App Router, static export and Turbopack builds" },
  { name: "radix", role: "Accessible primitives: dialogs, tooltips, segmented control" },
  { name: "githubActions", role: "CI/CD with OIDC, staging slot, approval gate and swap" },
  { name: "openTelemetry", role: "Azure Monitor distro: the API's traces, logs and metrics" },
  { name: "typescript", role: "Typed API contracts across the front end" },
  { name: "tailwind", role: "Layout and the custom dark visual layer" },
];

export function Stack() {
  return (
    <Section id="stack" eyebrow="Stack" title="Built with" description="The platform, frameworks and tooling behind the two repositories.">
      <Grid columns={{ initial: "1", sm: "2", lg: "4" }} gap="4">
        <Card size="4" className="azure-card sm:col-span-2 lg:row-span-2">
          <Flex align="center" gap="3">
            <LogoTile name="azure" size={52} decorative />
            <div>
              <Heading size="5">Microsoft Azure</Heading>
              <Flex align="center" gap="2" mt="1">
                <Logo name="microsoft" size={12} decorative />
                <Text size="1" color="gray">
                  One resource group, five services
                </Text>
              </Flex>
            </div>
          </Flex>
          <ul className="mt-6 space-y-3">
            {azure.map((service) => (
              <li key={service.name} className="flex items-center gap-3 rounded-xl border border-line-soft bg-subtle p-3 transition-colors hover:border-brand-line hover:bg-brand-soft">
                <Logo name={service.name} size={36} decorative />
                <div>
                  <Text as="p" weight="bold" size="2">
                    {logos[service.name].label}
                  </Text>
                  <Text as="p" size="1" color="gray">
                    {service.role}
                  </Text>
                </div>
              </li>
            ))}
          </ul>
        </Card>
        {tools.map((tool) => (
          <GlowCard key={tool.name} size="3">
            <LogoTile name={tool.name} decorative />
            <Text as="p" weight="bold" mt="3">
              {logos[tool.name].label}
            </Text>
            <Text as="p" size="2" color="gray" mt="1">
              {tool.role}
            </Text>
          </GlowCard>
        ))}
      </Grid>
    </Section>
  );
}
