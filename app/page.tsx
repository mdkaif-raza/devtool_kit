import { ApiRequestBuilder } from "@/components/api-builder/ApiRequestBuilder";
import { AppShell } from "@/components/layout/AppShell";

export default function HomePage() {
  return (
    <AppShell>
      <ApiRequestBuilder />
    </AppShell>
  );
}
