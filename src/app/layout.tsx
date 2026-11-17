import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: "Sherpur Red Crescent Youth", template: "%s · Sherpur RCY" },
  description: "A field archive of Sherpur Red Crescent Youth and local volunteer work.",
  openGraph: { title: "Sherpur Red Crescent Youth", description: "A field archive of local volunteer work in Sherpur, Bogura.", type: "website" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<Analytics /></body></html>;
}
