import type { HomeContent } from "@/types/content";
import type { ContentPageData } from "@/components/ContentPage";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

type TinaHomeQuery = { homeConnection?: { edges?: Array<{ node?: { language?: string; eyebrow?: string; title?: string; summary?: string; archiveTitle?: string; archiveIntro?: string; aboutTitle?: string; aboutText?: string; aboutImage?:string; aboutImageAlt?:string; aboutImageCaption?:string; contactTitle?: string; contactText?: string; photos?: Array<{ index?: string; title?: string; detail?: string; image?: string; alt?: string; kind?: string }> } }> } };

const fallback: Record<"en" | "bn", HomeContent> = {
  en: {
    language: "en", eyebrow: "Sherpur · Bogura · Bangladesh", title: "Humanity begins\nwith showing up.", summary: "A local youth volunteer team under Bangladesh Red Crescent Society, Bogura Branch. A record of people, preparation, and service in Sherpur.", archiveTitle: "A record made by showing up.", archiveIntro: "A first look at the people, preparation, and shared work documented in the supplied archive.", aboutTitle: "Young people, connected by service.", aboutText: "Sherpur Red Crescent Youth is an Upazila-level youth volunteer team under Bangladesh Red Crescent Society, Bogura Branch. This site brings together the team's identity and photographs from its published archive.", contactTitle: "Keep the record current.", contactText: "Official contact details and current volunteer information were not confirmed in the supplied materials. Add them here after review by the team.", photos: [
      { index: "A", title: "A team in the field", detail: "A volunteer team, seen together.", image: "/assets/volunteer-circle.jpg", alt: "Young volunteers gathered in a circle during a group activity.", kind: "lead" },
      { index: "B", title: "Preparing for Eid", detail: "An Eid project documented in the source archive.", image: "/assets/eid-preparation.jpg", alt: "Volunteers working together around a table to prepare Eid packages.", kind: "standard" },
      { index: "C", title: "Learning side by side", detail: "Volunteer learning, pictured in the supplied archive.", image: "/assets/first-aid-session.jpg", alt: "A Red Crescent volunteer taking part in a learning session.", kind: "offset" },
      { index: "D", title: "Volunteers, together", detail: "A team gathering from the source-site archive.", image: "/assets/team-gathering.jpg", alt: "A group of Red Crescent Youth volunteers gathered together.", kind: "wide" }
    ]
  },
  bn: {
    language: "bn", eyebrow: "শেরপুর · বগুড়া · বাংলাদেশ", title: "মানবতার শুরু\nপাশে এসে দাঁড়ানোয়।", summary: "বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি, বগুড়া শাখার অধীনে শেরপুরের একটি স্থানীয় যুব স্বেচ্ছাসেবক দল। মানুষ, প্রস্তুতি ও সেবার নির্বাচিত দলিল।", archiveTitle: "একসাথে কাজের দলিল।", archiveIntro: "সরবরাহ করা আর্কাইভে থাকা মানুষ, প্রস্তুতি ও সম্মিলিত কাজের কিছু দৃশ্য।", aboutTitle: "সেবার বন্ধনে তরুণেরা।", aboutText: "শেরপুর যুব রেড ক্রিসেন্ট বাংলাদেশ রেড ক্রিসেন্ট সোসাইটি, বগুড়া শাখার অধীনে উপজেলা পর্যায়ের একটি যুব স্বেচ্ছাসেবক দল। এই সাইটে দলের পরিচয় ও প্রকাশিত আর্কাইভের ছবি একত্র করা হয়েছে।", contactTitle: "তথ্য হালনাগাদ রাখুন।", contactText: "সরবরাহ করা উপকরণে আনুষ্ঠানিক যোগাযোগের তথ্য ও বর্তমান স্বেচ্ছাসেবকদের তথ্য নিশ্চিত করা যায়নি। দলের পর্যালোচনার পর এখানে যুক্ত করুন।", photos: [
      { index: "A", title: "কর্মক্ষেত্রে একটি দল", detail: "একসাথে স্বেচ্ছাসেবক দল।", image: "/assets/volunteer-circle.jpg", alt: "দলীয় কার্যক্রমে তরুণ স্বেচ্ছাসেবকেরা বৃত্তাকারে বসেছেন।", kind: "lead" },
      { index: "B", title: "ঈদের প্রস্তুতি", detail: "মূল আর্কাইভে থাকা একটি ঈদ প্রকল্প।", image: "/assets/eid-preparation.jpg", alt: "ঈদের প্যাকেট প্রস্তুত করতে স্বেচ্ছাসেবকেরা একসাথে কাজ করছেন।", kind: "standard" },
      { index: "C", title: "পাশাপাশি শেখা", detail: "সরবরাহ করা আর্কাইভে স্বেচ্ছাসেবকদের শেখার দৃশ্য।", image: "/assets/first-aid-session.jpg", alt: "একজন রেড ক্রিসেন্ট স্বেচ্ছাসেবক শেখার কার্যক্রমে অংশ নিচ্ছেন।", kind: "offset" },
      { index: "D", title: "একসাথে স্বেচ্ছাসেবকেরা", detail: "মূল ওয়েবসাইটের আর্কাইভ থেকে একটি দলীয় ছবি।", image: "/assets/team-gathering.jpg", alt: "রেড ক্রিসেন্ট যুব স্বেচ্ছাসেবকদের একটি দল একসাথে জড়ো হয়েছে।", kind: "wide" }
    ]
  }
};

