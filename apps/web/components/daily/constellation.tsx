/** The canvas's constellation: x and y for 21 stars in a 300 × 90 box. */
const SHAPE = [
  [21, 39],
  [44, 72],
  [59, 62],
  [89, 58],
  [108, 57],
  [124, 37],
  [149, 11],
  [169, 26],
  [195, 30],
  [214, 48],
  [241, 72],
  [254, 76],
  [277, 52],
  [298, 34],
  [322, 41],
  [341, 63],
  [366, 70],
  [384, 45],
  [407, 20],
  [431, 29],
  [452, 50],
] as const;
const LEFT = 21;
const RIGHT = 277;

/** One star per day that counted; past 21 it shows the latest 21. */
export function Constellation({
  stars,
  width = 300,
  height = 90,
  className,
}: {
  stars: number;
  width?: number;
  height?: number;
  className?: string;
}) {
  const shown = SHAPE.slice(0, Math.max(0, Math.min(stars, SHAPE.length)));
  const lastX = shown.at(-1)?.[0] ?? RIGHT;
  const squeeze = lastX > RIGHT ? (RIGHT - LEFT) / (lastX - LEFT) : 1;
  const points = shown.map(([x, y]) => ({
    x: Math.round((LEFT + (x - LEFT) * squeeze) * (width / 300) * 10) / 10,
    y: Math.round(y * (height / 90) * 10) / 10,
  }));
  const last = points.at(-1);
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={`${stars} ${stars === 1 ? "star" : "stars"} in your constellation`}
      className={className}
    >
      <polyline
        points={points.map((p) => `${p.x},${p.y}`).join(" ")}
        fill="none"
        strokeWidth="1.5"
        className="stroke-saffron"
      />
      {points.slice(0, -1).map((p) => (
        <circle key={p.x} cx={p.x} cy={p.y} r="4" className="fill-saffron" />
      ))}
      {last ? (
        <circle cx={last.x} cy={last.y} r="6" className="animate-twinkle fill-saffron" />
      ) : null}
    </svg>
  );
}
