export function getSiteUrl(): URL {
  const vercelUrl = process.env.VERCEL_URL;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
    || (vercelUrl ? `https://${vercelUrl}` : "https://sherpur-rcy.vercel.app");
  return new URL(siteUrl);
}
