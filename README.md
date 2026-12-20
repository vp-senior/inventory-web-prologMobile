# Inventory Aggregation: web front end

A Next.js (React) front end for the [Inventory Aggregation API](https://github.com/vp-senior/inventory-api-prologMobile),
a .NET 10 service on Azure App Service. It is a static export served by Azure Static Web Apps; all
data is fetched in the browser.

What it shows:

- **The report.** Summary figures and one card per category (total value, available records, most
  recently updated item, the items themselves), from `GET /api/inventory/categories`. Choosing a
  category asks the API to filter (`?category=`).
- **Normalization detail.** Every raw category spelling the upstream used, grouped under the canonical
  category it maps to, with the padding that normalisation removes drawn as dots, from `GET /api/inventory/normalization`. On the
  real data that is 36 spellings of 6 categories. Discontinued is marked as left out of the report
  because it has no stock.
- **Which API build answers.** The badge in the header reads `GET /api/deployment`: the App Service
  slot, version and commit. After a staging-to-production swap, the version changes there.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

The API URL comes from `NEXT_PUBLIC_API_BASE_URL` at build time and defaults to the deployed API. The
API lets `http://localhost:3000` through CORS, so `npm run dev` works against it.

```bash
npm run lint
npm run build      # static export in out/
```

## Deployment

`.github/workflows/deploy.yml` lints and builds every pull request. On `main` it also deploys
`out/` to Azure Static Web Apps (Free tier) with the `AZURE_STATIC_WEB_APPS_API_TOKEN` repository
secret. `public/staticwebapp.config.json` sets the fallback route and a few security headers.

## Layout

- `src/app/page.tsx`: the page shell (server component, prerendered at build).
- `src/components/`: the dashboard, cards, normalization panel and deployment badge (client components).
- `src/lib/api.ts`: response types and the fetch wrapper, which turns problem+json errors into `ApiError`.
- `src/lib/useApi.ts`: a small loading hook that keeps the previous data on screen while new data loads.