const query = `query HomePages { homeConnection(first: 10) { edges { node { language eyebrow title summary archiveTitle archiveIntro aboutTitle aboutText aboutImage aboutImageAlt aboutImageCaption contactTitle contactText photos { index title detail image alt kind } } } } }`;

function getTinaEndpoint(): string | undefined {
  const clientId = process.env.NEXT_PUBLIC_TINA_CLIENT_ID;
  if (!clientId || process.env.NODE_ENV === "development") return undefined;
  const branch = process.env.GITHUB_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
  return `https://content.tinajs.io/${encodeURIComponent(clientId)}/github/${encodeURIComponent(branch)}`;
}

async function fetchTina<T>(query: string): Promise<T | undefined> {
  const endpoint = getTinaEndpoint();
  if (!endpoint) return undefined;
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.TINA_TOKEN ? { Authorization: `Bearer ${process.env.TINA_TOKEN}` } : {}),
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 60 },
    });
    if (!response.ok) throw new Error(`Tina Cloud returned HTTP ${response.status}`);
    const payload = await response.json() as { data?: T; errors?: Array<{ message?: string }> };
    if (payload.errors?.length) {
      throw new Error(payload.errors.map((error) => error.message || "Unknown GraphQL error").join("; "));
    }
    return payload.data;
  } catch (error) {
    console.error("Tina Cloud content request failed; using checked-in content instead.", error);
    return undefined;
  }
}

export async function getHomeContent(language: "en" | "bn"): Promise<HomeContent> {
  const payload = await fetchTina<TinaHomeQuery>(query);
  const node = payload?.homeConnection?.edges?.map((edge) => edge.node).find((entry) => entry?.language === language);
  if (node?.title) return { ...fallback[language], ...node, language, photos: node.photos?.map((photo, i) => ({ ...fallback[language].photos[i % fallback[language].photos.length], ...photo, kind: (photo.kind || "standard") as HomeContent["photos"][number]["kind"] })) || fallback[language].photos };
  const filename=language==="en"?"index.json":"bn.json";
  try{const raw=await readFile(path.join(process.cwd(),"content","home",filename),"utf8");const node=JSON.parse(raw) as Partial<HomeContent>;if(node.title)return{...fallback[language],...node,language,photos:node.photos?node.photos.map((photo,i)=>({...fallback[language].photos[i%fallback[language].photos.length],...photo})):fallback[language].photos};}catch{/* Use the checked-in fallback if the local content file is missing. */}
  return fallback[language];
}

async function getApprovedCollection(connection:string,fields:string):Promise<Array<Record<string,unknown>>>{
  const query=`query ApprovedRecords { ${connection}(first: 250) { edges { node { ${fields} } } } }`;
  const data=await fetchTina<Record<string,{edges?:Array<{node?:Record<string,unknown>}>}>>(query);
  const result=data?.[connection];
  if(result){const rows=(result.edges||[]).map(edge=>edge.node).filter((node):node is Record<string,unknown>=>Boolean(node));return rows.filter(node=>node.approved===true&&node.reviewStatus==="Published");}
  if(data)console.warn(`Tina Cloud query did not return the ${connection} collection; using checked-in content instead.`);
  const local=await readLocalCollection(connection);
  return process.env.NODE_ENV==="development"?local:local.filter(node=>node.approved===true&&node.reviewStatus==="Published");
}

