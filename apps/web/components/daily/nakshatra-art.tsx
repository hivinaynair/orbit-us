/** Surya and Chandra with the couple's own birth stars written on them. */
export function NakshatraArt({ names }: { names: [string, string] }) {
  return (
    <div role="img" aria-label={`${names[0]} and ${names[1]}`} className="@container relative">
      {/* biome-ignore lint/performance/noImgElement: static SVG, nothing to optimise */}
      <img
        src="/illustrations/surya-chandra-nakshatras-blank-night.svg"
        alt=""
        width={360}
        height={226}
        className="block h-auto w-full select-none"
      />
      {names.map((name, i) => (
        <span
          key={i === 0 ? "me" : "them"}
          aria-hidden="true"
          className={`absolute top-[52%] hidden w-[34%] -translate-x-1/2 -translate-y-1/2 text-center font-display text-[11px] leading-3.5 font-semibold tracking-[0.18em] text-balance text-[#F6EDE0]/85 uppercase @min-[280px]:block ${i === 0 ? "left-[21.9%]" : "left-[78.1%]"}`}
        >
          {name}
        </span>
      ))}
    </div>
  );
}
