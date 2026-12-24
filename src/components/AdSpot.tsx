// A visible ad placement. Until a sponsor buys it, it shows one of our own
// promos (a free download, "advertise here"). To run a paid ad, pass `ad`.
export type Promo = { eyebrow: string; title: string; body: string; cta: string; href: string };

type Props = {
  slot: string; // stable id, e.g. "finger-lakes-banner", for ad tracking later
  variant: "banner" | "box";
  promo: Promo;
  ad?: Promo & { sponsor: string };
};

export default function AdSpot({ slot, variant, promo, ad }: Props) {
  const c = ad ?? promo;
  const label = ad ? `Sponsored by ${ad.sponsor}` : "From Upstate NY Wines";
  if (variant === "banner") {
    return (
      <aside data-ad-slot={slot} aria-label={ad ? "Advertisement" : "Promotion"} className="rounded-2xl bg-vine text-white">
        <div className="flex flex-wrap items-center gap-6 px-8 py-8 md:px-12">
          <div className="min-w-0 flex-[1_1_420px]">
            <p className="eyebrow text-white/60">{label}</p>
            <p className="mt-2 eyebrow text-riesling">{c.eyebrow}</p>
            <h2 className="mt-1 font-display text-3xl font-semibold">{c.title}</h2>
            <p className="mt-2 max-w-xl text-white/80">{c.body}</p>
          </div>
          <a href={c.href} className="inline-flex min-h-12 items-center rounded-full bg-gold px-7 font-semibold text-ink transition hover:brightness-110">
            {c.cta}
          </a>
        </div>
      </aside>
    );
  }
  return (
    <aside data-ad-slot={slot} aria-label={ad ? "Advertisement" : "Promotion"} className="flex flex-col self-start rounded-2xl border-2 border-dashed border-gold/60 bg-white p-7">
      <p className="eyebrow text-muted">{label}</p>
      <p className="mt-3 eyebrow text-gold-dark">{c.eyebrow}</p>
      <h3 className="mt-1 font-display text-2xl font-semibold">{c.title}</h3>
      <p className="mt-2 text-muted">{c.body}</p>
      <a href={c.href} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-lake px-6 font-semibold text-lake transition hover:bg-lake hover:text-white">
        {c.cta}
      </a>
    </aside>
  );
}
