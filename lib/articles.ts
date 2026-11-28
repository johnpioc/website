import { type Dirent, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  body: string;
};

type ArticleFrontMatter = {
  title?: unknown;
  description?: unknown;
  date?: unknown;
};

const dateFormat: Intl.DateTimeFormat = new Intl.DateTimeFormat("en-AU", {
  dateStyle: "long",
  timeZone: "UTC",
});

function parseArticle(filename: string, text: string): Article {
  const slug: string = filename.slice(0, -3);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${filename} must use lowercase words separated by hyphens.`);
  }

  const frontMatter: RegExpExecArray | null = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(text);
  if (!frontMatter || frontMatter.index !== 0) {
    throw new Error(`${filename} must start with YAML front matter.`);
  }

  let metadata: unknown;
  try {
    metadata = parse(frontMatter[1]);
  } catch (error: unknown) {
    throw new Error(`${filename} has invalid YAML front matter.`, { cause: error });
  }

  const { title, description, date }: ArticleFrontMatter =
    typeof metadata === "object" && metadata !== null ? metadata : {};
  if (typeof title !== "string" || !title.trim()) {
    throw new Error(`${filename} must include a title.`);
  }
  if (typeof description !== "string" || !description.trim()) {
    throw new Error(`${filename} must include a description.`);
  }
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`${filename} must include a date in YYYY-MM-DD format.`);
  }
  const timestamp: number = Date.parse(date);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) {
    throw new Error(`${filename} must include a valid publication date.`);
  }

  return {
    slug,
    title: title.trim(),
    description: description.trim(),
    date,
    body: text.slice(frontMatter[0].length),
  };
}

export function readArticles(): Article[] {
  const directory: string = join(process.cwd(), "content", "articles");
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry: Dirent): boolean => entry.isFile() && entry.name.endsWith(".md"))
    .map(({ name }: Dirent): Article => parseArticle(name, readFileSync(join(directory, name), "utf8")))
    .sort((first: Article, second: Article): number => (
      second.date.localeCompare(first.date) || first.slug.localeCompare(second.slug)
    ));
}

export function articlePath(slug: string): string {
  return `/articles/${slug}`;
}

export function formatArticleDate(date: string): string {
  return dateFormat.format(new Date(date));
}
