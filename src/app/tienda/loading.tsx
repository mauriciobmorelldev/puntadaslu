export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-10">
      <div className="h-40 animate-pulse rounded-[32px] border border-sand-200 fabric-panel stitch-border textile-edge" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[340px] animate-pulse rounded-[28px] border border-sand-200 fabric-card stitch-border textile-edge"
          />
        ))}
      </div>
    </div>
  );
}
