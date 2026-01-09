/**
 * Configuration for the public JSONPlaceholder service.
 *
 * This service is great for public demos because it requires no auth
 * and provides predictable JSON resources (posts, comments, users, etc.).
 */
export const jsonPlaceholderConfig = {
  /**
   * Base URL for JSONPlaceholder.
   * Can be overridden for local mirrors/proxies.
   */
  baseUrl: __ENV.JSONPLACEHOLDER_BASE_URL || "https://jsonplaceholder.typicode.com",

  /**
   * Relative endpoint paths.
   */
  endpoints: {
    posts: "/posts",
    postById: (id: number) => `/posts/${id}`,
  },
} as const;
