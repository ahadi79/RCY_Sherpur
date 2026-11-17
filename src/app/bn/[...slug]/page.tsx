import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/ContentPage";
import { banglaPages } from "@/lib/pages";
import { getCmsPage, getCmsPageBySlug, getPublishedActivities, getPublishedGallery, getPublishedGovernance, getPublishedNotices, getPublishedDepartments, getPublishedRoles, getPublishedLeadershipEntries, getVerifiedExternalLinks } from "@/lib/content";

const routes:Record<string,string>={about:"about",work:"work","work/eid-projects":"projects",gallery:"gallery",team:"team","team/committee":"committee","team/leadership-history":"leadership","team/senior-rcys":"seniors","resources/notices":"notices","resources/governance":"governance",contact:"contact"};
export function generateStaticParams(){return Object.keys(routes).map(slug=>({slug:slug.split("/")}));}
export async function generateMetadata({params}:{params:Promise<{slug:string[]}>}):Promise<Metadata>{const {slug}=await params;const path=slug.join("/");const page=await getCmsPageBySlug(path,"bn");if(page)return{title:page.seoTitle||page.title,description:page.seoDescription||page.intro};const key=routes[path];return key?{title:banglaPages[key].title,description:banglaPages[key].intro}:{};}

export default async function BanglaRoutedPage({params}:{params:Promise<{slug:string[]}>}){
  const {slug}=await params;const path=slug.join("/");const key=routes[path];
  if(!key){const page=await getCmsPageBySlug(path,"bn");if(!page)notFound();return <ContentPage data={page} language="bn"/>;}
  let data=await getCmsPage(path,"bn",banglaPages[key]);
  if(key==="projects"){const rows=await getPublishedActivities();if(rows.length)data={...data,records:rows.map(row=>({label:String(row.title||"Activity"),detail:String(row.summary||`${row.year||""} · ${row.category||""}`),status:"অনুমোদিত · প্রকাশিত"}))};}
  if(key==="gallery"){const rows=await getPublishedGallery();if(rows.length)data={...data,photos:rows.map((row,i)=>({index:String(i+1).padStart(2,"0"),image:String(row.image||""),alt:String(row.alt||""),caption:String(row.caption||""),draft:false}))};}
  if(key==="notices"){const rows=await getPublishedNotices();if(rows.length)data={...data,records:rows.map(row=>({label:String(row.title||"নোটিশ"),detail:String(row.summary||row.reference||""),status:"অনুমোদিত · প্রকাশিত"}))};}
  if(key==="governance"){const rows=await getPublishedGovernance();if(rows.length)data={...data,records:rows.map(row=>({label:String(row.title||"নথি"),detail:[row.documentType,row.version].filter(Boolean).join(" · "),status:"প্রকাশের অনুমতি অনুমোদিত"}))};}
  if(key==="committee"){const [departments,roles]=await Promise.all([getPublishedDepartments(),getPublishedRoles()]);const published=[...roles,...departments.filter(row=>row.active===true)];if(published.length)data={...data,records:published.map(row=>({label:String(row.roleTitle||row.name||row.abbreviation||"দলীয় তথ্য"),detail:String(row.description||[row.term,row.department].filter(Boolean).join(" · ")),status:"অনুমোদিত · প্রকাশিত"}))};}
  if(key==="leadership"){const rows=await getPublishedLeadershipEntries();if(rows.length){const publishedSlugs=new Set(rows.map(row=>String(row.slug||"")));data={...data,records:[...rows.map(row=>({slug:String(row.slug||""),label:`${String(row.roleTitle||"")} · ${String(row.displayName||"")}`,detail:[row.termStart,row.termEnd].filter(Boolean).join(" – ")+(row.biographyConsent===true&&row.summary?` · ${String(row.summary)}`:""),href:`/team/leadership/${String(row.slug)}`,status:"যাচাইকৃত · প্রকাশিত"})),...(data.records||[]).filter(record=>!record.slug||!publishedSlugs.has(record.slug))]};}}
  if(key==="contact"){const rows=await getVerifiedExternalLinks();if(rows.length)data={...data,records:rows.map(row=>({label:row.label,detail:row.detail,href:row.href,status:"যাচাইকৃত · অনুমোদিত"}))};}
  return <ContentPage data={data} language="bn"/>;
}
