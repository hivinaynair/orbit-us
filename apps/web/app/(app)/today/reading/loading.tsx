const BLOCK = "animate-pulse bg-secondary";

export default function ReadingLoading() {
  return (
    <div
      className="grid gap-8 pt-11 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 xl:grid-cols-[200px_minmax(0,1fr)_320px]"
      aria-busy="true"
    >
      <span role="status" className="sr-only">
        Loading today’s reading
      </span>
      <div className="flex flex-col gap-5 xl:col-start-2">
        <div className={`${BLOCK} h-6 w-56 rounded-full`} />
        <div className={`${BLOCK} h-13 rounded-lg`} />
        <div className={`${BLOCK} h-16 rounded-lg`} />
        <div className={`${BLOCK} h-24 rounded-lg`} />
        <div className={`${BLOCK} h-36 rounded-lg`} />
      </div>
      <div className={`${BLOCK} h-66 rounded-lg max-lg:hidden`} />
    </div>
  );
}
