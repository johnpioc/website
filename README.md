# John Pioc’s website

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000).

## Writing an article

Create a Markdown file under [content/articles](content/articles) using a lowercase filename with hyphens. For example, `cache-locality.md` becomes `/articles/cache-locality`. Keep the filename stable after publishing so existing links continue to work.

```markdown
---
title: "Cache locality"
description: "How access order changes the cost of reading a matrix."
date: 2026-11-28
---

Start writing here.

## Reading a matrix
```

The title from the front matter is the page heading. Start body sections with `##`. The description appears on the homepage and in page metadata. Markdown supports fenced code blocks, tables and footnotes. For local images, put them in `public/images/` and reference them from Markdown with a path like `/images/cache-layout.png`.

Every `.md` file in the directory is included in the next build. The homepage lists articles by publication date, most recent first.

## Building for production

Set `SITE_URL` in the deployment environment to the site’s public origin before running `npm run build`. For local testing, the variable can also go in `.env.local`. The build uses it for canonical URLs, social metadata URLs and the sitemap. Run `npm start` to serve the production build locally.

Run `npm run lint` and `npm test` to check the project. The tests use Node’s built-in runner with TypeScript support (Node 22.18 or later).
