import { createBrowserClient } from "@supabase/ssr";
import { getEnv } from "./env";

/**
 * Creates a browser-side Supabase client.
 * Uses the environment variables validated by env.ts.
 */
export function createSupabaseBrowserClient() {
  const env = getEnv();
  return createBrowserClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY);
}
