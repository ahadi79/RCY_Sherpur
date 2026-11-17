import { HomePage } from "@/components/HomePage";
import { getHomeContent } from "@/lib/content";

export default async function Page() { return <HomePage content={await getHomeContent("en")} language="en" />; }
