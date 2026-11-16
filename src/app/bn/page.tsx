import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { getHomeContent } from "@/lib/content";

export const metadata: Metadata = { title: "শেরপুর যুব রেড ক্রিসেন্ট", description: "শেরপুর যুব রেড ক্রিসেন্টের মানবিক কাজের নির্বাচিত আর্কাইভ।" };
export default async function BanglaPage() { return <HomePage content={await getHomeContent("bn")} language="bn" />; }
