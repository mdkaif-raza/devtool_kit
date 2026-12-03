"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Sparkles, Trash2 } from "lucide-react";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkthaWYiLCJyb2xlIjoiZGV2ZWxvcGVyIiwiaWF0IjoxNzAwMDAwMDAwLCJleHAiOjE5MDAwMDAwMDB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";

function decodeBase64UrlJson(segment: string): Record<string, unknown> {
  let normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const remainder = normalized.length % 4;
  if (remainder === 2) {
    normalized += "==";
  } else if (remainder === 3) {
    normalized += "=";
  } else if (remainder === 1) {
    throw new Error("Invalid Base64URL segment.");
  }

  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  return JSON.parse(text) as Record<string, unknown>;
}

function formatUnixTimestamp(value: unknown): string | null {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }
  return new Date(value * 1000).toLocaleString();
}

export function JwtDecoder() {
  const [token, setToken] = useState("");
  const [copiedSection, setCopiedSection] = useState<"header" | "payload" | null>(null);

  const decoded = useMemo(() => {
    const trimmed = token.trim();
    if (!trimmed) {
      return { header: null, payload: null, signature: "", error: null };
    }

    const parts = trimmed.split(".");
    if (parts.length !== 3 || !parts[0] || !parts[1]) {
      return {
        header: null,
        payload: null,
        signature: "",
        error: "A valid JWT must have 3 dot-separated parts (header.payload.signature).",
      };
    }

    try {
      const header = decodeBase64UrlJson(parts[0]);
      const payload = decodeBase64UrlJson(parts[1]);
      return {
        header,
        payload,
        signature: parts[2],
        error: null,
      };
    } catch {
      return {
        header: null,
        payload: null,
        signature: "",
        error: "Unable to decode JWT. Make sure header and payload are valid Base64URL JSON.",
      };
    }
  }, [token]);

  const expNumber =
    decoded.payload && typeof decoded.payload.exp === "number"
      ? decoded.payload.exp
      : null;
  const isExpired = expNumber !== null ? Date.now() >= expNumber * 1000 : null;

  async function handleCopy(text: string, section: "header" | "payload") {
    if (!text || typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  const headerText = decoded.header ? JSON.stringify(decoded.header, null, 2) : "";
  const payloadText = decoded.payload ? JSON.stringify(decoded.payload, null, 2) : "";

  return (
    <div className="space-y-4">
      {/* Input card */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-2.5">
          <span className="text-xs font-medium text-zinc-300">
            Encoded JWT Token
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setToken(SAMPLE_JWT)}
              className="inline-flex items-center gap-1 text-xs text-indigo-400 transition-colors hover:text-indigo-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Load Sample</span>
            </button>
            <button
              type="button"
              onClick={() => setToken("")}
              disabled={!token}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="Paste a JWT (eyJhbGciOi...) to decode header and payload locally..."
          rows={4}
          className="w-full resize-y bg-transparent p-4 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
        />
      </div>

      {/* Error banner */}
      {decoded.error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
          {decoded.error}
        </div>
      )}

      {/* Token metadata */}
      {decoded.payload && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-xs">
          {isExpired !== null && (
            <span
              className={`rounded-md px-2 py-0.5 font-medium ${
                isExpired
                  ? "bg-red-500/15 text-red-300"
                  : "bg-emerald-500/15 text-emerald-300"
              }`}
            >
              {isExpired ? "Expired" : "Active (Unexpired)"}
            </span>
          )}
          {formatUnixTimestamp(decoded.payload.iat) && (
            <span className="text-zinc-400">
              Issued: <span className="text-zinc-200">{formatUnixTimestamp(decoded.payload.iat)}</span>
            </span>
          )}
          {formatUnixTimestamp(decoded.payload.exp) && (
            <span className="text-zinc-400">
              Expires: <span className="text-zinc-200">{formatUnixTimestamp(decoded.payload.exp)}</span>
            </span>
          )}
        </div>
      )}

      {/* Decoded Header & Payload */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
            <span className="text-xs font-medium text-zinc-300">Header</span>
            <button
              type="button"
              onClick={() => handleCopy(headerText, "header")}
              disabled={!headerText}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copiedSection === "header" ? (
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
          <pre className="min-h-48 overflow-auto p-4 font-mono text-xs text-zinc-100">
            {headerText || <span className="text-zinc-600">Decoded header JSON...</span>}
          </pre>
        </div>

        <div className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
            <span className="text-xs font-medium text-zinc-300">Payload</span>
            <button
              type="button"
              onClick={() => handleCopy(payloadText, "payload")}
              disabled={!payloadText}
              className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {copiedSection === "payload" ? (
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
          <pre className="min-h-48 overflow-auto p-4 font-mono text-xs text-zinc-100">
            {payloadText || <span className="text-zinc-600">Decoded payload claims...</span>}
          </pre>
        </div>
      </div>

      {/* Signature */}
      {decoded.signature && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="mb-1.5 text-xs font-medium text-zinc-300">
            Signature (Unverified)
          </p>
          <code className="block break-all font-mono text-xs text-zinc-400">
            {decoded.signature}
          </code>
        </div>
      )}
    </div>
  );
}
