import { AWARDS } from "@/data/awards";

// One side of a laurel wreath; the other side is the same path mirrored.
const Branch = () => (
  <>
    <path d="M44 88C18 80 8 54 18 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {[[17, 26, -8], [11, 40, -28], [12, 55, -48], [18, 69, -66], [29, 81, -84]].map(([x, y, r]) => (
      <g key={y} transform={`translate(${x} ${y}) rotate(${r})`} fill="currentColor">
        <path d="M0 0C-8-4-9-13-4-19 2-13 4-6 0 0Z" />
        <path d="M2 2C5-6 12-10 19-9 17-1 10 4 2 2Z" />
      </g>
    ))}
  </>
);

const Laurel = ({ year }: { year: string }) => (
  <svg viewBox="-16 0 132 96" className="w-24 flex-none text-gold lg:w-28" aria-hidden="true">
    <g transform="translate(-6 0)">
      <Branch />
    </g>
    <g transform="translate(106 0) scale(-1 1)">
      <Branch />
    </g>
    <text x="50" y="56" textAnchor="middle" fill="#fff" className="font-display text-[21px] font-semibold">{year}</text>
  </svg>
);

export default function BraggingRights() {
  return (
    <section id="awards" aria-labelledby="awards-title" className="scroll-mt-20 bg-wine-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <h2 id="awards-title" className="text-center font-script text-5xl leading-none text-[#f5c46b] md:text-6xl">Bragging rights</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-5">
          {AWARDS.map((a) => (
            <li key={a.winner} className="flex items-center gap-5 lg:flex-col lg:items-center lg:gap-4 lg:text-center">
              <Laurel year={a.year} />
              <div>
                <h3 className="font-display text-xl leading-tight font-semibold">{a.winner}</h3>
                <p className="mt-1.5 text-[15px] leading-snug text-balance text-white/85">{a.award}</p>
                <a href={a.href} target="_blank" rel="noopener" className="mt-1.5 inline-block text-sm text-[#f5c46b] underline decoration-[#f5c46b]/40 underline-offset-4 hover:decoration-[#f5c46b]">
                  <span className="sr-only">{a.year}, </span>{a.by}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
