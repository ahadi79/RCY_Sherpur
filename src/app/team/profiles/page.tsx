import { ProfileArchivePage } from "@/components/ProfileArchivePage";
import { getPublishedPeople } from "@/lib/content";
export default async function ProfilesPage(){return <ProfileArchivePage language="en" profiles={await getPublishedPeople()}/>}
