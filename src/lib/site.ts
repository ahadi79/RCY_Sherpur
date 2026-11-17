export function getSiteUrl(): URL {
  const vercelUrl = process.env.VERCEL_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    || (process.env.VERCEL_ENV === "preview" && vercelUrl
      ? `https://${vercelUrl}`
      : "https://rcysherpur.orgs.bd");
  return new URL(siteUrl);
}
