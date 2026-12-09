import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "[SITE NAME]: Upstate New York wineries and the places around them", template: "%s | [SITE NAME]" },
  description: "Every upstate New York winery on one map, plus the breweries, pubs, downtowns, hikes and hidden gems around them.",
};

const nav = [
  { href: "/#regions", label: "Regions" },
  { href: "/map", label: "Map" },
  { href: "/#stories", label: "Lists and Stories" },
  { href: "/#collections", label: "Explore" },
  { href: "/#events", label: "Events" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans">
        <header className="sticky top-0 z-[1000] border-b border-stone-300 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-7 gap-y-3 px-6 py-3">
            <Link href="/" className="flex-1 text-lg font-bold">[SITE NAME]</Link>
            <nav aria-label="Main" className="flex flex-wrap gap-5 text-[15px]">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="hover:text-wine">{n.label}</Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-stone-900 text-stone-300">
          <div className="mx-auto flex max-w-6xl flex-wrap gap-x-16 gap-y-6 px-6 py-12 text-sm">
            <div className="flex-1">
              <p className="text-lg font-bold text-white">[SITE NAME]</p>
              <p className="mt-2">A love letter to upstate New York wine country.</p>
            </div>
            <div className="flex flex-col gap-2">
              <strong className="text-white">For businesses</strong>
              <span>Claim your listing</span>
              <span>Advertise with us</span>
            </div>
            <p className="basis-full text-stone-400">Please drink responsibly. Must be 21+.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
