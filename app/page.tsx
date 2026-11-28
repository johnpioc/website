import type { Metadata } from "next";
import Link from "next/link";
import type { JSX } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { type Article, articlePath, formatArticleDate, readArticles } from "@/lib/articles";
import { absoluteUrl, siteDescription, siteName } from "@/lib/site";

const canonical: string | undefined = absoluteUrl("/");

export const metadata: Metadata = {
  alternates: canonical ? { canonical } : undefined,
  openGraph: {
    type: "website",
    title: siteName,
    description: siteDescription,
    siteName,
    locale: "en_AU",
    url: canonical,
  },
};

export default function Home(): JSX.Element {
  const articles: Article[] = readArticles();

  return (
    <div className="text-dark">
      <p>
        I&apos;m based in Brisbane, Australia and currently studying a bachelor of
        Computer Science / Mathematics at the University of Queensland (UQ).
        My coursework heavily focuses on high-performance computing (HPC) and
        machine learning, and I&apos;m particularly interested in how we can use
        HPC techniques to speed up inference and training times inside machine
        learning models, such as Transformers! I also currently work as a
        Software Engineer Intern at Atlassian and serve as President for the UQ
        Computing Society.
      </p>
      <nav aria-label="Social profiles" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
        <a href="https://au.linkedin.com/in/john-pioc" className="inline-flex items-center gap-2">
          <FaLinkedin aria-hidden="true" focusable="false" className="size-4 shrink-0" />
          LinkedIn
        </a>
        <a href="https://github.com/johnpioc" className="inline-flex items-center gap-2">
          <FaGithub aria-hidden="true" focusable="false" className="size-4 shrink-0" />
          GitHub
        </a>
      </nav>

      <section
        id="articles"
        aria-labelledby="articles-title"
        className="mt-[clamp(2.75rem,6vw,4.5rem)] scroll-mt-6 pt-5.5"
      >
        <h2 id="articles-title" className="mb-4 text-section-title text-balance">Articles</h2>
        {articles.length ? (
          <ul role="list" className="mt-6.5 space-y-6.5">
            {articles.map(({ slug, title, description, date }: Article): JSX.Element => (
              <li key={slug}>
                <h3 className="mb-1 text-2xl/[1.15] text-balance">
                  <Link href={articlePath(slug)}>{title}</Link>
                </h3>
                <time dateTime={date} className="text-[0.95rem] text-accent">
                  {formatArticleDate(date)}
                </time>
                <p className="mt-1">{description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>I’ll post my first article here.</p>
        )}
      </section>
    </div>
  );
}
