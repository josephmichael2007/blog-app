import { getPosts } from '@/lib/api';
import HomeClient from '@/components/HomeClient';

// Forces this route to render on every request rather than being
// statically cached at build time — this is what makes it real SSR.
export const dynamic = 'force-dynamic';

export default async function Home() {
  const posts = await getPosts();
  return <HomeClient initialPosts={posts} />;
}
