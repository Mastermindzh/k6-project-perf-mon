import { group, sleep } from "k6";
import { check } from "k6";
import {
  getPosts,
  getPostById,
  createPost,
} from "../../../services/public/jsonplaceholder/requests.ts";

/**
 * Public demo flow using JSONPlaceholder.
 *
 * Flow:
 * 1. List posts
 * 2. Fetch a post by id
 * 3. Create a derived post using data from the fetched post
 *
 * Note: JSONPlaceholder does not persist writes.
 */
export const options = {
  scenarios: {
    jsonplaceholder_list_get_create: {
      executor: "per-vu-iterations",
      vus: 2,
      iterations: 10,
      maxDuration: "2m",
      exec: "flow",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
  },
};

export function flow(): void {
  let postId = 1;

  const posts = getPosts();
  check(posts, {
    "posts not empty": (p) => Array.isArray(p) && p.length > 0,
  });
  postId = posts[0]?.id ?? 1;

  group("jsonplaceholder: create derived post", () => {
    const post = getPostById(postId);
    check(post, {
      "post has id": (p) => typeof p?.id === "number" && p.id > 0,
    });

    const created = createPost({
      userId: post.userId,
      title: `[copy of ${post.id}] ${post.title}`,
      body: `${post.body}\n\n(copied by k6)`,
    });

    check(created, {
      "created has id": (c) => typeof c?.id === "number",
      "created echoes title": (c) =>
        typeof c?.title === "string" && c.title.includes(post.title),
    });
  });

  sleep(1);
}

export default flow;
