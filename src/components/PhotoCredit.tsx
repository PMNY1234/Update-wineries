import { PHOTOS } from "@/data/photos";

// Attribution line for openly licensed photos. Renders nothing for a photo
// that doesn't need one.
export default function PhotoCredit({ slot, prefix = "Photo", className = "" }: { slot: string; prefix?: string; className?: string }) {
  const cr = PHOTOS[slot]?.credit;
  if (!cr) return null;
  return (
    <span className={className}>
      {prefix}: {cr.author},{" "}
      <a href={cr.licenseHref} className="underline" target="_blank" rel="noopener license">{cr.license}</a>, via{" "}
      <a href={cr.sourceHref} className="underline" target="_blank" rel="noopener">{cr.source}</a>
      {cr.changes && ` (${cr.changes})`}
    </span>
  );
}
