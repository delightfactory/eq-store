import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getEnv } from "./env";

describe("getEnv", () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
    if (typeof window !== "undefined") {
      (window as unknown as { env: unknown }).env = undefined;
    }
  });

  it("throws an error when VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY are missing", () => {
    delete process.env.VITE_SUPABASE_URL;
    delete process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (typeof window !== "undefined") {
      (window as unknown as { env: unknown }).env = undefined;
    }

    expect(() => getEnv()).toThrow("Invalid environment variables");
  });

  it("returns parsed environment variables from window.env in browser environment", () => {
    if (typeof window !== "undefined") {
      (window as unknown as { env: { VITE_SUPABASE_URL: string; VITE_SUPABASE_PUBLISHABLE_KEY: string } }).env = {
        VITE_SUPABASE_URL: "https://example.supabase.co",
        VITE_SUPABASE_PUBLISHABLE_KEY: "some-publishable-key",
      };
    }

    const env = getEnv();
    expect(env.VITE_SUPABASE_URL).toBe("https://example.supabase.co");
    expect(env.VITE_SUPABASE_PUBLISHABLE_KEY).toBe("some-publishable-key");
  });

  it("returns parsed environment variables from process.env when window is undefined (server branch)", () => {
    process.env.VITE_SUPABASE_URL = "https://server.supabase.co";
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY = "server-publishable-key";

    const originalWindow = global.window;
    try {
      // Mocking global window as undefined to simulate server runtime
      Object.defineProperty(global, "window", {
        value: undefined,
        writable: true,
        configurable: true,
      });
      const env = getEnv();
      expect(env.VITE_SUPABASE_URL).toBe("https://server.supabase.co");
      expect(env.VITE_SUPABASE_PUBLISHABLE_KEY).toBe("server-publishable-key");
    } finally {
      Object.defineProperty(global, "window", {
        value: originalWindow,
        writable: true,
        configurable: true,
      });
    }
  });
});
