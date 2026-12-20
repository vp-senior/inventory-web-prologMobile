import { Dashboard } from "@/components/Dashboard";
import { DeploymentBadge } from "@/components/DeploymentBadge";
import { API_BASE_URL } from "@/lib/api";

export default function Home() {
  return (
    <div className="min-h-full bg-zinc-50 dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Inventory Aggregation</h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Next.js on Azure Static Web Apps, calling a .NET 10 API on Azure App Service
            </p>
          </div>
          <DeploymentBadge />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Dashboard />
      </main>

      <footer className="mx-auto max-w-6xl px-6 pb-10 text-xs text-zinc-500">
        API: <a className="underline" href={`${API_BASE_URL}/api/inventory/categories`}>{API_BASE_URL}</a>
      </footer>
    </div>
  );
}
