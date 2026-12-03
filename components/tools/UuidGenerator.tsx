"use client";

import { useEffect, useState } from "react";
import { Check, Copy, RefreshCw, Trash2 } from "lucide-react";

/**
 * Generates an RFC 4122 v4 UUID using Web Crypto API.
 */
function generateV4Uuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // Version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // Variant 10

  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function formatUuid(uuid: string, uppercase: boolean, includeHyphens: boolean): string {
  let result = includeHyphens ? uuid : uuid.replace(/-/g, "");
  return uppercase ? result.toUpperCase() : result.toLowerCase();
}

export function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [includeHyphens, setIncludeHyphens] = useState(true);
  const [rawUuids, setRawUuids] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | "all" | null>(null);

  function handleGenerate(targetCount = count) {
    const safeCount = Math.min(Math.max(Number(targetCount) || 1, 1), 100);
    setCount(safeCount);
    setRawUuids(Array.from({ length: safeCount }, () => generateV4Uuid()));
    setCopiedIndex(null);
  }

  // Generate initial batch on client mount to avoid SSR hydration mismatches
  useEffect(() => {
    handleGenerate(5);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formattedUuids = rawUuids.map((uuid) =>
    formatUuid(uuid, uppercase, includeHyphens)
  );

  async function copyText(text: string, target: number | "all") {
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(target);
      setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="uuid-count" className="text-xs text-zinc-400">
              Count
            </label>
            <input
              id="uuid-count"
              type="number"
              min={1}
              max={100}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-20 rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1.5 font-mono text-xs text-zinc-100 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => handleGenerate(count)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Generate</span>
          </button>

          <button
            type="button"
            onClick={() => copyText(formattedUuids.join("\n"), "all")}
            disabled={formattedUuids.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {copiedIndex === "all" ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied All</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy All</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setRawUuids([]);
              setCopiedIndex(null);
            }}
            disabled={formattedUuids.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-950 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Uppercase</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
            <input
              type="checkbox"
              checked={includeHyphens}
              onChange={(e) => setIncludeHyphens(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-950 text-indigo-600 focus:ring-indigo-500"
            />
            <span>Hyphens</span>
          </label>
        </div>
      </div>

      {/* Generated UUID List */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
          <span className="text-xs font-medium text-zinc-300">
            Generated UUIDs ({formattedUuids.length})
          </span>
          <span className="text-[11px] text-zinc-500">RFC 4122 v4</span>
        </div>

        {formattedUuids.length === 0 ? (
          <div className="px-4 py-10 text-center text-xs text-zinc-500">
            Click Generate to create v4 UUIDs.
          </div>
        ) : (
          <ul className="divide-y divide-zinc-800/70">
            {formattedUuids.map((uuid, index) => (
              <li
                key={`${uuid}-${index}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-zinc-900"
              >
                <code className="truncate font-mono text-xs text-zinc-100">
                  {uuid}
                </code>
                <button
                  type="button"
                  onClick={() => copyText(uuid, index)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-200"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
