export interface Post {
  id: string;
  title?: string;
  body?: string;
  content?: string;
  author?: string;
  createdAt?: string;
  avatar?: string;
  image?: string;
}

/**
 * mockapi.io gives every resource an `id` by default, but the extra
 * fields (title, body, author, etc.) only exist if you added them
 * to the schema in the mockapi dashboard. These helpers fall back
 * to sensible placeholders so the UI never breaks while you're
 * still shaping your schema.
 */
export function getTitle(post: Post): string {
  return post.title || `Untitled post #${post.id}`;
}

export function getBody(post: Post): string {
  return post.body || post.content || 'No content yet — add a "body" field to your mockapi schema.';
}

export function getAuthor(post: Post): string {
  return post.author || 'Unknown author';
}
