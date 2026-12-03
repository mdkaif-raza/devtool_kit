"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Eraser,
  FileJson,
  Loader2,
  Terminal,
} from "lucide-react";
import { formatResponseBody, getStatusBadgeClasses } from "@/lib/api-utils";
import type { ApiResponseData } from "@/types/api-builder";

interface ResponseViewerProps {
  response: ApiResponseData | null;
  isLoading: boolean;
  error: string | null;
  onClear: () => void;
}

export function ResponseViewer({
  response,
  isLoading,
  error,
  onClear,
}: ResponseViewerProps) {
  const [copied, setCopied] = useState(false);

  const { formatted, isJson } = response
    ? formatResponseBody(response.body)
    : { formatted: "", isJson: false };

  const handleCopy = async () => {
    if (!formatted) return;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  return (
    <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/60">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Response
          </h2>

          {response && !isLoading && (
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-semibold ${getStatusBadgeClasses(
                  response.status
                )}`}
              >
                {response.status}
                {response.statusText ? ` ${response.statusText}` : ""}
              </span>

              <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-xs text-zinc-300">
                <Clock className="h-3 w-3 text-zinc-500" />
                {response.responseTime} ms
              </span>

              {isJson && (
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                  <FileJson className="h-3 w-3" />
                  JSON
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!formatted || isLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClear}
            disabled={(!response && !error) || isLoading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Eraser className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Body area */}
      <div className="p-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-14 text-zinc-400">
            <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
            <p className="text-sm font-medium">Sending request...</p>
          </div>
        ) : error ? (
          <div className="flex items-start gap-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <div className="space-y-1">
              <p className="text-sm font-medium text-rose-300">
                Request failed
              </p>
              <p className="font-mono text-xs text-rose-200/90 break-all">
                {error}
              </p>
            </div>
          </div>
        ) : response ? (
          <div className="max-h-[460px] overflow-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4">
            {formatted ? (
              <pre className="font-mono text-xs leading-relaxed text-zinc-200 whitespace-pre-wrap break-words">
                <code>{formatted}</code>
              </pre>
            ) : (
              <p className="font-mono text-xs italic text-zinc-500">
                (Empty response body)
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/50 py-14 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-500">
              <Terminal className="h-4 w-4" />
            </div>
            <p className="text-sm font-medium text-zinc-300">
              No response yet
            </p>
            <p className="max-w-sm text-xs text-zinc-500">
              Enter an API URL above, configure optional params, headers, or
              body, and click Send Request.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
