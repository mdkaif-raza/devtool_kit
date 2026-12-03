import type { HttpMethod } from "@/types/api-builder";

export interface DevKitSettings {
  defaultMethod: HttpMethod;
  defaultJsonContentType: boolean;
  defaultJsonIndent: 2 | 4;
}

export const DEFAULT_SETTINGS: DevKitSettings = {
  defaultMethod: "GET",
  defaultJsonContentType: true,
  defaultJsonIndent: 2,
};

const STORAGE_KEY = "devkit_workspace_settings";

export function loadSettings(): DevKitSettings {
  if (typeof window === "undefined") {
    return DEFAULT_SETTINGS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<DevKitSettings>;
    return {
      defaultMethod:
        parsed.defaultMethod &&
        ["GET", "POST", "PUT", "PATCH", "DELETE"].includes(parsed.defaultMethod)
          ? parsed.defaultMethod
          : DEFAULT_SETTINGS.defaultMethod,
      defaultJsonContentType:
        typeof parsed.defaultJsonContentType === "boolean"
          ? parsed.defaultJsonContentType
          : DEFAULT_SETTINGS.defaultJsonContentType,
      defaultJsonIndent:
        parsed.defaultJsonIndent === 4 ? 4 : DEFAULT_SETTINGS.defaultJsonIndent,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: DevKitSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota / private-mode errors
  }
}

export function resetSettings(): DevKitSettings {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_SETTINGS;
}
