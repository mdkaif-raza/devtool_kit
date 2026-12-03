"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Binary,
  Braces,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Fingerprint,
  KeyRound,
  Layers,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Hero3DCanvas } from "@/components/intro/Hero3DCanvas";
import { ScrollReveal } from "@/components/intro/ScrollReveal";

const FEATURES = [
  {
    title: "API Request Builder",
    description:
      "Send GET, POST, PUT, PATCH, and DELETE requests with query params, headers, and JSON payloads through a secure backend proxy.",
    icon: Send,
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  },
  {
    title: "JSON Formatter",
    description:
      "Validate, beautify with 2 or 4 space indentation, and minify JSON payloads instantly in the browser.",
    icon: Braces,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Base64 Converter",
    description:
      "Encode plain text into Base64 or decode Base64 strings cleanly without external network calls.",
    icon: Binary,
    accent: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  },
  {
    title: "UUID Generator",
    description:
      "Generate cryptographically random v4 UUIDs on demand for databases, mocks, and integration tests.",
    icon: Fingerprint,
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "JWT Decoder",
    description:
      "Inspect JSON Web Token headers and payload claims locally without sending secrets over the wire.",
    icon: KeyRound,
    accent: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  },
  {
    title: "Workspace Settings",
    description:
      "Persist your default HTTP method, JSON Content-Type behavior, and formatter indentation across sessions.",
    icon: Sparkles,
    accent: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  },
];

const TECH_STACK = [
  "Next.js 16 (App Router)",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Lucide Icons",
  "Node.js + Express",
  "HttpOnly JWT Auth",
  "SSRF-Safe Proxy",
];

