export const siteName: string = "John Pioc";
export const siteDescription: string =
  "John Pioc’s personal site and articles on high-performance computing and AI.";

function readSiteUrl(): URL | undefined {
  const value: string | undefined = process.env.SITE_URL?.trim();
  if (!value) return undefined;

  let url: URL;
  try {
    url = new URL(value);
  } catch (error: unknown) {
    throw new Error("SITE_URL must be an absolute HTTP or HTTPS origin.", { cause: error });
  }
  if (!["http:", "https:"].includes(url.protocol) || url.href !== `${url.origin}/`) {
    throw new Error("SITE_URL must be an absolute HTTP or HTTPS origin, without a path.");
  }

  return url;
}

export const siteUrl: URL | undefined = readSiteUrl();

export function absoluteUrl(path: string): string | undefined {
  return siteUrl ? new URL(path, siteUrl).href : undefined;
}
