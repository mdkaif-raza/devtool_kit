"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Binary,
  Braces,
  Fingerprint,
  KeyRound,
  LayoutDashboard,
  LogIn,
  LogOut,
  Send,
  Settings,
  Sparkles,
  Terminal,
  UserPlus,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "API Request Builder", href: "/", icon: Send },
  { label: "JSON Formatter", href: "/json-formatter", icon: Braces },
  { label: "Base64 Converter", href: "/base64-converter", icon: Binary },
  { label: "UUID Generator", href: "/uuid-generator", icon: Fingerprint },
  { label: "JWT Decoder", href: "/jwt-decoder", icon: KeyRound },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: "About DevKit", href: "/intro", icon: Sparkles },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, loading, logout } = useAuth();

  const renderLink = (item: NavItem) => {
    const isActive =
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    const Icon = item.icon;

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onClose}
        className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 shadow-sm"
            : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100 border border-transparent"
        }`}
      >
        <Icon
          className={`h-4 w-4 shrink-0 transition-colors ${
            isActive
              ? "text-indigo-400"
              : "text-zinc-500 group-hover:text-zinc-300"
          }`}
        />
        <span className="truncate">{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-zinc-800/80 bg-zinc-950 transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand header */}
        <div className="flex h-14 items-center justify-between border-b border-zinc-800/80 px-4">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2.5 text-zinc-100"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm shadow-indigo-500/20">
              <Terminal className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight leading-none">
                DevKit
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 leading-none">
                Developer Tools
              </span>
            </div>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Workspace
          </p>
          {NAV_ITEMS.map(renderLink)}
        </nav>

        {/* Footer / Settings & Auth */}
        <div className="space-y-3 border-t border-zinc-800/80 p-3">
          {BOTTOM_ITEMS.map(renderLink)}

          <div className="border-t border-zinc-800/80 pt-3">
            {loading ? (
              <div className="h-10 animate-pulse rounded-lg bg-zinc-900" />
            ) : user ? (
              <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900/60 px-3 py-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-zinc-100">
                    {user.name}
                  </p>
                  <p className="truncate text-[11px] text-zinc-400">
                    {user.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  title="Logout"
                  aria-label="Logout"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-rose-400 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Login</span>
                </Link>
                <Link
                  href="/register"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-2.5 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-500"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
