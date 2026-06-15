import { createServerClient, parseCookieHeader, serializeCookieHeader, type CookieOptions } from "@supabase/ssr";
import { getEnv } from "../lib/env";

/**
 * Creates a request-scoped Supabase server client.
 * Propagates Set-Cookie and cache-control headers when cookies are modified.
 * 
 * @param request The incoming HTTP request
 * @param responseHeaders The outgoing headers to write cookies and cache policies to
 */
export function createSupabaseServerClient(request: Request, responseHeaders: Headers) {
  const env = getEnv();

  return createServerClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll() {
        return parseCookieHeader(request.headers.get("Cookie") ?? "");
      },
      setAll(
        cookiesToSet: {
          name: string;
          value: string;
          options: CookieOptions;
        }[]
      ) {
        // 1. Set all cookie headers
        cookiesToSet.forEach(({ name, value, options }) => {
          responseHeaders.append(
            "Set-Cookie",
            serializeCookieHeader(name, value, options)
          );
        });

        // 2. Set strict cache-control headers as required by execution notes
        // to prevent CDN/proxy caching when session state changes
        responseHeaders.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
        responseHeaders.set("Pragma", "no-cache");
        responseHeaders.set("Expires", "0");
      },
    },
    cookieOptions: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      httpOnly: false,
      path: "/",
    }
  });
}
