import http, { RefinedResponse, ResponseType } from "k6/http";
import { check, fail } from "k6";

/**
 * Input required to perform a client-credentials OAuth token request.
 */
export type ClientCredentialsTokenRequest = {
  tokenEndpoint: string;
  clientId: string;
  clientSecret: string;
  scope?: string;
  audience?: string;
  extraParams?: Record<string, string>;
};

/**
 * Requests an OAuth access token using the client credentials flow.
 *
 * This function is intended to be called from k6 `setup()`,
 * so the token is fetched once and reused by all VUs.
 */
export function getClientCredentialsToken(
  req: ClientCredentialsTokenRequest
): string {
  const body: Record<string, string> = {
    grant_type: "client_credentials",
    client_id: req.clientId,
    client_secret: req.clientSecret,
  };

  if (req.scope) body.scope = req.scope;
  if (req.audience) body.audience = req.audience;
  if (req.extraParams) {
    for (const [k, v] of Object.entries(req.extraParams)) body[k] = v;
  }

  const res: RefinedResponse<ResponseType> = http.post(
    req.tokenEndpoint,
    body,
    {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      tags: { name: "oauth_token" },
    }
  );

  const ok = check(res, {
    "token 200": (r) => r.status === 200,
    "has access_token": (r) => Boolean(r.json("access_token")),
  });

  if (!ok) {
    fail(`Token request failed: status=${res.status} body=${res.body}`);
  }

  return String(res.json("access_token"));
}
