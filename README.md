# The Marginalia — A Reading Blog

A minimal, fast blog built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **React Query**, backed by a [mockapi.io](https://mockapi.io) REST API. Posts are displayed in a responsive card grid with search, and each post has its own detail page.

---

## ✨ Features

- Server-rendered post list with client-side search (title + body)
- Responsive 3 → 2 → 1 column card grid
- Cover images with graceful fallback when no image is set
- React Query for caching, refetching, and seeding initial data from the server
- Clean, editorial "paper and ink" visual theme via Tailwind design tokens
- SEO basics: `robots.ts` and `sitemap.ts`

---

## 🛠 Tech Stack

| Layer      | Tool                                  |
|------------|----------------------------------------|
| Framework  | Next.js (App Router)                  |
| Language   | TypeScript                             |
| Styling    | Tailwind CSS                           |
| Data fetch | React Query (`@tanstack/react-query`) |
| API        | mockapi.io (mock REST backend)        |

---

## 📁 Project Structure

```
blog-app/
├── app/
│   ├── posts/[id]/         # Individual post page
│   ├── globals.css         # Tailwind directives + base styles
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (server component)
│   ├── providers.tsx       # React Query provider wrapper
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Header.tsx
│   ├── HomeClient.tsx      # Client component: search + post grid
│   ├── PostCard.tsx        # Individual post card
│   └── SearchBar.tsx
├── lib/
│   ├── api.ts              # Fetch functions (getPosts, etc.)
│   └── types.ts            # Post interface + getTitle/getBody/getAuthor helpers
├── public/
├── .env.local              # API base URL (not committed)
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### 1. Clone and install

```bash
git clone <your-repo-url>
cd blog-app
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_API_BASE_URL=https://<your-mockapi-project-id>.mockapi.io/api/v1
```

Replace with your own [mockapi.io](https://mockapi.io) project URL. This project expects a `posts` resource with (at minimum) an auto-generated `id`, and optionally: `title`, `body` or `content`, `author`, `createdAt`, `image`.

> The helper functions in `lib/types.ts` (`getTitle`, `getBody`, `getAuthor`) fall back to sensible placeholders if any of these fields are missing, so the UI won't break while you're still shaping your schema.

### 3. Run the dev server

```bash
npm run dev
```

Visit **http://localhost:3000**.

### 4. Build for production

```bash
npm run build
npm start
```

---

## 🧩 How Data Flows

1. `app/page.tsx` (server component) fetches the initial post list at request time.
2. That data is passed into `HomeClient.tsx` as `initialPosts`.
3. `HomeClient` uses React Query's `useQuery` with `initialData: initialPosts` — this means the page renders instantly with no loading spinner, while React Query still handles caching, refetching on tab focus, and retries in the background.
4. Search filtering happens client-side via `useMemo`, matching against both title and body.

---

## 🎨 Customizing the Look

Colors, fonts, and spacing are defined as design tokens in `tailwind.config.js`:

```js
colors: {
  paper: '#F6F5F1',
  ink: '#1E2124',
  muted: '#6B6F76',
  accent: '#0F6466',
  line: '#DEDBD2',
}
```

Change these values to re-theme the entire site without touching component code.

---

## 🧱 Adding/Editing Posts

Since this project uses mockapi.io as its backend:
1. Log into your mockapi.io dashboard
2. Open your project's `posts` resource
3. Add, edit, or delete rows directly — changes reflect immediately (React Query will refetch on next visit or tab focus)

To point the site at a different backend entirely, update `lib/api.ts` and `NEXT_PUBLIC_API_BASE_URL`.

---

## 📦 Deployment

This app can be deployed to any platform that supports Next.js (Vercel, Netlify, etc.):

1. Push your repo to GitHub
2. Import the project into your hosting platform
3. Set the `NEXT_PUBLIC_API_BASE_URL` environment variable in the platform's dashboard
4. Deploy

---

## 🗺 Roadmap Ideas

- [ ] Pagination or infinite scroll for large post counts
- [ ] Markdown/rich text rendering for post bodies
- [ ] Author profile pages
- [ ] Dark mode toggle
- [ ] Comments

---

## 📄 License

Add your license of choice here (MIT, etc.)
