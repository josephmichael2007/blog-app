import { Post } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  // Fails loudly at build/dev time instead of silently returning empty data.
  throw new Error(
    'NEXT_PUBLIC_API_URL is not set. Add it to .env.local (see README).'
  );
}

/**
 * Fetches all posts. `cache: "no-store"` forces Next.js to hit the
 * network on every request instead of caching the response, which is
 * what makes the homepage genuinely server-side rendered per request.
 */
export async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Failed to fetch posts (status ${res.status})`);
  }

  return res.json();
}

export async function getPost(id: string): Promise<Post> {
  const res = await fetch(`${API_URL}/posts/${id}`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Failed to fetch post ${id} (status ${res.status})`);
  }

  return res.json();
}
