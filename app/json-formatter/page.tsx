import { AppShell } from "@/components/layout/AppShell";
import { JsonFormatter } from "@/components/tools/JsonFormatter";

export default function JsonFormatterPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            JSON Formatter
          </h1>
          <p className="text-sm text-zinc-400">
            Validate, format, and minify JSON payloads.
          </p>
        </div>
        <JsonFormatter />
      </div>
    </AppShell>
  );
}
