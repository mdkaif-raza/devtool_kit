"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  Braces,
  Fingerprint,
  KeyRound,
  Send,
  Settings,
  Sliders,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { DEFAULT_SETTINGS, loadSettings, type DevKitSettings } from "@/lib/settings";

interface ToolCard {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const TOOL_CARDS: ToolCard[] = [
  {
    title: "API Request Builder",
    description:
      "Send GET, POST, PUT, PATCH, and DELETE requests with custom params, headers, and JSON bodies.",
    href: "/",
    icon: Send,
    badge: "Primary",
  },
  {
    title: "JSON Formatter",
    description:
      "Validate, beautify, and minify JSON payloads with configurable indentation.",
    href: "/json-formatter",
    icon: Braces,
  },
  {
    title: "Base64 Converter",
    description:
      "Encode plain text to Base64 or decode Base64 strings instantly in your browser.",
    href: "/base64-converter",
    icon: Binary,
  },
  {
    title: "UUID Generator",
    description:
      "Generate cryptographically random v4 UUIDs for databases, tests, and APIs.",
    href: "/uuid-generator",
    icon: Fingerprint,
  },
  {
    title: "JWT Decoder",
    description:
      "Inspect JSON Web Token headers and payload claims locally without sending secrets.",
    href: "/jwt-decoder",
    icon: KeyRound,
  },
  {
    title: "Settings",
    description:
      "Manage your DevKit session and configure default preferences for your tools.",
    href: "/settings",
    icon: Settings,
  },
];

export function DashboardOverview() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<DevKitSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <section className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            {user ? `Welcome back, ${user.name}` : "DevKit Dashboard"}
          </h1>
          <p className="text-sm text-zinc-400">
            Jump into your developer utilities or configure workspace defaults.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white shadow-sm shadow-indigo-500/20 transition-colors hover:bg-indigo-500"
        >
          <Send className="h-4 w-4" />
          <span>New API Request</span>
        </Link>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
            <span>Active Utilities</span>
            <Wrench className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
            5 Tools
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            All client & proxy tools ready
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
            <span>Default HTTP Method</span>
            <Sliders className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-zinc-100">
            {settings.defaultMethod}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            JSON Content-Type:{" "}
            {settings.defaultJsonContentType ? "Enabled" : "Disabled"}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
            <span>JSON Indentation</span>
            <Sparkles className="h-4 w-4 text-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-zinc-100">
            {settings.defaultJsonIndent} spaces
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Configurable in Settings
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Workspace Tools
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4 transition-colors hover:border-indigo-500/40 hover:bg-zinc-900"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-indigo-400 transition-colors group-hover:border-indigo-500/30 group-hover:bg-indigo-500/10">
                      <Icon className="h-4 w-4" />
                    </div>
                    {tool.badge && (
                      <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                        {tool.badge}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-zinc-400">
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors group-hover:text-indigo-400">
                  <span>Open tool</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
