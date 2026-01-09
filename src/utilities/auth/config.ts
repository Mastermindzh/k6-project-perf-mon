import { requireEnv } from "../env.ts";

/**
 * Configuration describing how OAuth credentials are provided.
 * Environment variable names are used so secrets are never hardcoded.
 */
export type AuthConfig = {
  /** Name of the env var containing the OAuth token endpoint */
  tokenEndpointEnv?: string;

  /** Name of the env var containing the client id */
  clientIdEnv?: string;

  /** Name of the env var containing the client secret */
  clientSecretEnv?: string;

  /** Optional OAuth scopes */
  scope?: string;

  /** Optional OAuth audience (IdP specific) */
  audience?: string;
};

/**
 * Resolves runtime OAuth configuration by reading secrets from env vars.
 * Keeps sensitive values out of version control.
 */
export function getAuthRuntimeConfig(cfg?: AuthConfig): {
  tokenEndpoint: string;
  clientId: string;
  clientSecret: string;
  scope?: string;
  audience?: string;
} {
  return {
    tokenEndpoint: requireEnv(cfg?.tokenEndpointEnv ?? "OAUTH_TOKEN_ENDPOINT"),
    clientId: requireEnv(cfg?.clientIdEnv ?? "OAUTH_CLIENT_ID"),
    clientSecret: requireEnv(cfg?.clientSecretEnv ?? "OAUTH_CLIENT_SECRET"),
    scope: cfg?.scope,
    audience: cfg?.audience,
  };
}
