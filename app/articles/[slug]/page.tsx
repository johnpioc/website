import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache, type JSX, type PropsWithChildren } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { type Article, articlePath, formatArticleDate, readArticles } from "@/lib/articles";
import { absoluteUrl, siteName } from "@/lib/site";

type ArticlePageProps = PageProps<"/articles/[slug]">;
type ArticleParams = Awaited<ArticlePageProps["params"]>;

type BlogPosting = {
  "@context": "https://schema.org";
  "@type": "BlogPosting";
  headline: string;
  description: string;
  datePublished: string;
  author: { "@type": "Person"; name: string; url: string | undefined };
  mainEntityOfPage: string | undefined;
};

export const dynamicParams: boolean = false;

export function generateStaticParams(): ArticleParams[] {
  return readArticles().map(({ slug }: Article): ArticleParams => ({ slug }));
}

const getArticle: (slug: string) => Article = cache((slug: string): Article => {
  const article: Article | undefined = readArticles().find((entry: Article): boolean => entry.slug === slug);
  if (!article) notFound();
  return article;
});

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug }: ArticleParams = await params;
  const { title, description, date }: Article = getArticle(slug);
  const canonical: string | undefined = absoluteUrl(articlePath(slug));
  const authorUrl: string | undefined = absoluteUrl("/");

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "article",
      siteName,
      locale: "en_AU",
      title,
      description,
      publishedTime: date,
      authors: authorUrl ? [authorUrl] : undefined,
      url: canonical,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps): Promise<JSX.Element> {
  const { slug }: ArticleParams = await params;
  const { title, description, date, body }: Article = getArticle(slug);
  const canonical: string | undefined = absoluteUrl(articlePath(slug));
  const structuredData: BlogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    author: { "@type": "Person", name: siteName, url: absoluteUrl("/") },
    mainEntityOfPage: canonical,
  };

  return (
    <article>
      <header className="mb-7 border-b border-line pb-5.5">
        <h1 className="mb-2.5 text-page-title text-balance">{title}</h1>
        <p>
          <time dateTime={date} className="text-[0.95rem] text-accent">
            {formatArticleDate(date)}
          </time>
        </p>
      </header>
      <div
        className="prose prose-site max-w-none text-reading
          prose-headings:font-normal prose-headings:text-balance
          prose-h2:text-section-title prose-h3:text-2xl/[1.15]
          prose-a:font-normal prose-a:hover:text-ink
          prose-blockquote:border-s-2 prose-blockquote:font-normal prose-blockquote:not-italic
          prose-code:font-normal prose-code:before:content-none prose-code:after:content-none
          prose-pre:rounded-none prose-pre:text-[0.8em] prose-pre:leading-[1.45] prose-table:my-0
          [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-inset [&_:not(pre)>code]:px-1
          [&_.footnotes]:mt-10 [&_.footnotes]:border-t [&_.footnotes]:border-line [&_.footnotes]:pt-4 [&_.footnotes]:text-base"
      >
        <Markdown
          remarkPlugins={[remarkGfm]}
          skipHtml
          components={{
            pre: ({ children }: PropsWithChildren): JSX.Element => (
              <pre tabIndex={0} className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                {children}
              </pre>
            ),
            table: ({ children }: PropsWithChildren): JSX.Element => (
              <div
                role="region"
                aria-label="Article table"
                tabIndex={0}
                className="my-5 overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <table>{children}</table>
              </div>
            ),
          }}
        >
          {body}
        </Markdown>
      </div>
      <footer className="mt-10 border-t border-line pt-4 text-base">
        <Link href="/#articles">All articles</Link>
      </footer>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </article>
  );
}
