"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getApiUrl } from "@/lib/api-utils";
import type { AuthActionResult, AuthUser } from "@/types/auth";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthActionResult>;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<AuthActionResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadSession() {
      try {
        const res = await fetch(getApiUrl("/api/auth/me"), {
          credentials: "include",
        });

        if (!res.ok) {
          if (!cancelled) setUser(null);
          return;
        }

        const data = (await res.json()) as {
          authenticated?: boolean;
          user?: AuthUser;
        };

        if (!cancelled) {
          setUser(data.authenticated && data.user ? data.user : null);
        }
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      try {
        const res = await fetch(getApiUrl("/api/auth/login"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          authenticated?: boolean;
          user?: AuthUser;
          error?: string;
        };

        if (!res.ok) {
          return {
            ok: false,
            error: data.error || "Invalid email or password.",
          };
        }

        setUser(data.user ?? null);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "Unable to reach authentication service.",
        };
      }
    },
    []
  );

  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string
    ): Promise<AuthActionResult> => {
      try {
        const res = await fetch(getApiUrl("/api/auth/register"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ name, email, password }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          authenticated?: boolean;
          user?: AuthUser;
          error?: string;
        };

        if (!res.ok) {
          return {
            ok: false,
            error: data.error || "Registration failed.",
          };
        }

        setUser(data.user ?? null);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "Unable to reach authentication service.",
        };
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await fetch(getApiUrl("/api/auth/logout"), {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
