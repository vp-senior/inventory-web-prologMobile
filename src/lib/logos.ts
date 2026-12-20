/**
 * Brand and service marks in public/logos. The Azure service icons are Microsoft's Azure
 * architecture icons; Microsoft, Azure and React come from Wikimedia Commons, Next.js from devicon,
 * the rest from Simple Icons. Each is a trademark of its owner, shown to name the technology used.
 */
export const logos = {
  microsoft: { src: "/logos/microsoft.svg", label: "Microsoft" },
  azure: { src: "/logos/azure.svg", label: "Microsoft Azure" },
  appService: { src: "/logos/app-service.png", label: "Azure App Service" },
  staticWebApps: { src: "/logos/static-web-apps.png", label: "Azure Static Web Apps" },
  keyVault: { src: "/logos/key-vault.png", label: "Azure Key Vault" },
  appInsights: { src: "/logos/application-insights.png", label: "Application Insights" },
  redis: { src: "/logos/azure-managed-redis.png", label: "Azure Managed Redis" },
  dotnet: { src: "/logos/dotnet.svg", label: ".NET 10" },
  react: { src: "/logos/react.svg", label: "React 19" },
  nextjs: { src: "/logos/nextjs.svg", label: "Next.js 16", className: "rounded-full ring-1 ring-black/10 dark:ring-white/50" },
  radix: { src: "/logos/radix-ui.png", label: "Radix UI", className: "rounded-md ring-1 ring-black/10 dark:ring-white/20" },
  githubActions: { src: "/logos/github-actions.svg", label: "GitHub Actions" },
  github: { src: "/logos/github.svg", label: "GitHub", className: "invert dark:invert-0" },
  openTelemetry: { src: "/logos/opentelemetry.svg", label: "OpenTelemetry" },
  typescript: { src: "/logos/typescript.svg", label: "TypeScript" },
  tailwind: { src: "/logos/tailwind.svg", label: "Tailwind CSS" },
} as const satisfies Record<string, { src: string; label: string; className?: string }>;

export type LogoName = keyof typeof logos;
