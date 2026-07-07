import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPost } from '@/lib/api';
import { getTitle, getBody, getAuthor } from '@/lib/types';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const post = await getPost(id);
    return {
      title: getTitle(post),
      description: getBody(post).slice(0, 150),
    };
  } catch {
    return { title: 'Post not found' };
  }
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;

  let post;
  try {
    post = await getPost(id);
  } catch {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Link
        href="/"
        className="text-sm text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent"
      >
        ← Back to all posts
      </Link>

      <article className="mt-6">
        <h1 className="font-display text-4xl leading-tight">{getTitle(post)}</h1>
        <p className="mt-3 text-muted text-sm">
          by {getAuthor(post)}
          {post.createdAt && (
            <>
              {' · '}
              <time dateTime={post.createdAt}>
                {new Date(post.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </>
          )}
        </p>

        {post.image || post.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image || post.avatar}
            alt=""
            className="mt-6 w-full rounded border border-line"
          />
        ) : null}

        <p className="mt-6 text-lg leading-relaxed whitespace-pre-line text-ink/90">
          {getBody(post)}
        </p>
      </article>
    </div>
  );
}
