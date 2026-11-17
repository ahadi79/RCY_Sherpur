"use client";

import Link from "next/link";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { copy } from "@/types/content";

export function SiteHeader({ language }: { language: "en" | "bn" }) {
  const [open, setOpen] = useState(false);
  const t = copy[language];
  const base = language === "bn" ? "/bn" : "";
  return <header className="site-header">
    <Link className="brand" href={base || "/"} aria-label={t.brandAlt}>
      <span className="brand-mark-wrap"><img className="brand-mark" src="/assets/mark.jpg" alt="" /></span>
      <span className="brand-copy"><strong>{language === "en" ? "Sherpur Red Crescent Youth" : "শেরপুর যুব রেড ক্রিসেন্ট"}</strong><small>{t.branch}</small></span>
    </Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}><span>{open ? t.close : t.menu}</span><span className="menu-glyph" aria-hidden="true" /></button>
    <nav className={`site-nav${open ? " is-open" : ""}`} id="site-nav" aria-label={language === "en" ? "Main navigation" : "প্রধান নেভিগেশন"}>
      <Link href={`${base}/about`} onClick={() => setOpen(false)}>{t.story}</Link>
      <Link href={`${base}/gallery`} onClick={() => setOpen(false)}>{t.archive}</Link>
      <Link href={`${base}/contact`} onClick={() => setOpen(false)}>{t.contact}</Link>
      <div className="nav-more"><Link href={`${base}/work`} onClick={() => setOpen(false)}>{language === "en" ? "Our work" : "আমাদের কাজ"}</Link><Link href={`${base}/team/committee`} onClick={() => setOpen(false)}>{language === "en" ? "Our team" : "আমাদের দল"}</Link><Link href={`${base}/resources/notices`} onClick={() => setOpen(false)}>{language === "en" ? "Resources" : "রিসোর্স"}</Link></div>
      <LanguageSwitcher language={language} />
    </nav>
  </header>;
}
