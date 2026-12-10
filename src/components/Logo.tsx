import { SITE_NAME } from "@/data/site";

// Grape-cluster mark plus wordmark. `light` is for dark backgrounds.
export default function Logo({ light = false }: { light?: boolean }) {
  const grape = light ? "#f5c46b" : "#6b1f2e";
  const leaf = light ? "#9fbf8a" : "#2f4a3a";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">
        <path d="M15 7 C 16 3 19 1 23 1 C 22 5 19 7 15 7 Z" fill={leaf} />
        <path d="M15 7 V 10" stroke={leaf} strokeWidth="1.6" strokeLinecap="round" />
        {[
          [8, 13], [15, 13], [22, 13],
          [11.5, 19.5], [18.5, 19.5],
          [15, 26],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.6" fill={grape} />
        ))}
      </svg>
      <span className={`font-display text-2xl leading-none font-semibold tracking-tight ${light ? "text-white" : "text-wine"}`}>
        {SITE_NAME}
      </span>
    </span>
  );
}
