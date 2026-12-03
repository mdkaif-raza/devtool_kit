"use client";

import { useState } from "react";
import { ArrowLeftRight, Check, Copy, Trash2 } from "lucide-react";

/**
 * Encodes a UTF-8 string to Base64 safely (handles Unicode/emojis).
 */
function encodeBase64(text: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  const base64 = btoa(binary);
  if (!urlSafe) {
    return base64;
  }
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Decodes a Base64 (standard or URL-safe) string back to UTF-8 text.
 */
function decodeBase64(input: string): string {
  let normalized = input.trim().replace(/-/g, "+").replace(/_/g, "/");
  const remainder = normalized.length % 4;
  if (remainder === 2) {
    normalized += "==";
  } else if (remainder === 3) {
    normalized += "=";
  } else if (remainder === 1) {
    throw new Error("Invalid Base64 string length.");
  }

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function Base64Converter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [urlSafe, setUrlSafe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleEncode() {
    setError(null);
    if (!input) {
      setOutput("");
      return;
    }
    try {
      setOutput(encodeBase64(input, urlSafe));
    } catch {
      setError("Failed to encode input text to Base64.");
    }
  }

  function handleDecode() {
    setError(null);
    if (!input.trim()) {
      setOutput("");
      return;
    }
    try {
      setOutput(decodeBase64(input));
    } catch {
      setError("Invalid Base64 input. Please check the string and try again.");
    }
  }

  function handleSwap() {
    setError(null);
    setInput(output);
    setOutput(input);
  }

  function handleClear() {
    setInput("");
    setOutput("");
    setError(null);
    setCopied(false);
  }

  async function handleCopy() {
    if (!output || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Unable to copy to clipboard.");
    }
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleEncode}
            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
          >
            Encode to Base64
          </button>
          <button
            type="button"
            onClick={handleDecode}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:bg-zinc-700"
          >
            Decode from Base64
          </button>
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>Swap</span>
          </button>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs text-zinc-300">
          <input
            type="checkbox"
            checked={urlSafe}
            onChange={(e) => setUrlSafe(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-zinc-700 bg-zinc-950 text-indigo-600 focus:ring-indigo-500"
          />
          <span>URL-safe Base64</span>
        </label>
      </div>

      {/* Error banner */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {error}
        </div>
      )}

      {/* Input / Output editors */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
            <span className="text-xs font-medium text-zinc-300">Input</span>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter plain text to encode or Base64 string to decode..."
            rows={12}
            className="w-full resize-y bg-transparent p-4 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
            <span className="text-xs font-medium text-zinc-300">Output</span>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="Converted result will appear here..."
            rows={12}
            className="w-full resize-y bg-transparent p-4 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
