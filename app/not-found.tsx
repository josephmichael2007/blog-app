import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-3xl">Page not found</h1>
      <p className="mt-3 text-muted">
        That post doesn&apos;t exist, or it may have been removed.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 text-accent underline underline-offset-4"
      >
        ← Back to all posts
      </Link>
    </div>
  );
}
