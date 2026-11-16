import { notFound } from "next/navigation";
import { ProfileArchivePage } from "@/components/ProfileArchivePage";
import { getPublishedPerson } from "@/lib/content";
const ids=["UYE102101","UYE102102","UYE102103","UYE102104","UYE102105","UYE102106","UYE102107","UYE102108","UYE102109","UYE102110","UYE102111","UYE102112","UYE102113","UYE102115","UYE302501","UYE302502","UYE302503","UYE302504","UYE302505","UYE302506","UYE302507"];
export function generateStaticParams(){return ids.map(id=>({id}))}
export default async function ProfilePage({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!ids.includes(id))notFound();return <ProfileArchivePage language="bn" id={id} profile={await getPublishedPerson(id)}/>}
