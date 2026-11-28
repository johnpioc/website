import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { readArticles, type Article } from "../lib/articles.ts";

type ArticleDirectory = {
  directory: string;
  read: () => Article[];
};

async function articleDirectory(t: TestContext): Promise<ArticleDirectory> {
  const root: string = await mkdtemp(join(tmpdir(), "john-pioc-articles-"));
  t.after((): Promise<void> => rm(root, { recursive: true, force: true }));
  const directory: string = join(root, "content", "articles");
  await mkdir(directory, { recursive: true });

  function read(): Article[] {
    const previousDirectory: string = process.cwd();
    process.chdir(root);
    try {
      return readArticles();
    } finally {
      process.chdir(previousDirectory);
    }
  }

  return { directory, read };
}

test("reads Markdown articles newest first and uses filenames as slugs", async (t: TestContext): Promise<void> => {
  const { directory, read }: ArticleDirectory = await articleDirectory(t);
  await Promise.all([
    writeFile(join(directory, "cache-locality.md"), `---
title: Cache locality
description: A short guide to memory access.
date: 2026-11-28
---

## Reading a matrix

Access order matters.
`),
    writeFile(join(directory, "a-first-note.md"), `---
title: A first note
description: An older article.
date: "2026-11-01"
---

An older body.
`),
    writeFile(join(directory, "README.txt"), "Authoring notes"),
  ]);

  const articles: Article[] = read();
  assert.deepEqual(articles.map(({ slug }: Article): string => slug), ["cache-locality", "a-first-note"]);
  assert.equal(articles[0].title, "Cache locality");
  assert.equal(articles[0].description, "A short guide to memory access.");
  assert.equal(articles[0].date, "2026-11-28");
  assert.match(articles[0].body.trim(), /^## Reading a matrix\n\nAccess order matters\.$/);
});

test("returns an empty article list before the first post", async (t: TestContext): Promise<void> => {
  const { read }: ArticleDirectory = await articleDirectory(t);
  assert.deepEqual(read(), []);
});

test("reports the filename when a publication date is invalid", async (t: TestContext): Promise<void> => {
  const { directory, read }: ArticleDirectory = await articleDirectory(t);
  await writeFile(join(directory, "invalid-date.md"), `---
title: Invalid date
description: An invalid fixture.
date: 2026-02-30
---

An article body.
`);

  assert.throws(read, /invalid-date\.md.*date/i);
});
