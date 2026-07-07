'use client';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
};

export default function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
  return (
    <div className="mb-10">
      <label htmlFor="post-search" className="block text-sm text-muted mb-2">
        Search posts
      </label>
      <input
        id="post-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or content…"
        className="w-full bg-transparent border-b-2 border-line focus:border-accent px-1 py-2 text-lg font-display placeholder:text-muted/60 transition-colors outline-none"
        aria-describedby="search-result-count"
      />
      <p id="search-result-count" className="sr-only" role="status">
        {resultCount} {resultCount === 1 ? 'post' : 'posts'} found
      </p>
    </div>
  );
}
