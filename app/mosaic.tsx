/**
 * The geometric pattern from the portrait, continued as SVG tiles.
 * A tile is "ground shape inner corner": colours are r(ed) p(ink) n(avy) v(iolet) y(ellow) w(hite),
 * corner is 1-4 clockwise from top left for a quarter circle, or 0 for a full circle.
 */
const S = 128;
const colour: Record<string, string> = { r: "#e94b3c", p: "#f6b3bf", n: "#2f2a7c", v: "#7f79ab", y: "#fbd85d", w: "#ffffff" };

function Tile({ code, x, y }: { code: string; x: number; y: number }) {
  const [ground, shape, inner, corner] = code;
  const turn = (Number(corner) - 1) * 90;
  const quarter = (r: number) => `M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`;
  return (
    <g transform={`translate(${x * S} ${y * S})`}>
      <rect width={S + 0.5} height={S + 0.5} fill={colour[ground]} />
      {corner === "0" ? (
        <>
          <circle cx={S / 2} cy={S / 2} r={52} fill={colour[shape]} />
          <circle cx={S / 2} cy={S / 2} r={30} fill={colour[inner]} />
        </>
      ) : (
        <g transform={`rotate(${turn} ${S / 2} ${S / 2})`}>
          <path d={quarter(S)} fill={colour[shape]} />
          <path d={quarter(S / 2)} fill={colour[inner]} />
        </g>
      )}
    </g>
  );
}

const rows = (text: string) => text.trim().split("\n").map((r) => r.trim().split(/\s+/));

/** Portrait (4 by 4 tiles) framed by one row above and one column on each side. */
export function Portrait({ src, alt }: { src: string; alt: string }) {
  const tiles = rows(`
    ypr3 rwn2 pvn4 nyr0 wrp1 pnv3
    nvp4 .... .... .... .... yrw2
    wrn1 .... .... .... .... vpn1
    pny0 .... .... .... .... rwn0
    rpw2 .... .... .... .... pvy4`);
  return (
    <svg className="portrait" viewBox={`0 0 ${6 * S} ${5 * S}`} role="img" aria-label={alt}>
      {tiles.flatMap((r, y) => r.map((c, x) => c !== "...." && <Tile key={`${x}-${y}`} code={c} x={x} y={y} />))}
      <image href={src} x={S} y={S} width={4 * S} height={4 * S} />
    </svg>
  );
}

export function Strip() {
  const tiles = rows(`
    nvp3 ypr1 rwn0 vpn4
    wrp2 pnv0 nyr3 rpw1`);
  return (
    <svg className="strip" viewBox={`0 0 ${4 * S} ${2 * S}`} aria-hidden>
      {tiles.flatMap((r, y) => r.map((c, x) => <Tile key={`${x}-${y}`} code={c} x={x} y={y} />))}
    </svg>
  );
}
