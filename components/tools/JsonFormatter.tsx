"use client";

import { useEffect, useState } from "react";
import {
  AlertCircle,
  Check,
  Copy,
  Eraser,
  Minimize2,
  Sparkles,
} from "lucide-react";
import { loadSettings } from "@/lib/settings";

type IndentSize = 2 | 4;

export function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [indent, setIndent] = useState<IndentSize>(2);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIndent(loadSettings().defaultJsonIndent);
  }, []);

  const handleFormat = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, indent));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
    }
  };

  const handleMinify = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
    }
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in insecure contexts
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError(null);
    setCopied(false);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFormat}
            disabled={!input.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white shadow-sm shadow-indigo-500/20 transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Format</span>
          </button>

          <button
            type="button"
            onClick={handleMinify}
            disabled={!input.trim()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Minimize2 className="h-3.5 w-3.5 text-indigo-400" />
            <span>Minify</span>
          </button>

          <div className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-400">
            <span>Indent:</span>
            <select
              aria-label="Indentation spaces"
              value={indent}
              onChange={(e) => setIndent(Number(e.target.value) as IndentSize)}
              className="bg-transparent font-mono text-xs font-medium text-zinc-100 outline-none cursor-pointer"
            >
              <option value={2} className="bg-zinc-900">
                2 spaces
              </option>
              <option value={4} className="bg-zinc-900">
                4 spaces
              </option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!output}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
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
            onClick={handleClear}
            disabled={!input && !output && !error}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Eraser className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Error banner */}
      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 text-rose-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-rose-300">Invalid JSON</p>
            <p className="font-mono text-xs text-rose-200/90 break-all">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Two-column editor */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3">
          <label
            htmlFor="json-input"
            className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400"
          >
            Input JSON
          </label>
          <textarea
            id="json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`{\n  "name": "DevKit",\n  "tools": ["API Builder", "JSON Formatter"]\n}`}
            rows={16}
            spellCheck={false}
            className="w-full flex-1 resize-y rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-col rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3">
          <label
            htmlFor="json-output"
            className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400"
          >
            Formatted Output
          </label>
          <textarea
            id="json-output"
            readOnly
            value={output}
            placeholder="Formatted or minified JSON will appear here..."
            rows={16}
            spellCheck={false}
            className="w-full flex-1 resize-y rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs leading-relaxed text-zinc-200 placeholder:text-zinc-600 outline-none"
          />
        </div>
      </div>
    </div>
  );
}
