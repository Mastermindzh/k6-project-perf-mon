import { getPosts } from "../../../services/public/jsonplaceholder/requests.ts";

/**
 * Public flow: list posts.
 * Useful for basic throughput tests without chaining.
 */
export const options = {
  scenarios: {
    jsonplaceholder_list_posts: {
      executor: "constant-arrival-rate",
      rate: 5,
      timeUnit: "1s",
      duration: "30s",
      preAllocatedVUs: 5,
      maxVUs: 20,
      exec: "flow",
    },
  },
};

export function flow(): void {
  getPosts();
}

export default flow;
