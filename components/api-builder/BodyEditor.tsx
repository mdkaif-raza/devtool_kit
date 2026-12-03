"use client";

import { AlertTriangle, Ban, Sparkles } from "lucide-react";
import type { HttpMethod } from "@/types/api-builder";

interface BodyEditorProps {
  method: HttpMethod;
  enabled: boolean;
  body: string;
  useJsonContentType: boolean;
  onBodyChange: (value: string) => void;
  onToggleJsonContentType: (checked: boolean) => void;
}

export function BodyEditor({
  method,
  enabled,
  body,
  useJsonContentType,
  onBodyChange,
  onToggleJsonContentType,
}: BodyEditorProps) {
  let jsonError: string | null = null;
  if (enabled && useJsonContentType && body.trim()) {
    try {
      JSON.parse(body);
    } catch (err) {
      jsonError =
        err instanceof Error ? err.message : "Invalid JSON syntax";
    }
  }

  const handleFormatJson = () => {
    if (!body.trim()) return;
    try {
      const parsed = JSON.parse(body);
      onBodyChange(JSON.stringify(parsed, null, 2));
    } catch {
      // Ignore format if JSON is currently invalid; inline warning already shown
    }
  };

  if (!enabled) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 px-4 py-10 text-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-zinc-500">
          <Ban className="h-4 w-4" />
        </div>
        <p className="text-sm font-medium text-zinc-300">
          Request body disabled for {method}
        </p>
        <p className="max-w-sm text-xs text-zinc-500">
          Switch the HTTP method to POST, PUT, or PATCH to configure a JSON
          request payload.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-xs text-zinc-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={useJsonContentType}
            onChange={(e) => onToggleJsonContentType(e.target.checked)}
            className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-indigo-500 focus:ring-indigo-500/40"
          />
          <span>
            Include{" "}
            <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[11px] text-indigo-300">
              Content-Type: application/json
            </code>
          </span>
        </label>

        <button
          type="button"
          onClick={handleFormatJson}
          disabled={!body.trim() || Boolean(jsonError)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span>Format JSON</span>
        </button>
      </div>

      <textarea
        aria-label="Request JSON Body"
        value={body}
        onChange={(e) => onBodyChange(e.target.value)}
        placeholder={`{\n  "title": "DevKit Request",\n  "completed": false\n}`}
        rows={9}
        spellCheck={false}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
      />

      {jsonError && (
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate font-mono">{jsonError}</span>
        </div>
      )}
    </div>
  );
}
