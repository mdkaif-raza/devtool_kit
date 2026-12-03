import { AppShell } from "@/components/layout/AppShell";
import { Base64Converter } from "@/components/tools/Base64Converter";

export default function Base64ConverterPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            Base64 Converter
          </h1>
          <p className="text-sm text-zinc-400">
            Encode and decode Base64 strings quickly.
          </p>
        </div>
        <Base64Converter />
      </div>
    </AppShell>
  );
}
