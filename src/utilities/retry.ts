import { sleep } from "k6";

type RetryOpts = {
  retries?: number;
  delaySec?: number;
};

/**
 * Simple retry wrapper.
 * Retries a function up to `retries` times with `delaySec` between.
 */
export function retry<T>(fn: () => T, opts: RetryOpts = {}): T {
  const { retries = 3, delaySec = 1 } = opts;
  let lastError: unknown;

  for (let i = 0; i < retries; i++) {
    try {
      return fn();
    } catch (err) {
      lastError = err;
      sleep(delaySec);
    }
  }

  throw lastError;
}
