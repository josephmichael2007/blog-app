# The Marginalia — Next.js Blog App

A blog built with Next.js App Router, server-side rendering, dynamic routing,
Tailwind CSS, React Query, and a mockapi.io backend. Built for the µLearn
web-development project brief.

## What satisfies each requirement

| Brief requirement | Where it lives |
|---|---|
| Next.js latest stable | `package.json` (Next 15, App Router) |
| Fetch posts from mockapi.io | `lib/api.ts` |
| React Query for caching | `components/HomeClient.tsx` |
| SSR on homepage | `app/page.tsx` (`dynamic = 'force-dynamic'`, `cache: 'no-store'`) |
| Dynamic routing | `app/posts/[id]/page.tsx` |
| Tailwind UI | `tailwind.config.js`, `app/globals.css`, all components |
| Search functionality | `components/SearchBar.tsx` + filter logic in `HomeClient.tsx` |
| SEO | per-page `generateMetadata`, `app/sitemap.ts`, `app/robots.ts` |
| Accessibility | skip link, labeled search input, visible focus rings, semantic HTML, reduced-motion support |

---

## 1. Install prerequisites on your Mac

Open **Terminal** and check if you already have Node.js:

```bash
node -v
```

If that fails or shows a version under 18, install Node via [nvm](https://github.com/nvm-sh/nvm) (recommended over the installer):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Close and reopen Terminal, then:

```bash
nvm install --lts
nvm use --lts
node -v   # should print v20.x or v22.x
```

Install VS Code from [code.visualstudio.com](https://code.visualstudio.com) if you don't have it, and add these extensions (Extensions panel, ⌘⇧X):
- **ESLint**
- **Tailwind CSS IntelliSense**
- **Prettier**

---

## 2. Get the project into VS Code

Unzip the project folder I gave you, then in Terminal:

```bash
cd path/to/blog-app
code .
```

That last command opens the folder in VS Code. In VS Code, open the integrated terminal with **Ctrl+`** (backtick) so you can run commands without leaving the editor.

---

## 3. Install dependencies

In the VS Code terminal:

```bash
npm install
```

This reads `package.json` and downloads Next.js, React, Tailwind, and React Query into `node_modules`.

---

## 4. Your mockapi.io connection is already wired up

`.env.local` already contains your endpoint:

```
NEXT_PUBLIC_API_URL=https://6a4a1aaaedfa6a2b5fd78eb5.mockapi.io
```

`lib/api.ts` reads this and calls `${API_URL}/posts`. **Important:** your `posts` resource in mockapi currently only has the auto-generated `id` field (you can see this in your dashboard screenshot — 100 rows, no other columns defined). To make the blog look real, go to mockapi.io → your project → click the `posts` resource → **Edit schema**, and add fields like:

- `title` → Faker type "Lorem" → "Sentence"
- `body` → Faker type "Lorem" → "Paragraphs"
- `author` → Faker type "Name" → "Name"
- `createdAt` → Faker type "Date" → "Recent"
- `image` → Faker type "Image" → any option

Then click **Generate all** (visible in your screenshot) to regenerate the 100 rows with real-looking data. The app already handles missing fields gracefully via `lib/types.ts`, so it won't crash either way — but it'll look much better with real fields.

---

## 5. Run it locally

```bash
npm run dev
```

Open **http://localhost:3000** in your browser. Every reload re-fetches from mockapi.io server-side — that's your SSR requirement. Click any post to see the dynamic route (`/posts/[id]`) in action. Try the search bar to filter posts client-side.

---

## 6. How the pieces fit together (for the README/demo you'll submit)

- **`app/page.tsx`** runs on the server for every request, calls `getPosts()`, and hands the result to `HomeClient` as `initialPosts`. That's your SSR.
- **`HomeClient.tsx`** is a Client Component. It seeds React Query's cache with `initialPosts` (`initialData`) so there's zero loading flicker, then owns the search-filtering logic with `useState` + `useMemo`.
- **`app/posts/[id]/page.tsx`** is a dynamic segment — `[id]` in the folder name becomes `params.id` in code, and it calls `getPost(id)` server-side, including `generateMetadata` so each post gets its own `<title>` and description for SEO.
- **`not-found.tsx`** renders automatically if `getPost` throws (bad ID), via Next's `notFound()`.

---

## 7. Deploying (for your "Deployed Blog App link" submission requirement)

The easiest path is **Vercel** (made by the Next.js team, free tier is enough):

1. Push this project to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial blog app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **New Project**, and import the repo.
3. In the project's **Environment Variables** settings, add:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://6a4a1aaaedfa6a2b5fd78eb5.mockapi.io`
4. Deploy. Vercel gives you a live URL — that's your submission link.

---

## 8. Submission checklist (from your µLearn brief)

- [ ] Deployed Blog App link (Vercel URL)
- [ ] Key screenshots (homepage, a post page, search in action)
- [ ] GitHub repo with this code + this README
- [ ] Post in `#web-development` with hashtag `#cl-web-projectblog`
