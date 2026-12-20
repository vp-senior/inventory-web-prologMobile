# Inventory Aggregation: web front end

A Next.js (React) front end for the [Inventory Aggregation API](https://github.com/vp-senior/inventory-api-prologMobile),
a .NET 10 service on Azure App Service. It is a static export served by Azure Static Web Apps; all
data is fetched in the browser. The UI is built with [Radix Themes](https://www.radix-ui.com/themes)
(accessible components: segmented control, dialogs, tooltips, data lists, callouts, skeletons) in a
dark theme, with Tailwind for layout and [Lucide](https://lucide.dev) icons.

What it shows, one section each (sticky nav at the top):

- **Overview.** Summary tiles, an inventory-value-by-category bar chart (select a bar to filter) and
  one card per category, from `GET /api/inventory/categories`. Choosing a category asks the API to
  filter (`?category=`). A note says how the answer was produced: the API's cached snapshot and its
  age, or a fresh read of every upstream page.
- **Normalization detail.** Every raw category spelling the upstream used, grouped under the canonical
  category it maps to, with the padding that normalisation removes drawn as dots, from `GET /api/inventory/normalization`. On the
  real data that is 36 spellings of 6 categories. Discontinued is marked as left out of the report
  because it has no stock.
- **Releases.** Production and staging slots side by side, polled every 15 seconds: version, commit,
  health (`/healthz`) and how the two relate (release candidate, or the previous release kept for
  rollback). During a pipeline run you can watch the swap happen. The header badge shows the
  production build.
- **Observability.** Browser telemetry goes to the same Application Insights resource as the API.
  Every API call carries a W3C `traceparent` header, so the page view, the browser's call, the API's
  request, its logs and its upstream calls share one operation id. The section shows this page's id
  and a ready-to-paste KQL query, plus what is monitored (availability test, alerts, release annotations).
- **Hero and live strip.** An orbit of the stack around Azure (pauses on hover), a one-line live
  status of both slots and the dataset, and a scrolling strip of the technologies used. What serves the page: Static Web Apps, App Service slots, Key Vault, Application
  Insights, GitHub Actions and the upstream API.

Motion (orbit, logo strip, diagram packets, count-ups) is switched off for visitors who prefer
reduced motion.

### Themes

Two themes, switched with the button in the header and remembered in `localStorage`; the first visit
follows the system preference, and `?theme=light` or `?theme=dark` in the URL forces one (handy for
sharing). Both use PrologMobile's green (`#79bf5c`) as the primary colour.

- **Light** follows prologmobile.com: a pale grey page with white cards and soft shadows, uppercase
  Barlow headings and buttons, Lato body text, and the green gradient band for the live status.
- **Dark** is the original dark design: glows, glass cards and Geist.

Colours are CSS variables (`src/app/globals.css`) exposed as Tailwind colours (`text-fg`,
`bg-panel`, `border-line`, `text-brand-strong`, ...), so components don't hard-code either theme. The
chart's green is stepped per theme so it passes the palette checks on both surfaces.

### Logos

`public/logos/` holds the marks shown on the page. The Azure service icons are Microsoft's Azure
architecture icons; the Microsoft, Azure and React marks come from Wikimedia Commons, Next.js from
devicon, and .NET, GitHub Actions, OpenTelemetry, TypeScript and Tailwind CSS from Simple Icons. Each
is a trademark of its owner and is used only to name the technology.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The API URLs come from `NEXT_PUBLIC_API_BASE_URL` (production) and `NEXT_PUBLIC_API_STAGING_URL`
at build time and default to the deployed slots. Browser telemetry is on only when
`NEXT_PUBLIC_APPINSIGHTS_CONNECTION_STRING` is set; in CI it comes from the repository variable of
the same name (it is not a secret: every visitor's browser receives it). The
production slot lets `http://localhost:3000` through CORS, so `npm run dev` works against it; the
staging card shows "Not responding" locally because staging only allows the deployed site.

```bash
npm run lint
npm run build      # static export in out/
```

## Deployment

`.github/workflows/deploy.yml` lints and builds every pull request. On `main` it also deploys
`out/` to Azure Static Web Apps (Free tier) with the `AZURE_STATIC_WEB_APPS_API_TOKEN` repository
secret. `public/staticwebapp.config.json` sets the fallback route and a few security headers.

## Layout

- `src/app/layout.tsx`: fonts and the Radix `Theme` (dark, indigo accent).
- `src/components/`: one component per section (`Hero`, `Overview`, `Normalization`, `Releases`,
  `Observability`, `Architecture`) plus the chart, cards and shared pieces in `ui.tsx`.
- `src/lib/telemetry.ts`: Application Insights in the browser, with W3C correlation to the API hosts.
- `src/lib/api.ts`: response types and the fetch wrapper, which turns problem+json errors into `ApiError`.
- `src/lib/useApi.ts`: a small loading hook that keeps the previous data on screen while new data loads.
