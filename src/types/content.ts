export type Photo = { index: string; title: string; detail: string; image: string; alt: string; kind: "lead" | "wide" | "standard" | "offset" };
export type HomeContent = { language: "en" | "bn"; eyebrow: string; title: string; summary: string; archiveTitle: string; archiveIntro: string; aboutTitle: string; aboutText: string; aboutImage?:string; aboutImageAlt?:string; aboutImageCaption?:string; contactTitle: string; contactText: string; photos: Photo[] };

export const copy = {
  en: {
    skip: "Skip to content", branch: "Bogura Branch · Bangladesh", menu: "Menu", close: "Close menu", story: "Our story", archive: "Photo archive", contact: "Contact", explore: "Explore the photo archive", source: "SOURCE PHOTOGRAPHS · ARCHIVE SELECTION", photoRecord: "PHOTO RECORD", aboutEyebrow: "A LOCAL TEAM · A SHARED MOVEMENT", review: "A local youth volunteer team serving the Sherpur community.", publicationNotes: "Learn more about the team", contactStatus: "CONTACT SHERPUR RCY", footerNote: "Sherpur Red Crescent Youth · Bogura", back: "Back to top ↑", brandAlt: "Sherpur Red Crescent Youth home", photoSheet: "Selected photographs from the Sherpur Red Crescent Youth archive", footerLinks: "Footer links", photoCount: "SELECTED ARCHIVE PHOTOGRAPHS", seal: "YOUTH · SERVICE · HUMANITY"
  },
  bn: {
    skip: "মূল কনটেন্টে যান", branch: "বগুড়া শাখা · বাংলাদেশ", menu: "মেনু", close: "মেনু বন্ধ করুন", story: "আমাদের কথা", archive: "ছবির আর্কাইভ", contact: "যোগাযোগ", explore: "ছবির আর্কাইভ দেখুন", source: "মূল আর্কাইভ থেকে নির্বাচিত ছবি", photoRecord: "ছবির দলিল", aboutEyebrow: "স্থানীয় দল · সম্মিলিত আন্দোলন", review: "শেরপুরের মানুষের সেবায় নিয়োজিত একটি স্থানীয় যুব স্বেচ্ছাসেবক দল।", publicationNotes: "দল সম্পর্কে আরও জানুন", contactStatus: "শেরপুর যুব রেড ক্রিসেন্টের সাথে যোগাযোগ", footerNote: "শেরপুর যুব রেড ক্রিসেন্ট · বগুড়া", back: "উপরে যান ↑", brandAlt: "শেরপুর যুব রেড ক্রিসেন্টের হোমপেজ", photoSheet: "শেরপুর যুব রেড ক্রিসেন্টের নির্বাচিত আর্কাইভ ছবি", footerLinks: "ফুটার লিংক", photoCount: "নির্বাচিত আর্কাইভ ছবি", seal: "যুব · সেবা · মানবতা"
  }
} as const;
