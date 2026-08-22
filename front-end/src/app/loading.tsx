export default function Loading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8 sm:px-6">
      <div className="mb-8 h-24 animate-pulse rounded-xl bg-[color-mix(in_oklab,var(--ink)_8%,transparent)]" />
      <div className="mb-6 h-10 w-64 animate-pulse rounded-lg bg-[color-mix(in_oklab,var(--ink)_8%,transparent)]" />
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="min-h-[110px] animate-pulse rounded-lg bg-[color-mix(in_oklab,var(--ink)_6%,transparent)]"
          />
        ))}
      </div>
    </div>
  );
}
