"use client";

import { useEffect, useState } from "react";
import {
  Check,
  LogOut,
  RotateCcw,
  Save,
  Sliders,
  User as UserIcon,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { HTTP_METHODS } from "@/lib/api-utils";
import {
  DEFAULT_SETTINGS,
  loadSettings,
  resetSettings,
  saveSettings,
  type DevKitSettings,
} from "@/lib/settings";
import type { HttpMethod } from "@/types/api-builder";

export function SettingsPanel() {
  const { user, logout } = useAuth();
  const [settings, setSettings] = useState<DevKitSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleReset = () => {
    const defaults = resetSettings();
    setSettings(defaults);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Account Section */}
      <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
        <div className="mb-4 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
            <UserIcon className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">Account</h2>
            <p className="text-xs text-zinc-400">
              Your active DevKit session details.
            </p>
          </div>
        </div>

        {user ? (
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-zinc-800 bg-zinc-950 p-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p className="text-sm font-medium text-zinc-100">{user.name}</p>
              <p className="font-mono text-xs text-zinc-400">{user.email}</p>
              <p className="text-[11px] text-zinc-500">
                Member since{" "}
                {new Date(user.createdAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <p className="text-xs text-zinc-500">Not signed in.</p>
        )}
      </section>

      {/* Workspace Preferences */}
      <form
        onSubmit={handleSave}
        className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5"
      >
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-400">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">
              Tool Preferences
            </h2>
            <p className="text-xs text-zinc-400">
              Default options for the API Request Builder and JSON Formatter.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {/* Default HTTP Method */}
          <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/70 pb-4 sm:flex-row sm:items-center">
            <div>
              <label
                htmlFor="default-method"
                className="text-sm font-medium text-zinc-200"
              >
                Default HTTP Method
              </label>
              <p className="text-xs text-zinc-500">
                Method preselected when opening the API Request Builder.
              </p>
            </div>
            <select
              id="default-method"
              value={settings.defaultMethod}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  defaultMethod: e.target.value as HttpMethod,
                }))
              }
              className="h-9 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 font-mono text-xs font-semibold text-zinc-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 sm:w-36 cursor-pointer"
            >
              {HTTP_METHODS.map((m) => (
                <option key={m} value={m} className="bg-zinc-900">
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Default JSON Content-Type */}
          <div className="flex flex-col justify-between gap-2 border-b border-zinc-800/70 pb-4 sm:flex-row sm:items-center">
            <div>
              <label
                htmlFor="default-json-ct"
                className="text-sm font-medium text-zinc-200"
              >
                Auto-include JSON Content-Type
              </label>
              <p className="text-xs text-zinc-500">
                Automatically attach{" "}
                <code className="rounded bg-zinc-800 px-1 py-0.5 font-mono text-[11px] text-indigo-300">
                  Content-Type: application/json
                </code>{" "}
                for POST, PUT, and PATCH requests.
              </p>
            </div>
            <input
              id="default-json-ct"
              type="checkbox"
              checked={settings.defaultJsonContentType}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  defaultJsonContentType: e.target.checked,
                }))
              }
              className="h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-indigo-500 focus:ring-indigo-500/40 cursor-pointer"
            />
          </div>

          {/* Default JSON Indent */}
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <label
                htmlFor="default-indent"
                className="text-sm font-medium text-zinc-200"
              >
                JSON Formatter Indentation
              </label>
              <p className="text-xs text-zinc-500">
                Default spacing used when formatting JSON payloads.
              </p>
            </div>
            <select
              id="default-indent"
              value={settings.defaultJsonIndent}
              onChange={(e) =>
                setSettings((prev) => ({
                  ...prev,
                  defaultJsonIndent: Number(e.target.value) as 2 | 4,
                }))
              }
              className="h-9 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 font-mono text-xs text-zinc-100 outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 sm:w-36 cursor-pointer"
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

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-zinc-800/80 pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:bg-zinc-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-4 text-xs font-medium text-white shadow-sm shadow-indigo-500/20 transition-colors hover:bg-indigo-500 cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Save className="h-3.5 w-3.5" />
                <span>Save Preferences</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
