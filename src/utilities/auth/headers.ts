import { fail } from "k6";

/**
 * Builds Authorization headers for Bearer token authentication.
 */
export function bearerHeaders(
  token: string,
  extra: Record<string, string> = {}
): Record<string, string> {
  if (!token) fail("Missing token");
  return {
    Authorization: `Bearer ${token}`,
    ...extra,
  };
}

/**
 * Convenience helper for JSON-based authenticated requests.
 * Adds Authorization and Content-Type headers and optional tags.
 */
export function jsonAuthParams(
  token: string,
  opts: { tags?: Record<string, string>; headers?: Record<string, string> } = {}
): { headers: Record<string, string>; tags?: Record<string, string> } {
  return {
    headers: bearerHeaders(token, {
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    }),
    ...(opts.tags ? { tags: opts.tags } : {}),
  };
}
