import Link from "next/link";
import type { JSX } from "react";

export default function NotFound(): JSX.Element {
  return (
    <>
      <h1 className="mb-5 text-page-title text-balance">Page not found</h1>
      <p><Link href="/">Back to the homepage</Link></p>
    </>
  );
}
