import { check } from "k6";
import { getJson, postJson } from "../../../utilities/http.ts";
import type { CreatePostRequest, CreatePostResponse, Post } from "./models.ts";
import { jsonPlaceholderConfig } from "./config.ts";

/**
 * Fetch all posts.
 */
export function getPosts(): Post[] {
  const res = getJson(
    `${jsonPlaceholderConfig.baseUrl}${jsonPlaceholderConfig.endpoints.posts}`,
    {
      tags: { service: "jsonplaceholder", operation: "get_posts" },
    }
  );

  check(res, { "get posts 200": (r) => r.status === 200 });

  return res.json() as Post[];
}

/**
 * Fetch a single post by id.
 */
export function getPostById(id: number): Post {
  const res = getJson(
    `${jsonPlaceholderConfig.baseUrl}${jsonPlaceholderConfig.endpoints.postById(
      id
    )}`,
    {
      tags: { service: "jsonplaceholder", operation: "get_post_by_id" },
    }
  );

  check(res, { "get post 200": (r) => r.status === 200 });

  return res.json() as Post;
}

/**
 * Create a post.
 *
 * Note: JSONPlaceholder is a fake API. It returns a "created" response
 * but does not persist changes like a real backend would.
 */
export function createPost(payload: CreatePostRequest): CreatePostResponse {
  const res = postJson(
    `${jsonPlaceholderConfig.baseUrl}${jsonPlaceholderConfig.endpoints.posts}`,
    payload,
    {
      tags: { service: "jsonplaceholder", operation: "create_post" },
    }
  );

  check(res, {
    "create post 201/200": (r) => r.status === 201 || r.status === 200,
  });

  return res.json() as CreatePostResponse;
}
