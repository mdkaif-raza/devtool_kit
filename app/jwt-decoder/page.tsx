import { AppShell } from "@/components/layout/AppShell";
import { JwtDecoder } from "@/components/tools/JwtDecoder";

export default function JwtDecoderPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
            JWT Decoder
          </h1>
          <p className="text-sm text-zinc-400">
            Inspect JWT headers and payload claims locally.
          </p>
        </div>
        <JwtDecoder />
      </div>
    </AppShell>
  );
}
