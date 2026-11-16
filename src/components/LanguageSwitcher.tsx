"use client";

import { usePathname, useRouter } from "next/navigation";

export function LanguageSwitcher({ language }: { language: "en" | "bn" }) {
  const router = useRouter();
  const pathname = usePathname();
  const next = language === "en" ? "bn" : "en";
  return <button className="language-toggle" type="button" aria-label={language === "en" ? "বাংলায় দেখুন" : "View in English"} onClick={() => router.push(next === "bn" ? `/bn${pathname === "/" ? "" : pathname}` : pathname.replace(/^\/bn(?=\/|$)/, "") || "/")}>{language === "en" ? "বাংলা" : "English"}</button>;
}
