"use client";

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getPosts } from '@/lib/api';
import { Post, getTitle, getBody } from '@/lib/types';
import SearchBar from './SearchBar';
import PostCard from './PostCard';

export default function HomeClient({ initialPosts }: { initialPosts: Post[] }) {
  const [search, setSearch] = useState('');

  // `initialData` seeds the cache with the server-rendered posts, so there's
  // no loading flash on first paint. React Query still owns caching/refetch
  // behavior for anything that happens after that (tab refocus, retries, etc).
  const { data: posts = [] } = useQuery({
    queryKey: ['posts'],
    queryFn: getPosts,
    initialData: initialPosts,
  });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (post) =>
        getTitle(post).toLowerCase().includes(q) ||
        getBody(post).toLowerCase().includes(q)
    );
  }, [posts, search]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <SearchBar value={search} onChange={setSearch} resultCount={filtered.length} />

      {filtered.length === 0 ? (
        <p className="text-muted">
          Nothing matches "{search}". Try a different word.
        </p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      )}
    </div>
  );
}