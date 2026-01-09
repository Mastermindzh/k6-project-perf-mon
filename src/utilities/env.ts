import { fail } from "k6";

/**
 * Reads an environment variable as a string.
 *
 * @param name Env var name
 * @param fallback Optional fallback value (if env var is unset/empty)
 * @returns The env value (or fallback)
 */
export function env(name: string, fallback?: string): string | undefined {
  const v = __ENV[name];
  if (v === undefined || v === null || String(v).trim() === "") {
    return fallback;
  }
  return String(v);
}

/**
 * Reads an environment variable and fails the test early if it is missing/empty.
 *
 * @param name Env var name
 * @returns The env value as a string
 */
export function requireEnv(name: string): string {
  const v = env(name);
  if (!v) {
    fail(`Missing required env var: ${name}`);
  }
  return v;
}
