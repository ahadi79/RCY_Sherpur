import { notFound } from "next/navigation";
import { ProfileArchivePage } from "@/components/ProfileArchivePage";
import { getPublishedPeople, getPublishedPerson } from "@/lib/content";
export const dynamicParams = true;
export async function generateStaticParams(){return(await getPublishedPeople()).map(profile=>({id:profile.slug}));}
export default async function ProfilePage({params}:{params:Promise<{id:string}>}){const {id}=await params;const profile=await getPublishedPerson(id);if(!profile)notFound();return <ProfileArchivePage language="bn" id={id} profile={profile}/>;}
