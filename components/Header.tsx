import Link from 'next/link';

export default function Header() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>
      <header className="border-b border-line bg-paper">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-baseline justify-between">
          <Link href="/" className="group">
            <span className="font-display text-2xl tracking-tight text-ink">
              The Marginalia
            </span>
          </Link>
          <span className="hidden sm:block text-sm text-muted font-body">
            notes worth a second look
          </span>
        </div>
      </header>
    </>
  );
}
