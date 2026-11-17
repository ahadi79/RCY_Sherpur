import { ProfileArchivePage } from "@/components/ProfileArchivePage";
import { getPublishedPeople } from "@/lib/content";
export default async function ProfilesPage(){return <ProfileArchivePage language="bn" profiles={await getPublishedPeople()}/>}