const collectionFolders:Record<string,string>={pageConnection:"pages",activityConnection:"activities",galleryItemConnection:"gallery",leadershipEntryConnection:"leadership",personConnection:"people",roleAssignmentConnection:"role-assignments",departmentConnection:"departments",externalLinkConnection:"external-links",noticeConnection:"notices",governanceDocumentConnection:"governance",siteSettingsConnection:"settings"};
function parseFrontmatter(source:string):Record<string,unknown>{const start=source.indexOf("---");if(start!==0)return{};const end=source.indexOf("---",3);if(end<0)return{};const result:Record<string,unknown>={};for(const line of source.slice(3,end).split(/\r?\n/)){const m=line.match(/^([A-Za-z][\w]*):\s*(.*)$/);if(!m)continue;const [,key,raw]=m;const value=raw.trim();if(value==="true"||value==="false")result[key]=value==="true";else if(value!==""&&/^\d+(\.\d+)?$/.test(value))result[key]=Number(value);else if(value.startsWith('"')&&value.endsWith('"')){try{result[key]=JSON.parse(value);}catch{result[key]=value.slice(1,-1);}}else result[key]=value;}return result;}
async function readLocalCollection(connection:string):Promise<Array<Record<string,unknown>>>{const folder=collectionFolders[connection];if(!folder)return[];const dir=path.join(process.cwd(),"content",folder);try{const names=await readdir(dir);const rows:Array<Record<string,unknown>>=[];for(const name of names){const ext=path.extname(name).toLowerCase();if(ext!==".json"&&ext!==".md")continue;try{const source=await readFile(path.join(dir,name),"utf8");const value=ext===".json"?JSON.parse(source):parseFrontmatter(source);if(value&&typeof value==="object")rows.push(value as Record<string,unknown>);}catch{/* Skip malformed/unreadable editorial records. */}}return rows;}catch{return[]}}
function pageFromRecord(node:Record<string,unknown>):ContentPageData{return{title:String(node.title||""),eyebrow:String(node.eyebrow||""),intro:String(node.intro||""),...(node.body?{blocks:[{text:String(node.body)}]}:{}),heroImage:node.heroImage?String(node.heroImage):undefined,heroImageAlt:node.heroImageAlt?String(node.heroImageAlt):undefined,seoTitle:node.seoTitle?String(node.seoTitle):undefined,seoDescription:node.seoDescription?String(node.seoDescription):undefined,status:node.status?String(node.status):undefined,sections:Array.isArray(node.sections)?node.sections.flatMap((raw)=>{if(!raw||typeof raw!=="object")return[];const s=raw as Record<string,unknown>;return[{heading:s.heading?String(s.heading):undefined,body:s.body?String(s.body):"",image:s.image?String(s.image):undefined,imageAlt:s.imageAlt?String(s.imageAlt):undefined,caption:s.caption?String(s.caption):undefined}]}):undefined,records:Array.isArray(node.records)?node.records.flatMap((raw)=>{if(!raw||typeof raw!=="object")return[];const r=raw as Record<string,unknown>;return[{label:String(r.label||""),detail:String(r.detail||""),status:r.status?String(r.status):undefined,href:r.href?String(r.href):undefined,slug:r.slug?String(r.slug):undefined}]}):undefined,photos:Array.isArray(node.photos)?node.photos.flatMap((raw,i)=>{if(!raw||typeof raw!=="object")return[];const p=raw as Record<string,unknown>;return[{index:String(p.index||i+1),image:String(p.image||""),alt:String(p.alt||""),caption:String(p.caption||""),draft:false}]}):undefined,links:Array.isArray(node.links)?node.links.flatMap(raw=>{if(!raw||typeof raw!=="object")return[];const l=raw as Record<string,unknown>;return[{label:String(l.label||""),href:String(l.href||"")}] }):undefined};}
const pageFields="title slug language eyebrow intro body heroImage heroImageAlt seoTitle seoDescription status sections { heading body image imageAlt caption } records { slug label detail status href } photos { index image alt caption } links { label href } approved reviewStatus";
export async function getCmsPageBySlug(slug:string,language:"en"|"bn"):Promise<ContentPageData|undefined>{const rows=await getApprovedCollection("pageConnection",pageFields);const node=rows.find(row=>row.slug===slug&&row.language===language);return node?pageFromRecord(node):undefined;}
export async function getCmsPage<T extends ContentPageData>(slug:string,language:"en"|"bn",fallback:T):Promise<T>{const rows=await getApprovedCollection("pageConnection",pageFields);const node=rows.find(row=>row.slug===slug&&row.language===language);if(!node)return fallback;const page=pageFromRecord(node);return{...fallback,...page,blocks:page.blocks??fallback.blocks,sections:page.sections??fallback.sections,records:page.records??fallback.records,photos:page.photos??fallback.photos,links:page.links??fallback.links,status:page.status??fallback.status,heroImage:page.heroImage??fallback.heroImage,heroImageAlt:page.heroImageAlt??fallback.heroImageAlt,seoTitle:page.seoTitle??fallback.seoTitle,seoDescription:page.seoDescription??fallback.seoDescription} as T;}
export async function getPublishedActivities(){return getApprovedCollection("activityConnection","title slug year category summary approved reviewStatus");}
export async function getPublishedGallery(){return(await getApprovedCollection("galleryItemConnection","image alt caption date consentApproved approved reviewStatus")).filter(record=>record.consentApproved===true);}
export async function getPublishedNotices(){return getApprovedCollection("noticeConnection","title reference date summary file approved reviewStatus");}
export async function getPublishedGovernance(){return(await getApprovedCollection("governanceDocumentConnection","title documentType version file publicReleaseApproved approved reviewStatus")).filter(record=>record.publicReleaseApproved===true);}
export async function getPublishedDepartments(){return getApprovedCollection("departmentConnection","name abbreviation description sortOrder active approved reviewStatus");}
export async function getPublishedRoles(){return getApprovedCollection("roleAssignmentConnection","term roleTitle person department startDate endDate approvalReference approved reviewStatus");}
export async function getPublishedLeadershipEntries(){return(await getApprovedCollection("leadershipEntryConnection","slug sortOrder displayName roleTitle termStart termEnd currentTerm summary biography portrait nameApproved biographyConsent portraitConsent approved reviewStatus")).filter(row=>row.nameApproved===true||process.env.NODE_ENV==="development").sort((a,b)=>Number(a.sortOrder||0)-Number(b.sortOrder||0));}
export async function getPublishedLeadershipEntry(slug:string){const row=(await getPublishedLeadershipEntries()).find(entry=>entry.slug===slug);if(!row)return undefined;return{slug:String(row.slug),displayName:String(row.displayName||""),roleTitle:String(row.roleTitle||""),termStart:String(row.termStart||""),termEnd:String(row.termEnd||""),currentTerm:row.currentTerm===true,summary:row.biographyConsent===true?String(row.summary||""):"",biography:row.biographyConsent===true?String(row.biography||""):"",portrait:row.portraitConsent===true?String(row.portrait||""):""};}
export async function getPublishedPerson(slug:string){const rows=await getApprovedCollection("personConnection","slug displayName role status termStart termEnd biography portrait biographyConsent portraitConsent approved reviewStatus");const person=rows.find(row=>row.slug===slug&&row.biographyConsent===true);if(!person)return undefined;return{displayName:String(person.displayName||""),role:String(person.role||""),biography:String(person.biography||""),portrait:person.portraitConsent===true?String(person.portrait||""):""};}
export async function getPublishedPeople(){
  const rows=await getApprovedCollection("personConnection","slug displayName role status termStart termEnd biography portrait biographyConsent portraitConsent approved reviewStatus");
  return rows.flatMap(row=>row.slug&&row.biographyConsent===true?[{slug:String(row.slug),displayName:String(row.displayName||""),role:String(row.role||""),biography:String(row.biography||""),portrait:row.portraitConsent===true?String(row.portrait||""):""}]:[]).sort((a,b)=>a.displayName.localeCompare(b.displayName));
}
export async function getVerifiedExternalLinks(){const rows=await getApprovedCollection("externalLinkConnection","label url destinationType lastChecked approved reviewStatus");return rows.flatMap(row=>{const url=String(row.url||"");return /^(https:\/\/|mailto:|tel:)/i.test(url)?[{label:String(row.label||"Contact"),href:url,detail:row.lastChecked?`Verified ${String(row.lastChecked).slice(0,10)}`:"Verified public contact channel"}]:[];});}
