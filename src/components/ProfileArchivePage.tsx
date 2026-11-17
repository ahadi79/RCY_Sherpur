import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const ids = [
  "UYE102101", "UYE102102", "UYE102103", "UYE102104", "UYE102105", "UYE102106",
  "UYE102107", "UYE102108", "UYE102109", "UYE102110", "UYE102111", "UYE102112",
  "UYE102113", "UYE102115", "UYE302501", "UYE302502", "UYE302503", "UYE302504",
  "UYE302505", "UYE302506", "UYE302507",
];

type Profile = { displayName: string; role: string; biography: string; portrait: string };

export function ProfileArchivePage({
  language = "en",
  id,
  profile,
}: {
  language?: "en" | "bn";
  id?: string;
  profile?: Profile;
}) {
  const bn = language === "bn";
  const title = profile?.displayName || (id
    ? (bn ? "আর্কাইভ প্রোফাইল" : "Archived profile")
    : (bn ? "স্বেচ্ছাসেবক প্রোফাইল" : "Volunteer profiles"));
  const intro = profile
    ? profile.role
    : id
      ? (bn
        ? `মূল সাইটে ${id} নামে একটি প্রোফাইল ছিল। ব্যক্তিগত তথ্য, ভূমিকা, ছবি ও জীবনী প্রকাশের আগে সংশ্লিষ্ট ব্যক্তির সম্মতি এবং অনুমোদিত যাচাই প্রয়োজন।`
        : `The published site contains a profile record ${id}. Personal details, role, portrait, and biography require the person's consent and an authorized review before republication.`)
      : (bn
        ? "Phase 1C অডিটে ২১টি ব্যক্তিগত প্রোফাইল পৃষ্ঠা চিহ্নিত হয়েছে। সেগুলো নাম, ভূমিকা, তারিখ, ছবি ব্যবহারের অনুমতি এবং জীবনী সম্মতি যাচাই না হওয়া পর্যন্ত আটকে রাখা হয়েছে।"
        : "The Phase 1C audit identified 21 individual profile pages. They remain held until names, roles, dates, portrait permissions, and biography consent are confirmed.");

  return (
    <>
      <SiteHeader language={language} />
      <main id="main" className="content-page">
        <div className="content-page-head">
          <span className="section-kicker">{bn ? "আমাদের দল · প্রোফাইল আর্কাইভ" : "OUR TEAM · PROFILE ARCHIVE"}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        {profile?.portrait && <img className="profile-portrait" src={profile.portrait} alt={profile.displayName} />}
        {profile?.biography
          ? <div className="profile-biography"><p>{profile.biography}</p></div>
          : <div className="content-status"><span className="status-dot" />{bn ? "কোনো ব্যক্তিগত প্রোফাইল প্রকাশিত নয়।" : "No personal profile details are published."}</div>}
        {!id && (
          <div className="profile-id-grid">
            {ids.map((profileId) => (
              <Link key={profileId} href={`${bn ? "/bn" : ""}/team/profiles/${profileId}`}>
                <span>{profileId}</span>
                <small>{bn ? "সম্মতি ও যাচাই বাকি" : "Consent and verification pending"} ↗</small>
              </Link>
            ))}
          </div>
        )}
        <Link className="content-home-link" href={`${bn ? "/bn" : ""}/team`}>
          ← {bn ? "দল বিভাগে ফিরুন" : "Back to the team"}
        </Link>
      </main>
      <footer className="site-footer">
        <div className="footer-top">
          <Link className="footer-brand" href={bn ? "/bn" : "/"}>
            {bn ? "শেরপুর যুব রেড ক্রিসেন্ট" : "Sherpur Red Crescent Youth"}
          </Link>
          <span className="footer-seal">{bn ? "যুব · সেবা · মানবতা" : "YOUTH · SERVICE · HUMANITY"}</span>
        </div>
        <div className="footer-bottom">
          <p>{bn ? "সরবরাহ করা আর্কাইভের ভিত্তিতে তৈরি নকশার খসড়া।" : "Design draft based on the supplied published-site archive."}</p>
        </div>
      </footer>
    </>
  );
}
