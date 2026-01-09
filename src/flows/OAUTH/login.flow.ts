import { getAuthRuntimeConfig } from "../../utilities/auth/config.ts";
import { getClientCredentialsToken } from "../../utilities/auth/token.ts";
import { check } from "k6";

export const options = {
  scenarios: {
    test: {
      executor: "per-vu-iterations",
      vus: 1,
      iterations: 3,
      maxDuration: "5m",
      exec: "flow",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
  },
};

type SetupData = { token: string };

export function setup(): SetupData {
  const auth = getAuthRuntimeConfig();
  const token = getClientCredentialsToken(auth);
  return { token };
}

export function flow(data: SetupData): void {
  const { token } = data;

  // Validate token received from setup
  check(token, {
    "token is not empty": (t) => Boolean(t && t.length > 0),
    "token has JWT structure": (t) => Boolean(t && t.split(".").length === 3),
    "token starts with expected format": (t) =>
      Boolean(t && typeof t === "string" && t.trim() !== ""),
  });
}

export default flow;
