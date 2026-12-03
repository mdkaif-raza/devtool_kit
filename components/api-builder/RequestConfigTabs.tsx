"use client";

import { BodyEditor } from "@/components/api-builder/BodyEditor";
import { KeyValueEditor } from "@/components/api-builder/KeyValueEditor";
import { isBodyEnabled } from "@/lib/api-utils";
import type {
  HttpMethod,
  KeyValueRow,
  RequestConfigTab,
} from "@/types/api-builder";

interface RequestConfigTabsProps {
  activeTab: RequestConfigTab;
  onTabChange: (tab: RequestConfigTab) => void;
  method: HttpMethod;
  params: KeyValueRow[];
  headers: KeyValueRow[];
  body: string;
  useJsonContentType: boolean;
  onAddParam: () => void;
  onUpdateParam: (id: string, field: "key" | "value", value: string) => void;
  onRemoveParam: (id: string) => void;
  onAddHeader: () => void;
  onUpdateHeader: (id: string, field: "key" | "value", value: string) => void;
  onRemoveHeader: (id: string) => void;
  onBodyChange: (value: string) => void;
  onToggleJsonContentType: (checked: boolean) => void;
}

export function RequestConfigTabs({
  activeTab,
  onTabChange,
  method,
  params,
  headers,
  body,
  useJsonContentType,
  onAddParam,
  onUpdateParam,
  onRemoveParam,
  onAddHeader,
  onUpdateHeader,
  onRemoveHeader,
  onBodyChange,
  onToggleJsonContentType,
}: RequestConfigTabsProps) {
  const activeParamsCount = params.filter((p) => p.key.trim()).length;
  const activeHeadersCount = headers.filter((h) => h.key.trim()).length;
  const bodyAllowed = isBodyEnabled(method);

  const tabs: { id: RequestConfigTab; label: string; badge?: number | string }[] = [
    {
      id: "params",
      label: "Params",
      badge: activeParamsCount > 0 ? activeParamsCount : undefined,
    },
    {
      id: "headers",
      label: "Headers",
      badge: activeHeadersCount > 0 ? activeHeadersCount : undefined,
    },
    {
      id: "body",
      label: "Body",
      badge: bodyAllowed && body.trim() ? "JSON" : undefined,
    },
  ];

  return (
    <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/60">
      {/* Tab bar */}
      <div
        role="tablist"
        aria-label="Request configuration"
        className="flex items-center gap-1 border-b border-zinc-800/80 px-3 pt-2"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onTabChange(tab.id)}
              className={`relative flex items-center gap-2 rounded-t-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "text-zinc-100 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-indigo-500"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className="rounded-full bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-300">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      <div role="tabpanel" className="p-4">
        {activeTab === "params" && (
          <KeyValueEditor
            rows={params}
            keyPlaceholder="Parameter key"
            valuePlaceholder="Parameter value"
            addLabel="Add Param"
            onAddRow={onAddParam}
            onUpdateRow={onUpdateParam}
            onRemoveRow={onRemoveParam}
          />
        )}

        {activeTab === "headers" && (
          <KeyValueEditor
            rows={headers}
            keyPlaceholder="Header name"
            valuePlaceholder="Header value"
            addLabel="Add Header"
            onAddRow={onAddHeader}
            onUpdateRow={onUpdateHeader}
            onRemoveRow={onRemoveHeader}
          />
        )}

        {activeTab === "body" && (
          <BodyEditor
            method={method}
            enabled={bodyAllowed}
            body={body}
            useJsonContentType={useJsonContentType}
            onBodyChange={onBodyChange}
            onToggleJsonContentType={onToggleJsonContentType}
          />
        )}
      </div>
    </section>
  );
}
