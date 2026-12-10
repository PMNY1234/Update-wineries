import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Logo from "@/components/Logo";
import { SITE_NAME, SITE_TAGLINE } from "@/data/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"] });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: ${SITE_TAGLINE}`, template: `%s | ${SITE_NAME}` },
  openGraph: { siteName: SITE_NAME },
  description: "Every upstate New York winery on one map, plus the breweries, pubs, downtowns, hikes and hidden gems around them.",
};

const nav = [
  { href: "/#regions", label: "Regions" },
  { href: "/map", label: "Map" },
  { href: "/#stories", label: "Stories" },
  { href: "/#collections", label: "Explore" },
  { href: "/#events", label: "Events" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <header className="sticky top-0 z-[1000] border-b border-line/70 bg-cream/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
            <Link href="/" aria-label={`${SITE_NAME} home`} className="flex-1"><Logo /></Link>
            <nav aria-label="Main" className="flex flex-wrap gap-6 text-[15px] font-medium">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="transition-colors hover:text-wine">{n.label}</Link>
              ))}
            </nav>
          </div>
        </header>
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
