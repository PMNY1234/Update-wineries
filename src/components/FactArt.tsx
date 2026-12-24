import type { FactArt as Art } from "@/data/upstateFacts";

// Our own line drawings for the "Upstate is..." facts. They draw in the tile's
// text color, so one set works on every background.
const ART: Record<Art, React.ReactNode> = {
  grapes: (
    <>
      <path d="M62 26c-2-9 3-16 11-19" />
      <path d="M60 25c-9-14-25-14-33-6 5 1 7 4 8 8 9 5 18 4 25-2Z" fill="currentColor" fillOpacity=".25" />
      <path d="M60 25c-9-3-16-4-24-3" />
      {[[42, 40], [58, 37], [74, 40], [50, 53], [66, 53], [43, 67], [59, 67], [74, 66], [52, 81], [67, 80], [60, 94]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="currentColor" fillOpacity=".12" />
      ))}
    </>
  ),
  falls: (
    <>
      <path d="M6 28c12-5 22 2 34-2v60c-9 5-20 3-34 8M114 24c-12-4-24 3-36 1v62c11 4 22 2 36 6" fill="currentColor" fillOpacity=".15" />
      <path d="M40 26c12-5 26-4 38-1M47 30v52M55 27v44M63 28v56M71 28v46" />
      <path d="M28 98c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 18 0M40 109c6-5 10-5 16 0s11 5 17 0 10-5 15 0" />
      <path d="M16 27l5-15 5 14M98 22l5-14 5 14" />
    </>
  ),
  ghost: (
    <>
      <path d="M30 104V52c0-20 13-34 30-34s30 14 30 34v52l-10-9-10 9-10-9-10 9-10-9Z" fill="currentColor" fillOpacity=".15" />
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      <circle cx="69" cy="50" r="4" fill="currentColor" />
      <path d="M54 63c3 5 8 5 11 0" />
      <path d="M90 66h16c0 10-3 16-8 16s-8-6-8-16M98 82v14M92 96h12" />
      <path d="M91 71h14" />
    </>
  ),
  bottle: (
    <>
      <path d="M36 10h14v24c0 9 10 11 10 24v48H26V58c0-13 10-15 10-24Z" fill="currentColor" fillOpacity=".12" />
      <path d="M36 20h14M26 66h34M26 90h34M34 78h18" />
      <path d="M76 50h26c2 18-3 28-13 28s-15-10-13-28ZM89 78v26M78 106h22" />
      <path d="M77 62c8-4 16 4 24 0" />
    </>
  ),
  islands: (
    <>
      <path d="M12 74c8-14 24-19 40-16 10 2 16 8 20 16Z" fill="currentColor" fillOpacity=".15" />
      <path d="M78 58c4-8 12-10 19-8 7 1 11 4 13 8Z" fill="currentColor" fillOpacity=".15" />
      <path d="M30 60V36M22 46l8-18 8 18ZM22 56l8-14 8 14" />
      <path d="M46 58V44h14v15M43 45l10-9 10 9M94 50V30M87 40l7-16 7 16Z" />
      <path d="M8 84c6-5 11-5 17 0s11 5 17 0 11-5 17 0 11 5 17 0 11-5 17 0 11 5 17 0M24 98c6-5 11-5 17 0s11 5 17 0 11-5 17 0 11 5 17 0" />
    </>
  ),
  peaks: (
    <>
      <path d="M6 82 38 28l18 30 16-24 42 48Z" fill="currentColor" fillOpacity=".15" />
      <path d="m28 45 7 5 5-6 7 4M64 46l7 5 6-5 5 1" />
      <path d="M22 82V68M16 78l6-16 6 16ZM98 82V70M92 78l6-16 6 16Z" />
      <path d="M14 94c6-5 11-5 17 0s11 5 17 0 11-5 17 0 11 5 17 0 11-5 17 0" />
      <circle cx="94" cy="24" r="9" />
    </>
  ),
  lakes: (
    <>
      {["M18 44c-5 14 2 26-1 38", "M34 28c-6 20 3 40-1 62", "M52 16c-7 26 5 52 0 84", "M70 20c-6 24 6 50 2 78", "M87 34c-5 16 5 32 2 52", "M102 50c-4 10 3 16 1 26"].map((d) => (
        <path key={d} d={d} strokeWidth="9" strokeOpacity=".35" />
      ))}
      {["M18 44c-5 14 2 26-1 38", "M34 28c-6 20 3 40-1 62", "M52 16c-7 26 5 52 0 84", "M70 20c-6 24 6 50 2 78", "M87 34c-5 16 5 32 2 52", "M102 50c-4 10 3 16 1 26"].map((d) => (
        <path key={`${d}-line`} d={d} strokeWidth="2" />
      ))}
    </>
  ),
  apple: (
    <>
      <path d="M58 36c-12-9-34-4-34 22 0 24 15 46 27 46 4 0 5-2 9-2s5 2 9 2c12 0 27-22 27-46 0-26-24-31-38-22Z" fill="currentColor" fillOpacity=".15" />
      <path d="M59 38c-1-10 1-17 7-24" />
      <path d="M66 24c6-10 16-12 25-9-3 10-14 15-25 9Z" fill="currentColor" fillOpacity=".25" />
      <path d="M35 58c0-8 4-13 10-14" />
    </>
  ),
};

export default function FactArt({ art, className = "" }: { art: Art; className?: string }) {
  return (
    <svg viewBox="0 0 120 116" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ART[art]}
    </svg>
  );
}
