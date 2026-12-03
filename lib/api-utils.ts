import type { HttpMethod, KeyValueRow } from "@/types/api-builder";

export function getApiUrl(path: string): string {
  const baseUrl = (
    process.env.NEXT_PUBLIC_API_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://devtool-kit-backend.onrender.com"
      : "")
  ).replace(/\/+$/, "");

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}

export const HTTP_METHODS: readonly HttpMethod[] = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
] as const;

const BODY_ENABLED_METHODS = new Set<HttpMethod>(["POST", "PUT", "PATCH"]);

export function isBodyEnabled(method: HttpMethod): boolean {
  return BODY_ENABLED_METHODS.has(method);
}

const METHOD_STYLES: Record<HttpMethod, string> = {
  GET: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  POST: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  PUT: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  PATCH: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  DELETE: "text-rose-400 bg-rose-500/10 border-rose-500/20",
};

export function getMethodColorClass(method: HttpMethod): string {
  return METHOD_STYLES[method];
}

export function getStatusBadgeClasses(status: number): string {
  if (status >= 200 && status < 300) {
    return "text-emerald-300 bg-emerald-500/15 border-emerald-500/30";
  }
  if (status >= 300 && status < 400) {
    return "text-sky-300 bg-sky-500/15 border-sky-500/30";
  }
  if (status >= 400 && status < 500) {
    return "text-amber-300 bg-amber-500/15 border-amber-500/30";
  }
  if (status >= 500) {
    return "text-rose-300 bg-rose-500/15 border-rose-500/30";
  }
  return "text-zinc-300 bg-zinc-800 border-zinc-700";
}

let nextRowId = 1;

export function createEmptyRow(id?: string): KeyValueRow {
  return {
    id: id ?? `row-${nextRowId++}`,
    key: "",
    value: "",
  };
}

export function rowsToRecord(rows: KeyValueRow[]): Record<string, string> {
  const record: Record<string, string> = {};
  for (const row of rows) {
    const trimmedKey = row.key.trim();
    if (trimmedKey) {
      record[trimmedKey] = row.value;
    }
  }
  return record;
}

export function formatResponseBody(body: unknown): {
  formatted: string;
  isJson: boolean;
} {
  if (body === null || body === undefined) {
    return { formatted: "", isJson: false };
  }

  if (typeof body === "object") {
    return { formatted: JSON.stringify(body, null, 2), isJson: true };
  }

  if (typeof body === "string") {
    const trimmed = body.trim();
    if (
      (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
      (trimmed.startsWith("[") && trimmed.endsWith("]"))
    ) {
      try {
        const parsed = JSON.parse(trimmed);
        return { formatted: JSON.stringify(parsed, null, 2), isJson: true };
      } catch {
        return { formatted: body, isJson: false };
      }
    }
    return { formatted: body, isJson: false };
  }

  return { formatted: String(body), isJson: false };
}
