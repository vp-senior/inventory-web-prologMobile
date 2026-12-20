import { ApiError } from "@/lib/api";

export function ErrorNotice({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const apiError = error instanceof ApiError ? error : null;

  return (
    <div role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
      <p className="font-semibold">
        {apiError ? apiError.message : "Something went wrong"}
        {apiError && apiError.status > 0 && <span className="font-normal"> (HTTP {apiError.status})</span>}
      </p>
      {apiError?.detail && <p className="mt-1">{apiError.detail}</p>}
      {apiError?.errors && apiError.errors.length > 0 && (
        <ul className="mt-2 list-disc pl-5">
          {apiError.errors.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
      <button type="button" onClick={onRetry} className="mt-3 rounded border border-red-400 px-3 py-1 hover:bg-red-100 dark:hover:bg-red-900">
        Try again
      </button>
    </div>
  );
}
