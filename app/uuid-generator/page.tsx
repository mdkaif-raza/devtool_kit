import { AppShell } from "@/components/layout/AppShell";
import { UuidGenerator } from "@/components/tools/UuidGenerator";

export default function UuidGeneratorPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            UUID Generator
          </h1>
          <p className="text-sm text-zinc-400">
            Generate v4 UUIDs for development and testing.
          </p>
        </div>
        <UuidGenerator />
      </div>
    </AppShell>
  );
}
