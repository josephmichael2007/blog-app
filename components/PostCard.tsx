import Link from 'next/link';
import { Post, getTitle, getBody, getAuthor } from '@/lib/types';

export default function PostCard({ post }: { post: Post }) {
  const excerpt = getBody(post).slice(0, 100);

  return (
    <li className="list-none h-full">
      <Link
        href={`/posts/${post.id}`}
        className="group flex flex-col h-full rounded-2xl border border-line bg-white/60 overflow-hidden shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 hover:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {post.image && (
          <div className="aspect-[16/10] w-full overflow-hidden bg-line/30">
            <img
              src={post.image}
              alt={getTitle(post)}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        <article className="p-5 flex flex-col flex-1">
          <h2 className="font-display text-lg leading-snug text-ink group-hover:text-accent transition-colors">
            {getTitle(post)}
          </h2>
          <p className="mt-1 text-muted text-xs">
            by {getAuthor(post)}
            {post.createdAt && (
              <>
                {' · '}
                <time dateTime={post.createdAt}>
                  {new Date(post.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </time>
              </>
            )}
          </p>
          <p className="mt-2 text-ink/80 text-sm leading-relaxed flex-1">
            {excerpt}
            {excerpt.length === 100 ? '…' : ''}
          </p>
          <span className="inline-flex items-center gap-1 mt-3 text-sm text-accent font-medium">
            Read more
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </article>
      </Link>
    </li>
  );
}