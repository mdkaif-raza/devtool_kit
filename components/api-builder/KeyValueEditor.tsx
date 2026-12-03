"use client";

import { Plus, Trash2 } from "lucide-react";
import type { KeyValueRow } from "@/types/api-builder";

interface KeyValueEditorProps {
  rows: KeyValueRow[];
  keyPlaceholder?: string;
  valuePlaceholder?: string;
  addLabel: string;
  onAddRow: () => void;
  onUpdateRow: (id: string, field: "key" | "value", value: string) => void;
  onRemoveRow: (id: string) => void;
}

export function KeyValueEditor({
  rows,
  keyPlaceholder = "Key",
  valuePlaceholder = "Value",
  addLabel,
  onAddRow,
  onUpdateRow,
  onRemoveRow,
}: KeyValueEditorProps) {
  return (
    <div className="space-y-3">
      {/* Column headers on tablet+ */}
      <div className="hidden grid-cols-[1fr_1fr_auto] gap-2 px-1 text-xs font-medium uppercase tracking-wider text-zinc-500 sm:grid">
        <span>Key</span>
        <span>Value</span>
        <span className="w-9" />
      </div>

      <div className="space-y-2">
        {rows.map((row, index) => (
          <div
            key={row.id}
            className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto] sm:items-center"
          >
            <input
              type="text"
              aria-label={`${keyPlaceholder} ${index + 1}`}
              value={row.key}
              onChange={(e) => onUpdateRow(row.id, "key", e.target.value)}
              placeholder={keyPlaceholder}
              spellCheck={false}
              className="h-9 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            />
            <div className="flex items-center gap-2 sm:contents">
              <input
                type="text"
                aria-label={`${valuePlaceholder} ${index + 1}`}
                value={row.value}
                onChange={(e) => onUpdateRow(row.id, "value", e.target.value)}
                placeholder={valuePlaceholder}
                spellCheck={false}
                className="h-9 min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
              />
              <button
                type="button"
                onClick={() => onRemoveRow(row.id)}
                title="Remove row"
                aria-label={`Remove row ${index + 1}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onAddRow}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-zinc-700 bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300 cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}
