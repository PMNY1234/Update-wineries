import Image from "next/image";
import Scene from "./Scene";
import Vista from "./Vista";
import { PHOTOS } from "@/data/photos";

// Fills its (relatively positioned) parent with the slot's photo, or the
// slot's illustration when no photo has been added yet.
export default function Photo({ slot, priority = false, sizes = "100vw", position }: { slot: string; priority?: boolean; sizes?: string; position?: string }) {
  const p = PHOTOS[slot] ?? PHOTOS.hero;
  const crop = position ?? p.position;
  if (p.src) {
    return <Image src={p.src} alt={p.alt} fill priority={priority} sizes={sizes} className="object-cover" style={crop ? { objectPosition: crop } : undefined} />;
  }
  if (p.scene) return <Scene name={p.scene} className="absolute inset-0 h-full w-full" />;
  return <Vista palette={p.palette} className="absolute inset-0 h-full w-full" />;
}
