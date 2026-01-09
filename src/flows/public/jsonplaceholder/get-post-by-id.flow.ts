import { sleep } from "k6";
import { env } from "../../../utilities/env.ts";
import { getPostById } from "../../../services/public/jsonplaceholder/requests.ts";

/**
 * Simple public flow: fetch a single post by id.
 * Useful as a tiny smoke test.
 */
export const options = {
  scenarios: {
    jsonplaceholder_get_post: {
      executor: "per-vu-iterations",
      vus: 2,
      iterations: 20,
      maxDuration: "2m",
      exec: "flow",
    },
  },
};

export function flow(): void {
  const id = Number(env("JSONPLACEHOLDER_POST_ID", "1"));
  getPostById(id);
  sleep(0.5);
}

export default flow;
