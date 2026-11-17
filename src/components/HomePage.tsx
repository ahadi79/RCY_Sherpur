import Link from "next/link";
import type { HomeContent } from "@/types/content";
import { copy } from "@/types/content";
import { SiteHeader } from "@/components/SiteHeader";

export function HomePage({ content, language }: { content: HomeContent; language: "en" | "bn" }) {
  const t = copy[language];
  const [lead, ...rest] = content.photos;
  const small = rest.slice(0, 2);
  const archive = content.photos.filter((photo) => photo.kind !== "lead");
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <SiteHeader language={language} />
    <main id="main">
      <section className="opening" id="top" aria-labelledby="opening-title">
        <div className="opening-copy"><span className="eyebrow"><i />{content.eyebrow}</span><h1 id="opening-title">{content.title}</h1><p className="opening-summary">{content.summary}</p><Link className="button-link" href={language === "bn" ? "/bn/#archive" : "/#archive"}><span>{t.explore}</span><span aria-hidden="true">↗</span></Link><span className="opening-index">SHERPUR RCY <b>—</b> FIELD NOTES 001</span></div>
        {lead&&<div className="contact-sheet" aria-label={t.photoSheet}>
          <figure className="frame frame-lead"><img src={lead.image} alt={lead.alt} fetchPriority="high" /><figcaption><span className="frame-index">{lead.index}</span>{lead.title}</figcaption></figure>
          {small.map((photo) => <figure className={`frame frame-small frame-${photo.index.toLowerCase()}`} key={photo.index}><img src={photo.image} alt={photo.alt} /><figcaption><span className="frame-index">{photo.index}</span>{photo.title}</figcaption></figure>)}
          <p className="sheet-note">{t.source}</p>
        </div>}
      </section>
      <div className="archive-ribbon" aria-hidden="true"><span>SHERPUR RCY</span><span>PEOPLE · SERVICE · HUMANITY</span><span>SHERPUR RCY</span></div>
      <section className="archive-section section-wrap" id="archive" aria-labelledby="archive-title">
        <div className="section-heading"><div><span className="section-kicker">01 / {t.archive}</span><h2 id="archive-title">{content.archiveTitle}</h2></div><p className="section-intro">{content.archiveIntro}</p></div>
        <div className="archive-grid">{archive.map((photo, i) => <figure className={`archive-item archive-item-${photo.kind}`} key={photo.index}><div className="archive-image"><img src={photo.image} alt={photo.alt} loading="lazy" /><span className="archive-stamp">{photo.index} / {t.photoRecord}</span></div><figcaption><strong>{photo.title}</strong><span>{photo.detail}</span></figcaption><span className="archive-number">0{i + 1}</span></figure>)}</div>
        <p className="archive-footnote"><span className="red-rule" />{t.photoCount} <span>·</span> {String(content.photos.length).padStart(2, "0")}</p>
      </section>
      <section className="about-section" id="about" aria-labelledby="about-title"><div className="about-visual"><span className="about-seal">RCY</span><img src={content.aboutImage||"/assets/volunteer-circle.jpg"} alt={content.aboutImageAlt||content.photos[0]?.alt||""} loading="lazy" /><p className="visual-caption">{content.aboutImageCaption||content.photos[0]?.detail||""}</p></div><div className="about-copy"><span className="section-kicker">02 / {t.aboutEyebrow}</span><h2 id="about-title">{content.aboutTitle}</h2><p className="about-lead">{content.aboutText}</p><p className="about-note">{t.review}</p><Link className="text-link text-link-light" href={language === "bn" ? "/bn/#contact" : "/#contact"}><span>{t.publicationNotes}</span><span aria-hidden="true">↗</span></Link></div></section>
      <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="contact-emblem"><img src="/assets/mark.jpg" alt="" /></div><div className="contact-copy"><span className="section-kicker">03 / {t.contact}</span><h2 id="contact-title">{content.contactTitle}</h2><p>{content.contactText}</p></div><span className="contact-status"><i />{t.contactStatus}</span></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><Link className="footer-brand" href={language === "bn" ? "/bn" : "/"}>{language === "en" ? "Sherpur Red Crescent Youth" : "শেরপুর যুব রেড ক্রিসেন্ট"}</Link><span className="footer-seal">{t.seal}</span></div><div className="footer-bottom"><p>{t.footerNote}</p><Link className="back-to-top" href={language === "bn" ? "/bn/#top" : "/#top"}>{t.back}</Link></div></footer>
  </>;
}
