"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { SITE_NAME } from "@/data/site";

const nav = [
  { href: "/#regions", label: "Regions" },
  { href: "/map", label: "Map" },
  { href: "/#stories", label: "Stories" },
  { href: "/#collections", label: "Explore" },
  { href: "/#events", label: "Events" },
];

// Pages that open with a full-bleed photo get a see-through header until you scroll.
const hasHero = (path: string) => path === "/" || path.startsWith("/regions/");

export default function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clear = hasHero(path) && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] transition-colors duration-300 ${
        clear ? "bg-gradient-to-b from-black/35 to-transparent text-white" : "border-b border-line/70 bg-cream/95 text-ink shadow-sm backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
        <Link href="/" aria-label={`${SITE_NAME} home`} className="flex-1">
          <Logo light={clear} />
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-6 text-[15px] font-medium">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`transition-colors ${clear ? "hover:text-[#f5c46b]" : "hover:text-wine"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
