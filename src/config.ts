import { requireEnv } from "./utilities/env.ts";

/**
 * Global configuration shared by all services.
 */
export const globalConfig = {
  /** Base URL for all APIs in the system */
  baseUrl: requireEnv("API_BASE_URL"),
};
