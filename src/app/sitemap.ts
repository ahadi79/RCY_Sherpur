import type { MetadataRoute } from "next";
import { getPublishedLeadershipEntries, getPublishedPeople } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl().origin;
  const paths = ["/","/about","/work","/work/eid-projects","/gallery","/team","/team/committee","/team/leadership-history","/team/senior-rcys","/team/profiles","/resources/notices","/resources/governance","/contact","/bn","/bn/about","/bn/work","/bn/work/eid-projects","/bn/gallery","/bn/team","/bn/team/committee","/bn/team/leadership-history","/bn/team/senior-rcys","/bn/team/profiles","/bn/resources/notices","/bn/resources/governance","/bn/contact"];
  const [entries, people] = await Promise.all([
    getPublishedLeadershipEntries(),
    getPublishedPeople(),
  ]);
  for (const entry of entries) {
    const slug = String(entry.slug || "");
    if (slug) paths.push(`/team/leadership/${slug}`, `/bn/team/leadership/${slug}`);
  }
  for (const person of people) {
    const slug = encodeURIComponent(person.slug);
    paths.push(`/team/profiles/${slug}`, `/bn/team/profiles/${slug}`);
  }
  return [...new Set(paths)].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: path === "/" ? "monthly" as const : "yearly" as const,
    priority: path === "/" ? 1 : 0.6,
  }));
}
