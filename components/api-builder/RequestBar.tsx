"use client";

import { ChevronDown, Loader2, Send } from "lucide-react";
import { getMethodColorClass, HTTP_METHODS } from "@/lib/api-utils";
import type { HttpMethod } from "@/types/api-builder";

interface RequestBarProps {
  method: HttpMethod;
  url: string;
  isLoading: boolean;
  onMethodChange: (method: HttpMethod) => void;
  onUrlChange: (url: string) => void;
  onSend: () => void;
}

export function RequestBar({
  method,
  url,
  isLoading,
  onMethodChange,
  onUrlChange,
  onSend,
}: RequestBarProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isLoading) {
      onSend();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-2.5 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-3 sm:flex-row sm:items-center"
    >
      {/* Method selector */}
      <div className="relative shrink-0">
        <select
          aria-label="HTTP Method"
          value={method}
          onChange={(e) => onMethodChange(e.target.value as HttpMethod)}
          className={`h-10 w-full appearance-none rounded-lg border px-3 pr-8 font-mono text-xs font-bold tracking-wide outline-none transition-colors focus:ring-2 focus:ring-indigo-500/40 sm:w-28 cursor-pointer ${getMethodColorClass(
            method
          )}`}
        >
          {HTTP_METHODS.map((m) => (
            <option
              key={m}
              value={m}
              className="bg-zinc-900 text-zinc-100 font-mono"
            >
              {m}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      </div>

      {/* URL input */}
      <input
        type="text"
        aria-label="API URL"
        value={url}
        onChange={(e) => onUrlChange(e.target.value)}
        placeholder="https://api.example.com/v1/users"
        spellCheck={false}
        autoComplete="off"
        className="h-10 min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 font-mono text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
      />

      {/* Send button */}
      <button
        type="submit"
        disabled={isLoading || !url.trim()}
        className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Request</span>
          </>
        )}
      </button>
    </form>
  );
}
