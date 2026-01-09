import http, { RefinedResponse, ResponseType } from "k6/http";
import { check } from "k6";

/**
 * Sends a POST request with JSON body and returns the response.
 * Adds Content-Type: application/json automatically.
 */
export function postJson(url: string, body: unknown, params: any) {
  return http.post(url, JSON.stringify(body), {
    ...params,
    headers: {
      "Content-Type": "application/json",
      ...(params?.headers || {}),
    },
  });
}

/**
 * Sends a GET request to the given URL and returns the response.
 * Useful for simple JSON fetch patterns.
 */
export function getJson(url: string, params: any) {
  return http.get(url, {
    ...params,
    headers: {
      Accept: "application/json",
      ...(params?.headers || {}),
    },
  });
}

/**
 * Assert that response status matches expected and return truthy.
 */
export function expectStatus(
  res: RefinedResponse<ResponseType>,
  expected: number,
  label: string
) {
  check(res, {
    [label]: (r) => r.status === expected,
  });
}
