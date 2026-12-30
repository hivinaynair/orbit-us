const BLOCK = "animate-pulse bg-secondary";

export default function TodayLoading() {
  return (
    <div className="flex flex-col gap-5 lg:gap-7" aria-busy="true">
      <span role="status" className="sr-only">
        Loading today’s sky
      </span>
      <div className={`${BLOCK} h-66 rounded-[24px] lg:h-85 lg:rounded-[28px]`} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
        <div className={`${BLOCK} h-103 rounded-[24px] lg:order-2`} />
        <div className="flex flex-col gap-5">
          <div className={`${BLOCK} h-7.5 w-56 rounded-full`} />
          <div className="grid gap-4 md:grid-cols-3">
            <div className={`${BLOCK} h-43 rounded-lg`} />
            <div className={`${BLOCK} h-43 rounded-lg`} />
            <div className={`${BLOCK} h-43 rounded-lg`} />
          </div>
          <div className={`${BLOCK} h-24 rounded-lg`} />
        </div>
      </div>
    </div>
  );
}
