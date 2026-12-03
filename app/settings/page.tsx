import { AppShell } from "@/components/layout/AppShell";
import { SettingsPanel } from "@/components/settings/SettingsPanel";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            Settings
          </h1>
          <p className="text-sm text-zinc-400">
            Configure your DevKit account and workspace preferences.
          </p>
        </div>
        <SettingsPanel />
      </div>
    </AppShell>
  );
}
