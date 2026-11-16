import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadershipDetailPage } from "@/components/LeadershipDetailPage";
import { getPublishedLeadershipEntry } from "@/lib/content";

export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const entry=await getPublishedLeadershipEntry(slug);return entry?{title:`${entry.displayName} · যুব নেতৃবৃন্দের সম্মাননা তালিকা`,description:entry.roleTitle}:{};}
export default async function LeadershipPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const entry=await getPublishedLeadershipEntry(slug);if(!entry)notFound();return <LeadershipDetailPage entry={entry} language="bn"/>;}
