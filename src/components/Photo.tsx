import Image from "next/image";
import Vista from "./Vista";
import { PHOTOS } from "@/data/photos";

// Fills its (relatively positioned) parent with the slot's photo, or the
// illustrated landscape when no photo has been added yet.
export default function Photo({ slot, priority = false, sizes = "100vw" }: { slot: string; priority?: boolean; sizes?: string }) {
  const p = PHOTOS[slot] ?? PHOTOS.hero;
  if (p.src) {
    return <Image src={p.src} alt={p.alt} fill priority={priority} sizes={sizes} className="object-cover" style={p.position ? { objectPosition: p.position } : undefined} />;
  }
  return <Vista palette={p.palette} className="absolute inset-0 h-full w-full" />;
}
