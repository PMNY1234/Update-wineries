import type { Metadata } from "next";
import { Fraunces, Inter, Yellowtail } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/SiteHeader";
import { SITE_NAME, SITE_TAGLINE } from "@/data/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"] });
// Sign-painter script, for hand-lettered accents only
const yellowtail = Yellowtail({ variable: "--font-yellowtail", subsets: ["latin"], weight: "400", preload: false });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  openGraph: { siteName: SITE_NAME },
  description: "For the love of wine and discovery: upstate New York wineries, plus the breweries, pubs, downtowns, hikes and hidden gems around them.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${yellowtail.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="bg-ink text-stone-300">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-x-20 gap-y-8 px-6 py-16 text-sm">
            <div className="flex-1 basis-64">
              <Logo light />
              <p className="mt-3 max-w-xs leading-relaxed">A love letter to upstate New York wine country and everything around it.</p>
            </div>
            <div className="flex flex-col gap-2">
              <strong className="mb-1 text-white">Explore</strong>
              <Link href="/#regions">Regions</Link>
              <Link href="/map">The map</Link>
              <Link href="/#stories">Stories</Link>
            </div>
            <div className="flex flex-col gap-2">
              <strong className="mb-1 text-white">For businesses</strong>
              <span>Claim your listing</span>
              <span>Advertise with us</span>
            </div>
            <p className="basis-full border-t border-white/10 pt-6 text-stone-400">Please drink responsibly. Must be 21+.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