export function IntroShowcase() {
  const { user, loading } = useAuth();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 12).toFixed(2)),
      rotateY: Number((x * 12).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/intro" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm shadow-indigo-500/30">
              <Terminal className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold tracking-tight">
              DevKit
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-xs font-medium text-zinc-400 sm:flex">
            <a href="#features" className="transition-colors hover:text-zinc-100">
              Features
            </a>
            <a href="#about" className="transition-colors hover:text-zinc-100">
              About Project
            </a>
            <a href="#stack" className="transition-colors hover:text-zinc-100">
              Tech Stack
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            {!loading && user ? (
              <Link
                href="/"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white shadow-sm shadow-indigo-500/25 transition-colors hover:bg-indigo-500"
              >
                <span>Open Workspace</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex h-9 items-center rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 text-xs font-medium text-white shadow-sm shadow-indigo-500/25 transition-colors hover:bg-indigo-500"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 3D Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-800/80">
        <Hero3DCanvas />

        {/* Subtle radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.14),transparent_65%)]"
        />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>
                Built by{" "}
                <span className="animate-gradient-text bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text font-semibold text-transparent">
                  Kaif
                </span>
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.1]">
              Test APIs &amp; Transform Data in{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                One Dark Workspace
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-400">
              DevKit combines a Postman-style HTTP API Request Builder with
              essential browser-native developer utilities—JSON formatting,
              Base64 encoding, UUID generation, and JWT inspection—backed by
              secure server-side proxying and HttpOnly authentication.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={user ? "/" : "/register"}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-indigo-600 px-5 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:-translate-y-0.5"
              >
                <span>{user ? "Launch DevKit" : "Create Free Account"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#about"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
              >
                <span>About This Project</span>
              </a>
            </div>
          </div>

          {/* Interactive 3D-tilting UI Preview Card */}
          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={resetTilt}
            className="relative"
            style={{ perspective: "1200px" }}
          >
            <div
              className="animate-float-slow rounded-2xl border border-zinc-800 bg-zinc-900/85 p-4 shadow-2xl shadow-indigo-950/50 backdrop-blur-md transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Mock window bar */}
              <div className="mb-3 flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  POST /api/request
                </span>
              </div>

              {/* Mock Request Bar */}
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                <span className="rounded bg-amber-500/15 px-2 py-1 font-mono text-[11px] font-bold text-amber-300">
                  POST
                </span>
                <span className="truncate font-mono text-xs text-zinc-300">
                  https://api.github.com/zen
                </span>
                <span className="ml-auto rounded bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white">
                  Send
                </span>
              </div>

              {/* Mock Response */}
              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5">
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="rounded border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                    200 OK
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                    42 ms
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-indigo-400">
                    JSON
                  </span>
                </div>
                <pre className="font-mono text-xs leading-relaxed text-zinc-300">
{`{
  "service": "DevKit Proxy",
  "status": "operational",
  "ssrfProtection": true,
  "auth": "HttpOnly Cookie"
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll down cue */}
        <div className="relative flex justify-center pb-8">
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800/80 bg-zinc-900/70 px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-indigo-500/40 hover:text-zinc-200"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="h-3.5 w-3.5 animate-bounce text-indigo-400" />
          </a>
        </div>
      </section>

      {/* Features Section with 3D Scroll-Reveal & Hover Cards */}
      <section
        id="features"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div className="mb-12 max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Built for Everyday Developer Workflows
            </h2>
            <p className="text-sm text-zinc-400">
              Every tool lives in one fast, distraction-free dark interface.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal key={feature.title} delayMs={index * 70}>
                <div className="group h-full rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:bg-zinc-900 hover:shadow-xl hover:shadow-indigo-950/30">
                  <div
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border ${feature.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1.5 text-sm font-semibold text-zinc-100">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* About This Project & Architecture */}
      <section
        id="about"
        className="border-y border-zinc-800/80 bg-zinc-900/30 py-20"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ScrollReveal>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                <Layers className="h-4 w-4" />
                <span>About This Project</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                Clean Frontend + Secure Backend Proxy Architecture
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                Instead of sending external HTTP requests directly from the
                browser (and running into CORS blocks), DevKit routes API tests
                through a dedicated Node.js &amp; Express backend via{" "}
                <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                  POST /api/request
                </code>
                . Next.js rewrites keep both API proxying and authentication on
                the same origin.
              </p>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            <ScrollReveal delayMs={80}>
              <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4 transition-colors hover:border-emerald-500/30">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    SSRF &amp; Payload Guardrails
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    The backend validates target URLs, blocks private/reserved IP
                    ranges, enforces request timeouts, and caps response sizes.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={160}>
              <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4 transition-colors hover:border-indigo-500/30">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    HttpOnly Cookie Authentication
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Sessions use backend-managed HttpOnly JWT cookies with{" "}
                    <code className="font-mono text-zinc-300">
                      credentials: &quot;include&quot;
                    </code>{" "}
                    — zero tokens stored in{" "}
                    <code className="font-mono text-zinc-300">localStorage</code>.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={240}>
              <div className="flex items-start gap-3 rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4 transition-colors hover:border-amber-500/30">
                <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100">
                    Zero-Latency Client Utilities
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    JSON formatting, Base64 conversion, UUID generation, and JWT
                    decoding run 100% locally in your browser.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tech Stack & Footer CTA */}
      <section
        id="stack"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-8 text-center">
            <h2 className="text-lg font-semibold text-zinc-100">
              Powered by Modern Web Tech
            </h2>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {TECH_STACK.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-2">
              <Link
                href={user ? "/" : "/login"}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-indigo-600 px-6 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:-translate-y-0.5"
              >
                <span>{user ? "Go to API Request Builder" : "Continue to Login"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {!user && (
                <p className="text-xs text-zinc-500">
                  Sign in or create an account to access all DevKit tools.
                </p>
              )}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <footer className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <span>Crafted &amp; Engineered by</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="animate-gradient-text bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent tracking-wide">
                Kaif
              </span>
            </span>
          </footer>
        </ScrollReveal>
      </section>
    </div>
  );
}
