import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

type Profile = { displayName: string; role: string; biography: string; portrait: string };
type ProfileSummary = { slug: string; displayName: string; role: string; portrait?: string };

export function ProfileArchivePage({
  language = "en",
  id,
  profile,
  profiles = [],
}: {
  language?: "en" | "bn";
  id?: string;
  profile?: Profile;
  profiles?: ProfileSummary[];
}) {
  const bn = language === "bn";
  const title = profile?.displayName || (id
    ? (bn ? "আর্কাইভ প্রোফাইল" : "Archived profile")
    : (bn ? "স্বেচ্ছাসেবক প্রোফাইল" : "Volunteer profiles"));
  const description = profile
    ? profile.role
    : id
      ? (bn
        ? `শেরপুর উপজেলা আরসিওয়াইয়ের প্রকাশিত ওয়েবসাইটের ${id} প্রোফাইল।`
        : `Profile ${id} from the published Sherpur Upazila RCY website archive.`)
      : (bn
        ? "শেরপুর উপজেলা যুব রেড ক্রিসেন্টের স্বেচ্ছাসেবক প্রোফাইল।"
        : "Volunteer profiles from the Sherpur Upazila RCY published website archive.");

  return (
    <>
      <SiteHeader language={language} />
      <main id="main" className="content-page">
        <div className="content-page-head">
          <span className="section-kicker">
            {bn ? "আমাদের দল · প্রোফাইল আর্কাইভ" : "OUR TEAM · PROFILE ARCHIVE"}
          </span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {profile?.portrait && (
          <img className="profile-portrait" src={profile.portrait} alt={profile.displayName} />
        )}
        {profile?.biography && (
          <div className="profile-biography"><p>{profile.biography}</p></div>
        )}
        {!id && (
          <div className="profile-id-grid">
            {profiles.map((item) => (
              <Link
                key={item.slug}
                href={`${bn ? "/bn" : ""}/team/profiles/${encodeURIComponent(item.slug)}`}
              >
                {item.portrait && (
                  <img className="profile-card-portrait" src={item.portrait} alt="" loading="lazy" />
                )}
                <span>{item.displayName}</span>
                <small>{item.role} ↗</small>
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
          <p>{bn ? "শেরপুর যুব রেড ক্রিসেন্ট · বগুড়া।" : "Sherpur Red Crescent Youth · Bogura."}</p>
        </div>
      </footer>
    </>
  );
}
