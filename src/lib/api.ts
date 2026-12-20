/**
 * The .NET Inventory API this site talks to. NEXT_PUBLIC_ variables are inlined at build time,
 * so the deployed site points at whatever URL the build was given.
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://inventory-api-7f03.azurewebsites.net"
).replace(/\/+$/, "");

export type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  lastUpdated: string;
};

export type Category = {
  category: string;
  totalInventoryValue: number;
  availableRecordCount: number;
  mostRecentlyUpdated: { id: number; name: string; lastUpdated: string };
  items: Item[];
};

export type CategoriesResponse = {
  summary: {
    retrievedAt: string;
    totalRecords: number;
    availableRecords: number;
    excludedRecords: number;
    categoryCount: number;
  };
  categories: Category[];
};

export type NormalizationResponse = {
  retrievedAt: string;
  totalRecords: number;
  rawSpellingCount: number;
  canonicalCategoryCount: number;
  categories: {
    category: string;
    recordCount: number;
    spellings: { spelling: string; recordCount: number }[];
  }[];
};

export type DeploymentInfo = {
  slot: string;
  version: string;
  commit: string | null;
  environment: string;
};

/** A failed call, carrying the API's RFC 9457 problem details when it sent them. */
export class ApiError extends Error {
  readonly status: number;
  readonly detail?: string;
  readonly errors?: string[];

  constructor(status: number, title: string, detail?: string, errors?: string[]) {
    super(title);
    this.status = status;
    this.detail = detail;
    this.errors = errors;
  }
}

export const paths = {
  categories: (category?: string) =>
    category ? `/api/inventory/categories?category=${encodeURIComponent(category)}` : "/api/inventory/categories",
  normalization: "/api/inventory/normalization",
  deployment: "/api/deployment",
};

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { signal, headers: { Accept: "application/json" } });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError(0, "The API could not be reached", "The network failed, or the API does not allow this site's origin (CORS).");
  }

  if (!response.ok) {
    let problem: { title?: string; detail?: string; errors?: string[] } = {};
    try {
      problem = await response.json();
    } catch {
      // Not a problem+json body; fall back to the status code.
    }
    throw new ApiError(response.status, problem.title ?? `Request failed (${response.status})`, problem.detail, problem.errors);
  }

  return (await response.json()) as T;
}
