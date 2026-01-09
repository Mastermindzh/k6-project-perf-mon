/**
 * JSONPlaceholder "Post" model.
 * Returned by GET /posts and GET /posts/{id}.
 */
export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

/**
 * Payload for creating a post.
 * JSONPlaceholder will accept it and return a created representation.
 */
export type CreatePostRequest = {
  userId: number;
  title: string;
  body: string;
};

/**
 * Response for creating a post.
 * JSONPlaceholder typically returns an object including an id.
 */
export type CreatePostResponse = Post;
