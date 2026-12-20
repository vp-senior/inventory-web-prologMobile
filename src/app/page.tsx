import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { Dashboard } from "@/components/Dashboard";
import { DeploymentBadge } from "@/components/DeploymentBadge";
import { ReleasePanel } from "@/components/ReleasePanel";
import { SiteNav } from "@/components/SiteNav";
import { API_BASE_URL, API_REPO_URL, WEB_REPO_URL } from "@/lib/api";

export default function Home() {
  return (
    <div className="min-h-full bg-zinc-50 dark:bg-black">
      <header className="bg-white dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">Inventory Aggregation</p>
            <h1 className="mt-1 text-2xl font-semibold text-zinc-900 sm:text-3xl dark:text-zinc-50">
              Many inconsistent sources in, one verified report out
            </h1>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Next.js on Azure Static Web Apps, calling a .NET 10 API on Azure App Service
            </p>
          </div>
          <DeploymentBadge />
        </div>
      </header>
      <SiteNav />

      <main className="mx-auto max-w-6xl space-y-12 px-6 py-8">
        <Dashboard />
        <ReleasePanel />
        <ArchitectureDiagram />
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-1 px-6 py-6 text-xs text-zinc-500">
          <span>
            API: <a className="underline" href={`${API_BASE_URL}/api/inventory/categories`}>{API_BASE_URL}</a>
          </span>
          <a className="underline" href={API_REPO_URL}>API source</a>
          <a className="underline" href={WEB_REPO_URL}>Web source</a>
        </div>
      </footer>
    </div>
  );
}
