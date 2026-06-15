import { z } from "zod";

const envSchema = z.object({
  VITE_SUPABASE_URL: z.string().url("VITE_SUPABASE_URL must be a valid URL"),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().min(1, "VITE_SUPABASE_PUBLISHABLE_KEY is required"),
});

export function getEnv() {
  const isServer = typeof window === "undefined";
  
  const rawEnv = isServer 
    ? {
        VITE_SUPABASE_URL: process.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL,
        VITE_SUPABASE_PUBLISHABLE_KEY: process.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      }
    : {
        VITE_SUPABASE_URL: (window as unknown as { env?: { VITE_SUPABASE_URL?: string; VITE_SUPABASE_PUBLISHABLE_KEY?: string } }).env?.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL,
        VITE_SUPABASE_PUBLISHABLE_KEY: (window as unknown as { env?: { VITE_SUPABASE_URL?: string; VITE_SUPABASE_PUBLISHABLE_KEY?: string } }).env?.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      };

  const parsed = envSchema.safeParse(rawEnv);
  
  if (!parsed.success) {
    console.error("❌ Invalid environment variables:", parsed.error.format());
    throw new Error("Invalid environment variables");
  }

  // Security check: ensure service role or secret key is NEVER exposed in the client bundle
  if (!isServer) {
    const keys = Object.keys(import.meta.env);
    const leakedSecrets = keys.filter(
      key => 
        (key.includes("SERVICE") || key.includes("SECRET") || key.includes("ROLE") || key.includes("KEY")) &&
        key !== "VITE_SUPABASE_PUBLISHABLE_KEY" &&
        key !== "VITE_SUPABASE_URL"
    );
    if (leakedSecrets.length > 0) {
      console.error("🚨 CRITICAL SECURITY ALERT: Private keys detected in Vite client environment variables!", leakedSecrets);
      throw new Error("Security Violation: Secret keys exposed in client bundle");
    }
  }

  return parsed.data;
}
